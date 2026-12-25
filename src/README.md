# Arasta kaynak kodu

Oyun tek dosya değil; `tools/build.py` bu klasördeki parçaları birleştirip `game.js` ve `style.css` üretir, `index.html` içindeki sürüm etiketini yeniler.
Üretilen dosyaları (`game.js`, `style.css`, `test/`) elle düzenleme, değişiklik burada yapılır.

## Derleme

Kod `gh-pages` dalındadır; GitHub Pages bu dalı yayınlar (can-art99.github.io/Arasta).

```
python3 tools/build.py          # ana oyun  -> game.js, style.css, index.html
python3 tools/build.py test     # temel test sürümü -> test/
node --check game.js            # sözdizimi kontrolü (test için: test/game.js)
```

Sadece Python 3 gerekir; Node yalnızca kontrol için. `index.html` kökte şablon olarak durur; sayfa iskeletinde değişiklik gerekiyorsa doğrudan `index.html` düzenlenir (`shell.html` eski tek dosya derlemesinden kalmıştır).

## iPhone uygulaması

`ios/` temel sürümü uygulamanın içine koyan ince bir kabuktur. `python3 tools/build.py ios` oyunu, modelleri, sesleri, three.js'i (`vendor/`) ve yazı tiplerini (`font/`) `ios/web/` içine toplar; bu klasör repoya girmez. Proje `cd ios && xcodegen generate` ile oluşur.

- Uygulama `window.ARASTA_IOS=true` ile açılır; kodda `NATIVE` denir. Çevrimdışıdır: sunucu, hesap ve bildirim düğmeleri gizlidir, hiçbir yere veri göndermez. Bu değişirse `gizlilik.html` ve `openPrivacy()` de değişmeli.
- `.github/workflows/ios.yml` her değişiklikte derler ve simülatörde açıp dener. TestFlight'a yüklemez.
- Yükleme Rushpaca reposundaki **Arasta TestFlight** akışından elle başlar, Apple anahtarları oradadır. Önce `ios/TestFlight-notlar.txt` dosyasına o sürümün yeniliklerini yaz.

## Temel test sürümü

`test/index.html` `window.ARASTA_TEMEL=true` koyar. `js/00-0temel.js` kapalı özelliklerin listesini (`TOFF`) tutar; bir özelliği geri açmak için adını oradan sil. Diğer kapatmalar kodda `if(TEMEL)` satırlarıyla işaretli. Test sürümü kayıtları `T:` ön ekiyle ana oyundan ayrı tutar, bulut/hesap çağrısı yapmaz.

- `shell.html`: sayfa iskeleti (HUD, butonlar, kütüphane bağlantıları)
- `style.css`: tüm arayüz stilleri
- `js/NN-*.js`: oyun kodu. Dosyalar ada göre sırayla birleştirilir ve tek bir kapsam paylaşır; sıra önemlidir.

| Dosya | İçerik |
|---|---|
| 01-cekirdek | sahne, kamera, temel yardımcılar (put, M, tween...) |
| 02-malzeme-modelleri | ham madde modelleri (MATS) |
| 03-urun-modelleri | ürün listesi (PRODS), adımları ve 3D modelleri |
| 04-ikon-isik | ikon üretimi, ışıklar |
| 05-dukkan | dükkân sahnesi |
| 06-atolye | atölye istasyonları (ST) ve tarifleri |
| 07-bahce | çiftlik, bostan, orman |
| 08-el-aletleri | makas, testere, balta gibi imleç aletleri (TL) |
| 09-pazar-depo-sahne | pazar, dekorcu, depo ve vitrin sahneleri |
| 10-oyun-durumu | kayıt (G), ekipmanlar |
| 11-ses | sentez sesler, müzik, ses dosyası yükleme |
| 12-hava | hava durumu |
| 13-musteri-modeller | müşteriler, GLB model yükleme (glb, place, fitM) |
| 14-ekonomi-arayuz | pazar/tedarik pencereleri, görevler, öğretici, ayarlar |
| 15-ortam-bildirim-hesap | ortam sesleri, bildirim, hesap |
| 16-kraft-cekirdek | kraft akışı: adım geçişi, kesim (trace), puanlama |
| 17-kraft-adimlar-1 | şerit, örme, çark, karıştırma, dökme vb. |
| 18a..18d | diğer kraft adımları (çekiç, taç, körük, vida, tasarım...) |
| 19-dokunma-dongu | dokunma olayları, çizim katmanı, ana döngü |
| 00-0temel / 19z-temel | temel test sürümü anahtarı ve gizlemeler |

Derleme: `python3 build.py` (her parçayı ayrıca sözdizimi denetiminden geçirir).
