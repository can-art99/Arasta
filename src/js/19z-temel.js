/* ---------- temel test sürümü: sahnedeki ek pazar yerlerini ve elmasla açılan tarifleri gizle ---------- */
if(TEMEL){
 ['takas','bit','mezat','ted','deko','gift'].forEach(k=>{const l=LBT[k];if(l&&l.el)l.el.classList.add('toff')});
 for(let i=PRODS.length-1;i>=0;i--)if(PRODS[i].gem)PRODS.splice(i,1);
}
/* ---------- iPhone uygulaması: gizlilik penceresi (gizlilik.html ile aynı bilgi) ---------- */
function openPrivacy(){openSheet('gizlilik',`<h3 class="bkh"><button class="bkb" id="gzBack" aria-label="Geri">‹</button>Gizlilik</h3><p>Arasta internetsiz çalışır. Hesap, reklam, analiz ya da takip yoktur. Kişisel veri toplamaz, hiçbir yere veri göndermez.</p><p>Dükkânın, ilerlemen ve ayarların yalnızca bu telefonda durur. Uygulamayı sildiğinde onlar da silinir.</p><p>TestFlight'tan gönderdiğin geri bildirimler ve çökme kayıtları Apple üzerinden geliştiriciye ulaşır.</p>`+closeBtn);wire();$('gzBack').onclick=()=>{menuTab='ayar';renderMenu()}}
