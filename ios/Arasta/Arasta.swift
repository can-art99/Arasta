import AVFoundation
import SwiftUI
import UIKit
import WebKit

@main
struct ArastaApp: App {
    init() {
        // Telefon sessizdeyken oyun da susar, arkada çalan müziği kesmez.
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
    }
    var body: some Scene {
        WindowGroup {
            OyunGorunumu()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
        }
    }
}

/// Oyun dosyalarını (ios/web) uygulamanın içinden `arasta://localhost/` adresiyle sunar.
/// Böylece modeller, sesler ve kayıt internet olmadan web sürümündeki gibi çalışır.
final class DosyaSunucusu: NSObject, WKURLSchemeHandler {
    private let kok = Bundle.main.resourceURL?.appendingPathComponent("web").standardizedFileURL
    private let turler = ["html": "text/html", "js": "text/javascript", "css": "text/css", "json": "application/json",
                          "glb": "model/gltf-binary", "woff2": "font/woff2", "svg": "image/svg+xml", "png": "image/png",
                          "mp3": "audio/mpeg", "ogg": "audio/ogg", "wav": "audio/wav", "m4a": "audio/mp4"]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let kok else { return }
        let yol = url.path.isEmpty || url.path == "/" ? "index.html" : String(url.path.dropFirst())
        let dosya = kok.appendingPathComponent(yol).standardizedFileURL
        let tur = turler[dosya.pathExtension.lowercased()]
        let veri = tur != nil && dosya.path.hasPrefix(kok.path + "/") ? try? Data(contentsOf: dosya, options: .mappedIfSafe) : nil
        let basliklar = ["Content-Type": tur ?? "text/plain", "Content-Length": String(veri?.count ?? 0), "Cache-Control": "no-store"]
        guard let yanit = HTTPURLResponse(url: url, statusCode: veri == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: basliklar) else { return }
        task.didReceive(yanit)
        task.didReceive(veri ?? Data())
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

/// Oyunun `navigator.vibrate` vuruşlarını titreşime çevirir. Her vuruş: [başlangıç saniyesi, süre ms].
final class Titresim: NSObject, WKScriptMessageHandler {
    private let hafif = UIImpactFeedbackGenerator(style: .light)
    private let orta = UIImpactFeedbackGenerator(style: .medium)
    private let agir = UIImpactFeedbackGenerator(style: .heavy)

    func userContentController(_ denetci: WKUserContentController, didReceive ileti: WKScriptMessage) {
        guard let vuruslar = ileti.body as? [[Double]] else { return }
        for v in vuruslar.prefix(8) where v.count == 2 {
            let uretec = v[1] < 15 ? hafif : v[1] < 30 ? orta : agir
            DispatchQueue.main.asyncAfter(deadline: .now() + min(max(v[0], 0), 2)) { uretec.impactOccurred() }
        }
    }
}

struct OyunGorunumu: UIViewRepresentable {
    func makeCoordinator() -> Koordinator { Koordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let ayar = WKWebViewConfiguration()
        ayar.setURLSchemeHandler(DosyaSunucusu(), forURLScheme: "arasta")
        ayar.websiteDataStore = .default()
        // Oyunun sesi dokunuş beklemeden açılabilsin.
        ayar.mediaTypesRequiringUserActionForPlayback = []
        ayar.allowsInlineMediaPlayback = true
        ayar.userContentController.add(context.coordinator.titresim, name: "titre")
        #if DEBUG
        ayar.userContentController.addUserScript(WKUserScript(
            source: "window.hataListesi=[];addEventListener('error',e=>hataListesi.push(String(e.message)));addEventListener('unhandledrejection',e=>hataListesi.push(String(e.reason)));for(const k of ['warn','error']){const w=console[k];console[k]=(...a)=>{hataListesi.push(a.map(String).join(' ').slice(0,300));w.apply(console,a)}}",
            injectionTime: .atDocumentStart, forMainFrameOnly: true))
        #endif
        let web = WKWebView(frame: .zero, configuration: ayar)
        web.navigationDelegate = context.coordinator
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.122, green: 0.227, blue: 0.2, alpha: 1)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.allowsLinkPreview = false
        context.coordinator.web = web
        context.coordinator.ac(web)
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}

    final class Koordinator: NSObject, WKNavigationDelegate {
        weak var web: WKWebView?
        let titresim = Titresim()

        override init() {
            super.init()
            let merkez = NotificationCenter.default
            merkez.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.sesiUyandir() }
            merkez.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] not in
                guard let ham = not.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
                      AVAudioSession.InterruptionType(rawValue: ham) == .ended else { return }
                self?.sesiUyandir()
            }
            // Dükkân adını yazıp klavye kapanınca ekran yukarıda takılı kalmasın.
            merkez.addObserver(forName: UIResponder.keyboardDidHideNotification, object: nil, queue: .main) { [weak self] _ in
                self?.web?.scrollView.setContentOffset(.zero, animated: false)
            }
        }

        private func sesiUyandir() {
            try? AVAudioSession.sharedInstance().setActive(true)
            web?.evaluateJavaScript("window.arastaSes&&window.arastaSes();0", completionHandler: nil)
        }

        func ac(_ web: WKWebView) {
            #if DEBUG
            let adres = "arasta://localhost/index.html#test"
            #else
            let adres = "arasta://localhost/index.html"
            #endif
            guard let url = URL(string: adres) else { return }
            web.load(URLRequest(url: url))
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            #if DEBUG
            dene(webView)
            #endif
        }

        #if DEBUG
        // Simülatör denemesi: SAHNE ortam değişkenindeki ekranı açar; model, ses, yazı tipi, kayıt ve hataları derleme kaydına yazar.
        // Oyunun `build.py ios --hook` ile derlenmesi gerekir.
        private func dene(_ webView: WKWebView) {
            let sahne = ProcessInfo.processInfo.environment["SAHNE"] ?? "giris"
            DispatchQueue.main.asyncAfter(deadline: .now() + 6) {
                let js = """
                const bekle=s=>new Promise(r=>setTimeout(r,s*1000)),ev=s=>window.__k.ev(s),bas=(k,d)=>{const b=[...document.querySelectorAll(k)].find(b=>b.offsetParent&&d.test(b.textContent));if(b)b.click();return !!b};
                const once=localStorage.getItem('deneme');localStorage.setItem('deneme','1');
                const ekranlar={giris:null,dukkan:'home',pazar:'pazar',bahce:'bahce',atolye:'islik',depo:'depo',uretim:'home',ayar:'home'};
                if(sahne!=='giris'){
                 document.getElementById('startB').click();await bekle(5);
                 for(let i=0;i<6;i++){bas('#sheet button',/İleri|Başla|Tamam|Anladım/);await bekle(.4)}
                 const v=ekranlar[sahne];if(v!=='home')document.querySelector('#nav [data-v="'+v+'"]').click();
                 if(sahne==='uretim'){bas('#actions button',/Siparişi al/);await bekle(2);bas('#actions button',/Tezgâha geç/)}
                 if(sahne==='ayar')ev("menuTab='ayar';renderMenu()");
                 await bekle(6);
                }
                let kare=0;const t0=performance.now();await new Promise(r=>{const f=()=>{kare++;performance.now()-t0<3000?requestAnimationFrame(f):r()};f()});
                const g=document.getElementById('c').getContext('webgl2')||document.getElementById('c').getContext('webgl');
                return JSON.stringify({sahne,en:innerWidth,boy:innerHeight,dpr:devicePixelRatio,ust:getComputedStyle(document.getElementById('top')).top,kareSn:Math.round(kare/3),
                 yazi:[document.fonts.check('700 16px "Baloo 2"'),document.fonts.check('20px "DM Serif Display"')],
                 model:ev("Object.keys(GLC).length"),bekleyen:ev("Object.values(GLW).filter(Boolean).length"),ses:ev("[AC&&AC.state,Object.keys(SBRAW).length,Object.keys(SB).length].join('/')"),
                 titresim:typeof navigator.vibrate,gl:!!g&&!g.isContextLost(),doku:ev("(()=>{let n=0,b=0;for(const k in GLC)GLC[k].scene.traverse(o=>{if(o.isMesh)[].concat(o.material).forEach(m=>{if(m&&m.map){n++;const i=m.map.image;if(!i||!(i.width||i.videoWidth))b++}})});return n+'/'+b})()"),
                 surum:ev("VER"),kayit:(localStorage.getItem('T:kraft-save-v1')||'').length,oncekiAcilis:once,hatalar:window.hataListesi});
                """
                webView.callAsyncJavaScript(js, arguments: ["sahne": sahne], in: nil, in: .page) { sonuc in
                    switch sonuc {
                    case .success(let v): print("DENEME", v)
                    case .failure(let e): print("DENEME HATA", e)
                    }
                    fflush(stdout)
                }
            }
        }
        #endif

        // iOS belleği boşaltırsa oyun yeniden açılır, kayıt yerinde durur.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { ac(webView) }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            decisionHandler(navigationAction.request.url?.scheme == "arasta" ? .allow : .cancel)
        }
    }
}
