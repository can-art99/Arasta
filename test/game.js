
(()=>{
/* ---------- temel test sürümü: test/index.html window.ARASTA_TEMEL=true koyar ----------
   Kod yerinde kalır; sadece ek sistemler gizlenir. Kayıtlar ana oyundan ayrı tutulur (T: ön eki),
   bulut/hesap çağrıları yapılmaz, böylece test ana dükkânı etkilemez. */
const TEMEL=!!window.ARASTA_TEMEL;
/* iPhone uygulaması: ios/web/index.html window.ARASTA_IOS=true koyar. Uygulama tamamen çevrimdışıdır; hiçbir sunucuya veri göndermez. */
const NATIVE=!!window.ARASTA_IOS;
if(NATIVE){document.body.classList.add('ios');
 /* iOS'ta navigator.vibrate yok: vuruşlar uygulamaya iletilir, [saniye, süre ms] */
 const H=window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.titre;
 if(H)navigator.vibrate=p=>{const L=[];let t=0;(Array.isArray(p)?p:[p]).forEach((d,i)=>{if(i%2===0&&d>0)L.push([t/1000,d]);t+=d});try{H.postMessage(L)}catch(e){}return true};
 /* telefon araması ya da başka uygulamadan dönünce sesi uyandırır; uygulama çağırır */
 window.arastaSes=()=>{try{if(AC&&AC.state!=='running'&&(G.snd||G.mus))AC.resume()}catch(e){}}}
const TOFF=new Set(['mezat','takas','bit','tamir','usta','coban','tarla','kervan','dekor','deco','ted','gift','m_defter','m_yat','m_ext','m_ach','m_mud']);
const tOff=k=>TEMEL&&TOFF.has(k);
const localStorage=TEMEL?(()=>{const L=window.localStorage,P='T:';return{
 getItem:k=>L.getItem(P+k),setItem:(k,v)=>L.setItem(P+k,v),removeItem:k=>L.removeItem(P+k),
 key:i=>{const ks=[];for(let j=0;j<L.length;j++){const k=L.key(j);if(k&&k.startsWith(P))ks.push(k.slice(P.length))}return ks[i]??null},
 get length(){let n=0;for(let j=0;j<L.length;j++)if((L.key(j)||'').startsWith(P))n++;return n}}})():window.localStorage;
if(TEMEL)document.body.classList.add('temel');

/* varlık sürümleri: build.py dosya özetlerini ekler; değişen model/ses önbellekte takılı kalmaz */
const AV={"models/anvil_wb.glb":"52ac69be","models/axe.glb":"949e1ac0","models/backpack.glb":"65031792","models/barel_p.glb":"4eb68b57","models/barrel.glb":"f38220bc","models/basket.glb":"cd8cc2a0","models/basketball.glb":"88d20ab2","models/bench_wood.glb":"acfd0a69","models/bike.glb":"55c4fd48","models/birch.glb":"0f1d77fc","models/bookcase_open.glb":"50fffd58","models/bookshelf2.glb":"4a679c62","models/bow.glb":"f4dc416b","models/box_a.glb":"8459979a","models/boxing.glb":"76497853","models/briefcase.glb":"e7c50f6f","models/building.glb":"10f45caa","models/bush.glb":"8d0f508a","models/button.glb":"19fa9fcf","models/c_advent.glb":"457fbace","models/c_archer.glb":"a6ede73d","models/c_astro.glb":"978db57e","models/c_beach.glb":"c6650337","models/c_business.glb":"3d4a114e","models/c_farmer.glb":"8d36f534","models/c_hooded.glb":"34f9b231","models/c_punk.glb":"a45e9c38","models/c_soldier.glb":"e11ae489","models/c_witch.glb":"fc545c80","models/campfire.glb":"d74134c5","models/cap.glb":"f8df1474","models/car.glb":"a0bc3330","models/cat.glb":"7d51db40","models/cauldron.glb":"9926e800","models/ch_1.glb":"f4586892","models/ch_2.glb":"cbe6ee6c","models/ch_3.glb":"abd45384","models/chest.glb":"d735ed88","models/cow.glb":"b5f06201","models/cow2.glb":"9c767988","models/deer.glb":"4339e0bf","models/desk.glb":"40eb9751","models/door.glb":"45eb10db","models/dr_front.glb":"20021fdd","models/dr_straight.glb":"69d61d06","models/drafting_table.glb":"08ffa8b6","models/f_Alternative.glb":"397640a2","models/f_Casual.glb":"fe72b707","models/f_Dress.glb":"3705c428","models/f_TankTop.glb":"c22de5ca","models/f_Woman2.glb":"2c505901","models/farm.glb":"a2323351","models/fl_pink.glb":"2664e1e1","models/fl_stone.glb":"c17309a3","models/flower_petal.glb":"68ff7c5b","models/flower_pot2.glb":"528ebc3e","models/flowerpot.glb":"dcec422d","models/flowers.glb":"fac33c42","models/glove.glb":"0c0b2112","models/goat.glb":"e4e36195","models/handsaw.glb":"d3737480","models/hedge.glb":"1988a810","models/hen.glb":"f5157499","models/horse.glb":"7a286e34","models/husky.glb":"a38f8e64","models/hut.glb":"8688e18d","models/km_books.glb":"be40901b","models/km_cabin.glb":"f4bd69b1","models/km_chair.glb":"785d1677","models/km_couch.glb":"518e9854","models/km_vshelf.glb":"c4f19b33","models/knife.glb":"7099893f","models/lamp_ceil.glb":"6c29c425","models/lamp_desk2.glb":"e11ebca7","models/lamp_lantern.glb":"f145eb70","models/lamp_round.glb":"fec5d921","models/light_desk.glb":"26ac0b48","models/logs.glb":"9bec62d3","models/lounge_chair.glb":"3a002aed","models/m_Casual.glb":"8f572478","models/m_King.glb":"d77adee0","models/m_Knight.glb":"3ab51d63","models/m_LongSleeve.glb":"d859d982","models/m_Shirt.glb":"07920b4e","models/m_Suit.glb":"ee22e4b3","models/m_Worker.glb":"b7b23dba","models/m_anvil.glb":"84046796","models/m_avize.glb":"fdc0fa0d","models/m_axeq.glb":"2e7ba0e5","models/m_baglama.glb":"61e5d5c7","models/m_barrel.glb":"e10cde9f","models/m_bellow.glb":"00068303","models/m_bottle.glb":"ba6f8441","models/m_branch.glb":"a4f3fd69","models/m_brushL.glb":"043fff8a","models/m_brushP.glb":"15751b1f","models/m_bucket.glb":"3b7c5549","models/m_candle.glb":"77859e98","models/m_cboard.glb":"f68c7af6","models/m_cezve.glb":"f82dd4fc","models/m_chest2.glb":"d735ed88","models/m_chest_t.glb":"da17bd3f","models/m_coal.glb":"2b3a541b","models/m_coco.glb":"f3e3c3dd","models/m_cone.glb":"c9427598","models/m_crown.glb":"1e064644","models/m_dagger.glb":"36e7fe0c","models/m_eskici.glb":"f3f55e98","models/m_fan.glb":"321f8fbb","models/m_fici.glb":"eb1cbb2d","models/m_fish.glb":"10c00b0a","models/m_flw.glb":"883a1dbb","models/m_fsingle.glb":"ac59c4d0","models/m_gcut.glb":"da8872c1","models/m_gen.glb":"c0c69a3d","models/m_glue.glb":"6292392a","models/m_grater.glb":"44354aa8","models/m_hammer.glb":"fb3e13c4","models/m_horseshoe.glb":"5ce20d9c","models/m_jar.glb":"361a16b8","models/m_katana.glb":"09e72cd3","models/m_key.glb":"bd030741","models/m_knife.glb":"658069c6","models/m_mine.glb":"0261130c","models/m_mix.glb":"d12837d0","models/m_mower.glb":"8237df1f","models/m_mugc.glb":"7a73c08f","models/m_mugpen.glb":"0d7019d7","models/m_mugwood.glb":"af9458b5","models/m_mulberry.glb":"d989cc30","models/m_nargile.glb":"eef495ce","models/m_necklace.glb":"fc075291","models/m_orn.glb":"c9c8774d","models/m_palm.glb":"3dfeb059","models/m_pillow.glb":"33131719","models/m_pine2.glb":"fd5f05b9","models/m_pipe.glb":"778de017","models/m_pondJ.glb":"4d4298af","models/m_pondP.glb":"ed6a6a8e","models/m_pot.glb":"f752a2b7","models/m_purp.glb":"ff09c876","models/m_rasp.glb":"352fc173","models/m_rocks.glb":"1bb194f0","models/m_rose.glb":"f3d3a196","models/m_rug2.glb":"4257364b","models/m_saber.glb":"91b6508f","models/m_screw.glb":"5f07c56b","models/m_sedir.glb":"7a9bec3e","models/m_shield.glb":"fac71a33","models/m_sledge.glb":"100aef7e","models/m_slicer.glb":"5e45a993","models/m_slippers.glb":"5b22eb50","models/m_spoon.glb":"93c59150","models/m_tabanca.glb":"cedea31b","models/m_torch.glb":"91c5710f","models/m_tray.glb":"34b404d3","models/m_trowel.glb":"a8b1b98c","models/m_utezg.glb":"5a3d4515","models/m_uwin.glb":"0424b7f8","models/m_vase.glb":"9cf9326a","models/m_vitrin.glb":"2541e726","models/m_walnut.glb":"2e9e835f","models/m_willow.glb":"57591751","models/mt_doorIsa.glb":"9d552351","models/mt_doorPoly.glb":"e252af44","models/mt_mouse.glb":"84585432","models/mz_boom.glb":"88e6aad7","models/mz_gramo.glb":"a7eccb7a","models/mz_radio.glb":"9e3b7309","models/pair_of_shoes.glb":"6065ef97","models/picture_frame.glb":"ebb46a4a","models/pig.glb":"c733d566","models/pine.glb":"5920b5c2","models/plant_white.glb":"2eee0cb6","models/post_lantern.glb":"1ec20501","models/rabbit.glb":"7c25a7ec","models/rg_akim.glb":"ca75ed35","models/rg_jarlan.glb":"b28c085c","models/round_rug.glb":"dca52c0e","models/rug.glb":"31e84ae3","models/saw2.glb":"be6e6896","models/scissors.glb":"d4da35c2","models/scissors2.glb":"0b422884","models/shack.glb":"bc7c87f6","models/sheep.glb":"3b483d1d","models/silo.glb":"96d76bb3","models/sk_ax1.glb":"dd2d1066","models/sk_ax2.glb":"db83f9f7","models/sk_hm1.glb":"cb6ac23c","models/sk_hm2.glb":"36c4adb1","models/sk_kn1.glb":"99fe86e4","models/sk_kn2.glb":"36e7fe0c","models/sk_saw1.glb":"7fb05165","models/sk_sc1.glb":"0b422884","models/sk_sc2.glb":"8559c3a9","models/sneaker.glb":"d6d6f125","models/soap.glb":"dd03d05c","models/solder.glb":"cdeeade9","models/spoon.glb":"6a1c473e","models/stalls.glb":"35fcd77d","models/stand.glb":"1cebc9fe","models/stand2.glb":"eea0faf7","models/stool.glb":"e69e0efc","models/street_light.glb":"39728a0a","models/sunglasses.glb":"90c00c81","models/table.glb":"14bf862d","models/test_dograma.glb":"1b630692","models/test_flower_pot2.glb":"2d83ffb4","models/test_islik_cark.glb":"b8bb57ef","models/test_islik_cikrik.glb":"dcc4c724","models/test_islik_dokuma.glb":"10949bc1","models/test_islik_fici.glb":"e116a24f","models/test_islik_kazan.glb":"2c794414","models/test_islik_ors.glb":"9b98f971","models/test_islik_pres.glb":"7cc1ec56","models/test_islik_salon.glb":"66f8a481","models/test_islik_testere.glb":"c5bda55d","models/test_light_desk.glb":"d6204f9e","models/test_m_hammer.glb":"e1ea0e6c","models/test_plant_white.glb":"c8746389","models/test_raf.glb":"c1730f40","models/test_round_rug.glb":"e2c30859","models/test_sarkit.glb":"59da3cd2","models/test_scissors2.glb":"a8e66f09","models/test_wall_art.glb":"9ba32a13","models/tractor.glb":"a9338250","models/trash_can.glb":"26eb2862","models/twisted.glb":"4fe85c16","models/wagon.glb":"9ad44c56","models/wall_art.glb":"7d44e0f2","models/wall_shelf.glb":"a492eca8","models/wallshelf.glb":"b7b47dfc","models/wb_big.glb":"c60a4dad","models/wb_grind.glb":"7aec67a0","models/wb_kenney.glb":"a1d2b35d","models/woodlog.glb":"ce8dc1bc","models/x_ciftci.glb":"a42d0387","models/x_cirak.glb":"79b6dbe1","models/x_coban.glb":"182b951e","sounds/at.mp3":"9cdbcf5a","sounds/bad.mp3":"d0f820d0","sounds/balta.mp3":"aefe026d","sounds/basari.mp3":"6b021cc3","sounds/bell.mp3":"8fc8dd14","sounds/brush.mp3":"8bd2ff23","sounds/cash.mp3":"38aab1ba","sounds/cekic.mp3":"7ecfc181","sounds/cikrik.mp3":"3c32f37d","sounds/cim.mp3":"2b7912ee","sounds/coin.mp3":"a39a6b15","sounds/cut.mp3":"cd70a443","sounds/dok.mp3":"22084014","sounds/dokuma.mp3":"dd427001","sounds/elmas.mp3":"79b0ac3c","sounds/fici.mp3":"dea49543","sounds/good.mp3":"541ba6d7","sounds/horoz.mp3":"5bb556f0","sounds/inek.mp3":"4bed3050","sounds/kalabalik.mp3":"7c4441ab","sounds/karistir.mp3":"967116a5","sounds/kaynama.mp3":"7fb75a89","sounds/kedi.mp3":"ff22dfde","sounds/kombo.mp3":"70f9a59a","sounds/kopek.mp3":"1aa667c5","sounds/korug.mp3":"02f6788d","sounds/koyun.mp3":"28468e1b","sounds/kus.mp3":"328ff133","sounds/list.json":"ccbadffa","sounds/mala.mp3":"3a05693c","sounds/muzik.mp3":"f5f1452d","sounds/ors_cekic.mp3":"f2f1e8bb","sounds/purmuz.mp3":"11d2113a","sounds/reddet.mp3":"3ead3dec","sounds/rende.mp3":"b9c98bfa","sounds/sand.mp3":"3c2e0e8d","sounds/sandik.mp3":"a014e17d","sounds/stitch.mp3":"81a13c10","sounds/sula.mp3":"30c5076b","sounds/tap.mp3":"c4df4408","sounds/tavuk.mp3":"1db76cce","sounds/testere.mp3":"f6a5cf1c","sounds/testere_tezgah.mp3":"cd85d98a","sounds/water.mp3":"ab85393d","sounds/yaprak.mp3":"880ae1c1"};const AU=p=>p+(AV[p]?'?v='+AV[p]:'');
const LD={n:0,t:0};
/* ses dosyalarını açılışta indir (AudioContext olmadan da), sonradan çöz */
const SBRAW={};let SBLIST=null;
try{LD.t++;fetch(AU('sounds/list.json')).then(r=>r.ok?r.json():[]).then(l=>{SBLIST=l;LD.n++;LD.t+=l.length;l.forEach(n=>fetch(AU('sounds/'+n)).then(r=>r.arrayBuffer()).then(b=>{SBRAW[n]=b;LD.n++}).catch(()=>{LD.n++}))}).catch(()=>{LD.n++})}catch(e){}
const HAD_SAVE=(()=>{try{return Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).some(k=>/^kraft-save/.test(k))}catch(e){return false}})();

/* ---------- hata takibi: oyunda çıkan hataları sunucuya bildirir (oyuncuya görünmez) ---------- */
const VER='261225.0928T';const ERRQ=[],ERRS=new Set();let ERRN=0,ERRT=0;
function errHash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}
function errCtx(){const c={v:VER,ua:navigator.userAgent.slice(0,140),w:innerWidth+'x'+innerHeight};try{c.view=view;c.phase=G.phase;c.gold=G.gold;c.tier=G.tier;c.day=G.day;c.rep=G.rep}catch(e){}try{if(K&&K.p){c.pid=K.p.id;c.si=K.si;c.step=K.st&&(K.st.ad||K.st.t)}}catch(e){}try{c.trail=ERRTRAIL.slice(-12)}catch(e){}return c}
const ERRTRAIL=[];function crumb(s){ERRTRAIL.push(Math.round(performance.now()/1000)+'s '+s);if(ERRTRAIL.length>20)ERRTRAIL.shift()}
function errRep(kind,msg,stack){if(location.hash==='#test')return;try{msg=String(msg||'?').slice(0,500);if(/ResizeObserver|^Script error\.?$|Failed to fetch|Load failed|NetworkError|The operation was aborted/i.test(msg))return;
 const st=String(stack||'').split('\n').slice(0,8).join('\n');const loc=st.split('\n').slice(0,3).map(l=>l.replace(/:\d+:\d+\)?$/,'').replace(/https?:\/\/[^ )]+\//g,'')).join('|');
 const sig=kind+':'+errHash(msg.replace(/\d+(\.\d+)?/g,'#')+'|'+loc);if(ERRS.has(sig)||ERRN>=25)return;ERRS.add(sig);ERRN++;ERRQ.push({sig,kind,msg,stack:st,ctx:errCtx()});errFlush()}catch(e){}}
function errFlush(){if(!ERRQ.length)return;let ok=false;try{ok=typeof rpc==='function'&&!!CL}catch(e){}if(!ok){setTimeout(errFlush,3000);return}
 const code=(()=>{try{return G.cloud||null}catch(e){return null}})();
 while(ERRQ.length){const e=ERRQ.shift();rpc('arasta_err',{p_sig:e.sig,p_kind:e.kind,p_msg:e.msg,p_stack:e.stack,p_ctx:e.ctx,p_ver:VER,p_code:code}).catch(()=>{})}}
addEventListener('error',e=>{if(e&&e.message)errRep('js',e.message,e.error&&e.error.stack||(e.filename+':'+e.lineno))});
addEventListener('unhandledrejection',e=>{const r=e&&e.reason;if(r==null||typeof r==='number'||typeof r==='string')return;errRep('promise',r.message||String(r),r.stack)});
/* ---------- uzaktan ayar: yönetici panelinden kapatılan özellikler ve duyuru ---------- */
let FLG={off:[],notice:null};
const FNAME={mezat:'Mezat',takas:'Takas',bit:'Bit pazarı',tamir:'Tamir',usta:'Usta müşteri',coban:'Çoban',tarla:'Yeni Tarla',kervan:'Kervan',dekor:'Dekorcu'};
function fOff(k,quiet){if(tOff(k))return true;if(!(FLG.off||[]).includes(k))return false;if(!quiet)try{toast(`${FNAME[k]||k} şu an bakımda, kısa süre sonra açılacak`,2000)}catch(e){}return true}
function flagsPull(){try{rpc('arasta_flags_get',{}).then(f=>{if(!f)return;FLG=Object.assign({off:[],notice:null},f);if(!Array.isArray(FLG.off))FLG.off=[];balApply();maintShow();noticeShow();eventShow()}).catch(()=>{})}catch(e){}}
function noticeShow(){const n=FLG.notice;if(!n||!n.id||!n.text)return;let seen=null;try{seen=localStorage.getItem('arasta-notice')}catch(e){}if(seen===String(n.id))return;
 const go=()=>{if(typeof G==='undefined'||G.phase==='craft'||G.phase==='result'||modalMode){setTimeout(go,4000);return}try{localStorage.setItem('arasta-notice',String(n.id))}catch(e){}
  openSheet('notice',`<h3>${esc(n.title||'Duyuru')}</h3><p style="white-space:pre-line">${esc(n.text)}</p><div style="text-align:center"><button class="btn g" data-close>Tamam</button></div>`);wire()};setTimeout(go,2500)}

/* ---------- panelden denge, etkinlik, bakım ---------- */
const BAL0={};
function numOk(v){v=+v;return Number.isFinite(v)&&v>0?v:null}
function balM(k){const b=FLG.bal||{};let m=numOk(b[k])||1;const e=FLG.event;if(e&&e.until>Date.now()&&numOk(e[k]))m*=+e[k];return m}
function prodM(id){const p=(FLG.bal||{}).prod||{};return numOk(p[id])||1}
function evOn(){const e=FLG.event;return !!(e&&e.until>Date.now())}
function balApply(){try{if(typeof OTO_COST==='undefined')return;if(!BAL0.c)BAL0.c=Object.assign({},OTO_COST);const c=(FLG.bal||{}).cost||{};for(const k in BAL0.c)OTO_COST[k]=Math.max(1,Math.round(numOk(c[k])||BAL0.c[k]))}catch(e){}}
function maintShow(){const m=FLG.maint,on=!!(m&&m.on)&&!(typeof G!=='undefined'&&G.owner);let el=document.getElementById('maintOv');
 if(!on){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.id='maintOv';el.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(32,58,50,.96);color:#f6ead2;display:flex;align-items:center;justify-content:center;text-align:center;padding:28px;font-family:inherit';document.body.appendChild(el);try{if(typeof save==='function')save()}catch(e){}}
 el.innerHTML=`<div style="max-width:340px"><div style="font-family:'DM Serif Display',serif;font-size:34px;margin-bottom:10px">Kısa bir bakım</div><p style="font-size:16px;line-height:1.5;white-space:pre-line">${esc(m.text||'Dükkânlar kısa süreliğine kapalı. İlerlemen güvende, birazdan geri döneceğiz.')}</p><button id="maintR" style="margin-top:18px;font:inherit;font-weight:700;padding:10px 22px;border-radius:12px;border:2px solid #f6ead2;background:transparent;color:#f6ead2">Tekrar dene</button></div>`;
 el.querySelector('#maintR').onclick=()=>location.reload()}
function eventShow(){const e=FLG.event;if(!evOn()||!e.id)return;let seen=null;try{seen=localStorage.getItem('arasta-ev')}catch(x){}if(seen===String(e.id))return;
 const go=()=>{if(typeof G==='undefined'||G.phase==='craft'||G.phase==='result'){setTimeout(go,4000);return}try{localStorage.setItem('arasta-ev',String(e.id))}catch(x){}
  const parts=[];if(numOk(e.sell)&&+e.sell!==1)parts.push('Satışlar '+(+e.sell)+' kat altın');if(numOk(e.gem)&&+e.gem!==1)parts.push('Elmas bulma şansı '+(+e.gem)+' kat');
  const left=Math.max(1,Math.round((e.until-Date.now())/3600000));try{toast(`<b>${esc(e.title||'Etkinlik')}</b><br>${parts.join(' · ')}${parts.length?'<br>':''}${left} saat sürecek`,4200)}catch(x){}};setTimeout(go,4500)}
/* ---------- hediye kodu ---------- */
function playerId(){if(typeof G!=='undefined'&&G.cloud)return G.cloud;let u=null;try{u=localStorage.getItem('arasta-uid');if(!u){u='U'+Math.random().toString(36).slice(2,12)+Date.now().toString(36);localStorage.setItem('arasta-uid',u)}}catch(e){u='U'+Math.random().toString(36).slice(2,12)}return u}
function openGift(){openSheet('gift',`<h3 class="bkh"><button class="bkb" id="gfBack" aria-label="Geri">‹</button>Hediye kodu</h3><p>Duyurularda ya da sosyal medyada paylaşılan kodu yaz.</p><input id="gfT" maxlength="24" autocomplete="off" style="width:100%;box-sizing:border-box;border:2px solid var(--ln);border-radius:12px;padding:12px;font:inherit;font-size:18px;letter-spacing:2px;text-transform:uppercase;text-align:center;background:#fffaf0;color:var(--ink)" placeholder="KOD"><p class="chint" id="gfE" style="color:#b5533c;min-height:1em;text-align:center"></p><div style="text-align:center"><button class="btn g" id="gfS">Kullan</button></div>`+closeBtn);wire();
 $('gfBack').onclick=()=>{menuTab='ayar';renderMenu()};const t=$('gfT');t.oninput=()=>{$('gfE').textContent=''};
 $('gfS').onclick=()=>{const c=t.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<3){$('gfE').textContent='Kodu yaz';return}const b=$('gfS');b.disabled=true;b.textContent='Kontrol ediliyor…';
  rpc('arasta_redeem',{p_gift:c,p_who:playerId()}).then(r=>{b.disabled=false;b.textContent='Kullan';const M={none:'Böyle bir kod yok',used:'Bu kodu zaten kullandın',expired:'Bu kodun süresi dolmuş',full:'Bu kodun kullanım hakkı bitmiş',rate:'Biraz bekleyip tekrar dene',who:'Bir sorun oldu, tekrar dene'};
   if(!r||r.err){$('gfE').textContent=M[r&&r.err]||'Bir sorun oldu, tekrar dene';return}
   const g=Math.max(0,+r.gold||0),e=Math.max(0,+r.elmas||0);G.gold+=g;G.elmas=(G.elmas||0)+e;hud();save();try{cloudPush(true)}catch(x){}try{sfx.fan()}catch(x){}
   closeSheet&&closeSheet();toast(`Hediye alındı${r.note?': '+esc(r.note):''}<br>${g?'+'+g+' altın':''}${g&&e?' · ':''}${e?'+'+e+' elmas':''}`,3000)}).catch(()=>{b.disabled=false;b.textContent='Kullan';$('gfE').textContent='Bağlantı yok, tekrar dene'})}}
/* ---------- oyuncunun sorun bildirmesi ---------- */
function openReport(){openSheet('report',`<h3 class="bkh"><button class="bkb" id="rpBack" aria-label="Geri">‹</button>Sorun bildir</h3><p>Ne oldu? Kısaca yaz; oyun, o anki durumunu (ekran, adım, altın) kendisi ekler.</p><textarea id="rpT" maxlength="1200" rows="5" style="width:100%;box-sizing:border-box;border:2px solid var(--ln);border-radius:12px;padding:10px;font:inherit;background:#fffaf0;color:var(--ink)" placeholder="Örn: Tamir bitince ödeme yanlış göründü"></textarea><p class="chint" id="rpE" style="color:#b5533c;min-height:1em"></p><div style="text-align:center"><button class="btn g" id="rpS">Gönder</button></div>`+closeBtn);wire();
 $('rpBack').onclick=()=>{menuTab='ayar';renderMenu()};const t=$('rpT');t.oninput=()=>{$('rpE').textContent=''};
 $('rpS').onclick=()=>{const m=t.value.trim();if(m.length<5){$('rpE').textContent='Biraz daha ayrıntı yaz (en az 5 harf)';return}const b=$('rpS');b.disabled=true;b.textContent='Gönderiliyor…';
  const ctx=errCtx();ctx.errs=[...ERRS].slice(-5);rpc('arasta_report',{p_code:G.cloud||null,p_msg:m,p_ctx:ctx}).then(ok=>{if(ok){closeSheet();toast('Teşekkürler, bildirimin ulaştı',1800)}else{b.disabled=false;b.textContent='Gönder';$('rpE').textContent='Çok sık bildirim gönderdin, biraz sonra tekrar dene'}}).catch(()=>{b.disabled=false;b.textContent='Gönder';$('rpE').textContent='Bağlantı yok, tekrar dene'})}}

const $=id=>document.getElementById(id);
const frame=$('frame'),canvas=$('c'),fx=$('fx'),ctx=fx.getContext('2d');
const R=new THREE.WebGLRenderer({canvas,antialias:true});
const LOW=(matchMedia&&matchMedia('(pointer:coarse)').matches)||innerWidth<820,MAXDPR=LOW?1.3:2;R.setPixelRatio(Math.min(devicePixelRatio,MAXDPR));R.shadowMap.enabled=true;R.shadowMap.type=LOW?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
const S=new THREE.Scene();S.background=new THREE.Color('#2b1d12');
const cam=new THREE.PerspectiveCamera(62,1,0.05,80);
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const OI=20,OB=-20,OP=40,OD=-40;
const VIEWS={home:{p:V(0,1.75,3.6),l:V(0,1.05,-1.2)},bench:{p:V(0,3.3,2.36),l:V(0,1.1,1.63)},
islik:{p:V(OI,11.4,6.6),l:V(OI,0,0.9)},bahce:{p:V(OB,8.6,11.1),l:V(OB,0,3.0)},pazar:{p:V(OP,11.2,5.6),l:V(OP,0,-1.0)},depo:{p:V(OD,2.3,2.7),l:V(OD,1.45,-2.85)},vitrin:{p:V(-1.75,1.72,-1.45),l:V(2.7,1.62,-1.45)}};
const camCur={p:VIEWS.home.p.clone(),l:VIEWS.home.l.clone()};let sway=1,view='home';
let W=1,H=1,dpr=1;
function resize(){W=frame.clientWidth;H=frame.clientHeight;dpr=Math.min(devicePixelRatio,MAXDPR);R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();fx.width=W*dpr;fx.height=H*dpr}
addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,300));document.addEventListener('visibilitychange',()=>setTimeout(resize,200));if(window.ResizeObserver)new ResizeObserver(()=>resize()).observe(frame);resize();

const M=(c,r)=>new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:r==null?0.85:r});
const glow=c=>new THREE.MeshBasicMaterial({color:c});
const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
const Cy=(a,b,h,s)=>new THREE.CylinderGeometry(a,b,h,s||10);
function mesh(g,m){const o=new THREE.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;return o}
function put(par,g,m,x,y,z){const o=mesh(g,m);o.position.set(x,y,z);par.add(o);return o}
const add=(g,m,x,y,z)=>put(S,g,m,x,y,z);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shade=(hex,a)=>{const c=new THREE.Color(hex);c.setRGB(clamp(c.r*(1+a),0,1),clamp(c.g*(1+a),0,1),clamp(c.b*(1+a),0,1));return '#'+c.getHexString()};

function soleShape(sc){const s=new THREE.Shape(),N=56;for(let i=0;i<=N;i++){const t=i/N*Math.PI*2,y=Math.sin(t)*0.3*sc,toe=(Math.sin(t)+1)/2;
const w=(0.075+0.045*toe-0.022*Math.exp(-((toe-0.42)**2)/0.02))*sc,x=Math.cos(t)*w;i?s.lineTo(x,y):s.moveTo(x,y)}return s}
function rrect(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);
s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function wedgeShape(r,a0,a1){const s=new THREE.Shape(),N=24;s.moveTo(0,0);for(let i=0;i<=N;i++){const t=a0+(a1-a0)*i/N;s.lineTo(Math.cos(t)*r,Math.sin(t)*r)}s.lineTo(0,0);return s}
function rotShape(sh,a){if(!a)return sh;const c=Math.cos(a),n=Math.sin(a),s=new THREE.Shape(sh.getPoints(60).map(p=>new THREE.Vector2(p.x*c-p.y*n,p.x*n+p.y*c)));return s}
function circleShape(r){const s=new THREE.Shape(),N=40;for(let i=0;i<=N;i++){const t=i/N*Math.PI*2;i?s.lineTo(Math.cos(t)*r,Math.sin(t)*r):s.moveTo(r,0)}return s}
function spoonShape(){const s=new THREE.Shape(),rx=0.085,ry=0.13,cy=0.2,hw=0.02,a=Math.asin(hw/rx);s.moveTo(-hw,-0.36);s.lineTo(-hw,cy-ry*Math.cos(a));
for(let i=0;i<=28;i++){const th=-Math.PI/2-a-(2*Math.PI-2*a)*i/28;s.lineTo(rx*Math.cos(th),cy+ry*Math.sin(th))}s.lineTo(hw,-0.36);s.quadraticCurveTo(0,-0.4,-hw,-0.36);return s}
function hideShape(Rr){const s=new THREE.Shape(),N=22;for(let i=0;i<=N;i++){const t=i/N*Math.PI*2,r=Rr*(1+0.12*Math.sin(3*t)+0.08*Math.sin(5*t+1)),x=Math.cos(t)*r*1.25,y=Math.sin(t)*r*0.85;i?s.lineTo(x,y):s.moveTo(x,y)}return s}
const ext=(sh,d,bv)=>new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:!!bv,bevelThickness:bv||0,bevelSize:bv?bv*0.6:0,bevelSegments:2,curveSegments:12});
function flat(sh,d,hex,bv){const m=mesh(ext(sh,d,bv),typeof hex==='string'?M(hex):hex);m.rotation.x=-Math.PI/2;return m}
function shapePts(sh,n,c,yo,sc){sc=sc||1;return sh.getSpacedPoints(n).slice(0,n).map(p=>V(c.x+p.x*sc,c.y+(yo||0),c.z-p.y*sc))}
function lineSeg(par,a,b,hex,th){const d=Math.hypot(b.x-a.x,b.z-a.z),m=mesh(B(th||0.008,th||0.008,d),M(hex));m.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);m.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);par.add(m);return m}

/* ---------- oyun ikonları: emoji yerine çizilmiş SVG ikonlar ---------- */
const IK='stroke="#4a3423" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
const SVI={
gem:`<path d="M7 4h10l4 5.5L12 21 3 9.5z" fill="#6fd0e8" ${IK}/><path d="M3 9.5h18M7 4l2.5 5.5L12 21l2.5-11.5L17 4M12 4l-2.5 5.5M12 4l2.5 5.5" fill="none" stroke="#1f5f78" stroke-width="1"/>`,
star:`<path d="M12 2.5l2.9 6 6.6.8-4.8 4.6 1.2 6.6L12 17.3l-5.9 3.2 1.2-6.6L2.5 9.3l6.6-.8z" fill="#ffcf3a" ${IK}/>`,
coin:`<circle cx="12" cy="12" r="9" fill="#e8a915" ${IK}/><circle cx="12" cy="12" r="4.5" fill="none" stroke="#7a5408" stroke-width="1.5"/>`,
lock:`<path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" ${IK}/><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#d9a23a" ${IK}/><circle cx="12" cy="15.5" r="1.4" fill="#4a3423"/>`,
tag:`<path d="M3 12V4h8l10 10-8 8z" fill="#e9c46a" ${IK}/><circle cx="7.5" cy="8.5" r="1.6" fill="#fff" ${IK}/>`,
wheat:`<path d="M12 22V6" fill="none" ${IK}/>${[7,11,15].map(y=>`<ellipse cx="9.3" cy="${y}" rx="2" ry="3.2" transform="rotate(-35 9.3 ${y})" fill="#e2b84a" ${IK}/><ellipse cx="14.7" cy="${y}" rx="2" ry="3.2" transform="rotate(35 14.7 ${y})" fill="#e2b84a" ${IK}/>`).join('')}<ellipse cx="12" cy="4" rx="1.8" ry="2.8" fill="#e2b84a" ${IK}/>`,
wrench:`<path d="M14.5 3.5a5 5 0 0 0-5.3 6.6L3.5 15.8a2 2 0 0 0 2.8 2.8l5.7-5.7a5 5 0 0 0 6.6-5.3l-3 3-2.6-.6-.6-2.6z" fill="#b8bcc0" ${IK}/>`,
box:`<path d="M12 2.8l8.5 4.4v9.6L12 21.2l-8.5-4.4V7.2z" fill="#c9955a" ${IK}/><path d="M3.5 7.2L12 11.6l8.5-4.4M12 11.6v9.6" fill="none" ${IK}/>`,
leaf:`<path d="M5 19C4 10 9 4 20 4c0 11-6 16-15 15z" fill="#6aa84f" ${IK}/><path d="M5 19L14 10" fill="none" ${IK}/>`,
hammer:`<path d="M13 9l-9 9a1.6 1.6 0 0 0 2.2 2.2l9-9" fill="#a0703c" ${IK}/><path d="M10.5 5.5l4-3 7 7-3 4z" fill="#8a8f96" ${IK}/>`,
sparkle:`<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="#ffd24a" ${IK}/>`,
recycle:`<path d="M7 7.5A7 7 0 0 1 19 10M17 16.5A7 7 0 0 1 5 14" fill="none" stroke="#2f6b5a" stroke-width="2.2" stroke-linecap="round"/><path d="M19.5 5v5h-5M4.5 19v-5h5" fill="none" stroke="#2f6b5a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
crack:`<path d="M12 21C6 17 3 13 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 4-3 8-9 12z" fill="#d0503c" ${IK}/><path d="M12 8l-1.5 3.5 2.5 2-2 3.5" fill="none" stroke="#fff3dc" stroke-width="1.6" stroke-linecap="round"/>`,
scratch:`<rect x="3" y="4" width="18" height="16" rx="3" fill="#e9dcc0" ${IK}/><path d="M7 15l5-6M10 17l6-8M14 16l3-4" fill="none" stroke="#8a5530" stroke-width="1.5" stroke-linecap="round"/>`,
fog:`<path d="M3 8c3-2 6 2 9 0s6-2 9 0M3 13c3-2 6 2 9 0s6-2 9 0M3 18c3-2 6 2 9 0s6-2 9 0" fill="none" stroke="#8a9aa4" stroke-width="2" stroke-linecap="round"/>`,
clock:`<circle cx="12" cy="12" r="9" fill="#fffaf0" ${IK}/><path d="M12 7v5l3.5 2" fill="none" ${IK}/>`,
live:`<circle cx="12" cy="12" r="6" fill="#d0503c" stroke="#fff" stroke-width="2"/>`,
bag:`<rect x="3" y="8" width="18" height="12" rx="2.5" fill="#a0703c" ${IK}/><path d="M9 8V5.5h6V8M3 13h18" fill="none" ${IK}/>`,
sheep:`<path d="M6 16a3 3 0 0 1-.5-5.9A3.5 3.5 0 0 1 11 7a3.5 3.5 0 0 1 6 1.5 3 3 0 0 1 .5 6A3 3 0 0 1 13 17a3 3 0 0 1-7-1z" fill="#fffaf0" ${IK}/><ellipse cx="19" cy="11.5" rx="2.4" ry="2" fill="#4a3423"/><path d="M8.5 17v3.5M14 17v3.5" fill="none" ${IK}/>`,
medal:`<path d="M8 2.5l4 6 4-6" fill="none" stroke="#b5533c" stroke-width="2.4"/><circle cx="12" cy="15" r="6" fill="#e8a915" ${IK}/><path d="M12 12l1 2 2 .3-1.5 1.4.4 2.1L12 16.8l-1.9 1 .4-2.1L9 14.3l2-.3z" fill="#fff3dc"/>`,
puzzle:`<path d="M4 8h4a2.2 2.2 0 1 1 4 0h4v4a2.2 2.2 0 1 1 0 4v4H4v-4a2.2 2.2 0 1 0 0-4z" fill="#7fb3d5" ${IK}/>`,
person:`<circle cx="12" cy="7" r="3.6" fill="#f1c9a0" ${IK}/><path d="M4.5 21a7.5 7.5 0 0 1 15 0z" fill="#2f6b5a" ${IK}/>`,
farmer:`<circle cx="12" cy="8.5" r="3.4" fill="#f1c9a0" ${IK}/><path d="M5 6.5h14M8 6.5c0-2.5 1.8-4 4-4s4 1.5 4 4" fill="#e2b84a" ${IK}/><path d="M4.5 21a7.5 7.5 0 0 1 15 0z" fill="#6a8a3a" ${IK}/>`,
apprentice:`<circle cx="12" cy="8.5" r="3.4" fill="#f1c9a0" ${IK}/><path d="M8.2 7a4 4 0 0 1 7.6 0H18" fill="#b5533c" ${IK}/><path d="M4.5 21a7.5 7.5 0 0 1 15 0z" fill="#8a5530" ${IK}/>`,
sun:`<circle cx="12" cy="12" r="4.6" fill="#ffcf3a" ${IK}/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" fill="none" stroke="#e0a020" stroke-width="2" stroke-linecap="round"/>`,
cloud:`<path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 8.5a4.8 4.8 0 0 1 .5 9.5z" fill="#eef2f4" ${IK}/>`,
umbrella:`<path d="M2.5 12a9.5 9.5 0 0 1 19 0c-1.6-1.4-3.2-1.4-4.75 0-1.6-1.4-3.2-1.4-4.75 0-1.6-1.4-3.2-1.4-4.75 0-1.6-1.4-3.2-1.4-4.75 0z" fill="#8a5ac0" ${IK}/><path d="M12 12v6.5a2 2 0 0 1-4 0" fill="none" ${IK}/>`,
snow:`<path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2" fill="none" stroke="#5aa9d6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
wind:`<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7" fill="none" stroke="#8a9aa4" stroke-width="2" stroke-linecap="round"/>`,
flower:`${[0,72,144,216,288].map(a=>`<ellipse cx="12" cy="6.8" rx="3" ry="4" transform="rotate(${a} 12 12)" fill="#f2a6c0" ${IK}/>`).join('')}<circle cx="12" cy="12" r="2.8" fill="#ffcf3a" ${IK}/>`,
autumn:`<path d="M12 2l2 4.5 4-1.5-1 4.5 4.5 1-3.5 3 1.5 3.5-4.5-.5L12 21l-3-4.5-4.5.5L6 13.5l-3.5-3 4.5-1-1-4.5 4 1.5z" fill="#d9772a" ${IK}/><path d="M12 21V11" fill="none" ${IK}/>`,
fire:`<path d="M12 2.5c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 0 2 1 3 2 3 0-3-1-5 1-8z" fill="#f08a24" ${IK}/><path d="M12 13c1.5 1.5 2.5 2.5 2.5 4a2.5 2.5 0 0 1-5 0c0-1.5 1-2.5 2.5-4z" fill="#ffd24a"/>`,
wave:`<path d="M2 14c2.5-3 5-3 7.5 0s5 3 7.5 0 4.5-2 5-1.5V21H2z" fill="#5aa9d6" ${IK}/><path d="M2 9c2.5-3 5-3 7.5 0s5 3 7.5 0" fill="none" stroke="#5aa9d6" stroke-width="2" stroke-linecap="round"/>`,
rock:`<path d="M3 19l2.5-8 5-5 6 2 4.5 6.5L19 19z" fill="#9a968c" ${IK}/><path d="M10.5 6l1 6 5.5-4" fill="none" stroke="#6a665c" stroke-width="1.2"/>`,
bug:`<ellipse cx="12" cy="13.5" rx="5" ry="6.5" fill="#6a8a3a" ${IK}/><circle cx="12" cy="6" r="2.6" fill="#4a3423"/><path d="M12 7.5v12.5M7 11H3.5M7 15H3M17 11h3.5M17 15h4M10.5 4l-1.5-2M13.5 4l1.5-2" fill="none" ${IK}/>`,
wilt:`<path d="M12 21V12c0-3 3-4 5-2" fill="none" stroke="#6a8a3a" stroke-width="2" stroke-linecap="round"/><path d="M17 10c1.5-1 3 0 3 2s-2 3.5-3.5 3-2-3.5.5-5z" fill="#b5533c" ${IK}/><path d="M12 15c-3 0-5-2-5-4 2 0 5 1 5 4z" fill="#a0a060" ${IK}/>`,
sick:`<rect x="9.5" y="2.5" width="5" height="13" rx="2.5" fill="#fffaf0" ${IK}/><circle cx="12" cy="17.5" r="4" fill="#d0503c" ${IK}/><path d="M12 8v9" stroke="#d0503c" stroke-width="2"/>`,
warn:`<path d="M12 3l9.5 17h-19z" fill="#e0a23a" ${IK}/><path d="M12 9v5" stroke="#4a3423" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.3" fill="#4a3423"/>`,
storm:`<path d="M3 5h18M5 9h14M7 13h10M9 17h6M11 21h2" fill="none" stroke="#8a9aa4" stroke-width="2.2" stroke-linecap="round"/>`,
up:`<path d="M12 4l7 8h-4.5v8h-5v-8H5z" fill="#2f6b5a" ${IK}/>`,
window:`<rect x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#bfe3f2" ${IK}/><path d="M12 3.5v17M3.5 12h17" fill="none" stroke="#8a3a2a" stroke-width="2"/>`,
shelf:`<rect x="3.5" y="3" width="17" height="18" rx="1.5" fill="#c9955a" ${IK}/><path d="M3.5 9h17M3.5 15h17" fill="none" ${IK}/><rect x="6" y="5" width="3" height="4" fill="#b5533c"/><rect x="13" y="11" width="4" height="4" fill="#2f6b5a"/>`,
bolt:`<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#ffcf3a" ${IK}/>`,
music:`<path d="M9 18V5l11-2v13" fill="none" ${IK}/><circle cx="6.5" cy="18" r="2.8" fill="#2f6b5a" ${IK}/><circle cx="17.5" cy="16" r="2.8" fill="#2f6b5a" ${IK}/>`,
steam:`<path d="M7 20c-2-3 2-5 0-8s2-5 0-8M12 20c-2-3 2-5 0-8s2-5 0-8M17 20c-2-3 2-5 0-8s2-5 0-8" fill="none" stroke="#8a9aa4" stroke-width="2" stroke-linecap="round"/>`,
axe:`<path d="M6 21L16 7" fill="none" stroke="#a0703c" stroke-width="2.6" stroke-linecap="round"/><path d="M12.5 4.5c3-2 7-1 8.5 1.5l-4.5 6.5c-2-1-4-3-4-8z" fill="#b8bcc0" ${IK}/>`,
palette:`<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 1.6-2.2-.5-1.4.4-2.8 1.9-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10z" fill="#e9c46a" ${IK}/><circle cx="7.5" cy="11" r="1.6" fill="#d0503c"/><circle cx="10" cy="7" r="1.6" fill="#2f6b8a"/><circle cx="15" cy="7.5" r="1.6" fill="#6aa84f"/>`,
brush:`<path d="M14 3l7 7-6.5 4.5-5-5z" fill="#2f6b8a" ${IK}/><path d="M9.5 9.5l5 5-2 2c-1 3-4 5-9 4 1-4 1.5-7.5 4-9z" fill="#c9955a" ${IK}/>`,
sponge:`<rect x="3" y="7" width="18" height="11" rx="4" fill="#ffd24a" ${IK}/><circle cx="8" cy="11" r="1" fill="#c99a1a"/><circle cx="13" cy="13.5" r="1.2" fill="#c99a1a"/><circle cx="17" cy="10.5" r=".9" fill="#c99a1a"/>`,
clamp:`<path d="M6 4h9v4H10v8h5v4H6z" fill="#8a8f96" ${IK}/><path d="M18 2v20M15 12h6" fill="none" stroke="#4a3423" stroke-width="2" stroke-linecap="round"/>`,
glue:`<path d="M9 9h6v11a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 20z" fill="#efe6c8" ${IK}/><path d="M10 9V6h4v3M11 6V3h2v3" fill="#b5533c" ${IK}/>`,
log:`<rect x="2.5" y="8" width="19" height="9" rx="4.5" fill="#a0703c" ${IK}/><ellipse cx="19" cy="12.5" rx="2.5" ry="4.5" fill="#e2c08a" ${IK}/>`,
scissors:`<circle cx="6" cy="17" r="3" fill="none" stroke="#b5533c" stroke-width="2"/><circle cx="6" cy="7" r="3" fill="none" stroke="#b5533c" stroke-width="2"/><path d="M8.5 8.5L21 18M8.5 15.5L21 6" fill="none" stroke="#8a8f96" stroke-width="2" stroke-linecap="round"/>`,
saw:`<path d="M3 13l14-7 2 4-14 7z" fill="#b8bcc0" ${IK}/><path d="M17 6l4-1 1 5-3 0" fill="#a0703c" ${IK}/>`,
knife:`<path d="M3 15L15 4c2 2 2 5 0 7L8 16z" fill="#c8ccd0" ${IK}/><path d="M8 16l-3 4a1.5 1.5 0 0 1-2-2l2-3" fill="#5a3519" ${IK}/>`,
needle:`<path d="M5 19L19 5" stroke="#8a8f96" stroke-width="2" stroke-linecap="round"/><ellipse cx="18" cy="6" rx="1.2" ry="2.2" transform="rotate(45 18 6)" fill="none" stroke="#4a3423" stroke-width="1.2"/><path d="M18 6c-4 2-8-1-10 4" fill="none" stroke="#2f6b8a" stroke-width="1.6"/>`,
brick:`<rect x="3" y="7" width="18" height="10" rx="1.5" fill="#c9955a" ${IK}/><path d="M3 12h18M9 7v5M15 12v5" fill="none" ${IK}/>`,
check:`<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#2f6b5a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
cards:`<rect x="4" y="5" width="11" height="15" rx="2" fill="#e9c46a" ${IK} transform="rotate(-8 9 12)"/><rect x="9" y="4" width="11" height="15" rx="2" fill="#fffaf0" ${IK}/>`,
};
function ic(n,c){const p=SVI[n];return p?`<svg class="gi${c?' '+c:''}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`:''}
/* Kalan emojileri her yerde ikonla değiştir */
const EMO={'🧑‍🌾':'farmer','🧑‍🔧':'apprentice','💎':'gem','🔒':'lock','🏷':'tag','🌾':'wheat','🔧':'wrench','📦':'box','🌿':'leaf','🔨':'hammer','✨':'sparkle','♻':'recycle','💔':'crack','〰':'scratch','🌫':'fog','⏳':'clock','🔴':'live','🧳':'bag','🐑':'sheep','🏅':'medal','🧩':'puzzle','🛠':'wrench','⚒':'hammer','⭐':'star','🏺':'cards','☀':'sun','☁':'cloud','☂':'umbrella','❄':'snow','💨':'wind','🌸':'flower','🍂':'autumn','🔥':'fire','🌊':'wave','🪨':'rock','🐛':'bug','🥀':'wilt','🤒':'sick','⚠':'warn','🌪':'storm','⬆':'up','🪟':'window','🗄':'shelf','⚡':'bolt','🎵':'music','♨':'steam','🪓':'axe','🎨':'palette','🖌':'brush','🧽':'sponge','🗜':'clamp','🧴':'glue','🪵':'log','✂':'scissors','🪚':'saw','🔪':'knife','🪡':'needle','🧱':'brick','❔':'puzzle','✦':'sparkle'};
const EMORX=new RegExp('('+Object.keys(EMO).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\uFE0F?','gu');
function emoFix(root){const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),L=[];let n;while(n=tw.nextNode()){if(EMORX.test(n.nodeValue))L.push(n);EMORX.lastIndex=0}
 L.forEach(t=>{const p=t.parentNode;if(!p||p.closest&&p.closest('svg'))return;const sp=document.createElement('span');sp.innerHTML=t.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(EMORX,(m,k)=>ic(EMO[k]));const f=document.createDocumentFragment();while(sp.firstChild)f.appendChild(sp.firstChild);p.replaceChild(f,t)})}
function emoWatch(){const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){if(m.target.parentNode)emoFix(m.target.parentNode)}else m.addedNodes.forEach(x=>{if(x.nodeType===1)emoFix(x);else if(x.nodeType===3&&x.parentNode)emoFix(x.parentNode)})}});
 ['frame'].forEach(id=>{const el=document.getElementById(id);if(el){emoFix(el);mo.observe(el,{childList:true,subtree:true,characterData:true})}})}

/* ---------- malzeme modelleri ---------- */
function buckle(hex){const g=new THREE.Group(),m=M(hex||'#d4b04a',0.4);put(g,B(0.12,0.016,0.016),m,0,0.008,-0.04);put(g,B(0.12,0.016,0.016),m,0,0.008,0.04);
put(g,B(0.016,0.016,0.096),m,-0.055,0.008,0);put(g,B(0.016,0.016,0.096),m,0.055,0.008,0);put(g,B(0.01,0.01,0.08),m,0,0.012,0);return g}
function pot(hex){const g=new THREE.Group();put(g,Cy(0.075,0.065,0.1,10),M('#b06a3a'),0,0.05,0);put(g,Cy(0.068,0.068,0.01,10),M(hex,0.3),0,0.1,0);
const rim=mesh(new THREE.TorusGeometry(0.075,0.01,5,12),M('#8a4f28'));rim.rotation.x=Math.PI/2;rim.position.y=0.1;g.add(rim);return g}
const PAINTS=[{id:'kahve',ad:'Kahverengi',hex:'#8a4214'},{id:'kirmizi',ad:'Kırmızı',hex:'#d42a1e'},{id:'lacivert',ad:'Lacivert',hex:'#1f48b8'},{id:'siyah',ad:'Siyah',hex:'#151313'},{id:'sari',ad:'Sarı',hex:'#f2b80f'},{id:'mor',ad:'Mor',hex:'#8a2fb8'}];
function seedMk(hex){return ()=>{const g=new THREE.Group();const s=put(g,new THREE.SphereGeometry(0.09,8,6),M('#cdbb94'),0,0.08,0);s.scale.set(1,0.9,1);put(g,Cy(0.035,0.05,0.05,6),M('#cdbb94'),0,0.17,0);put(g,Cy(0.04,0.04,0.012,8),M('#8a5530'),0,0.155,0);
[[0.12,0.015,0.05],[0.15,0.015,-0.02],[0.1,0.015,-0.07]].forEach(p=>put(g,new THREE.SphereGeometry(0.022,5,4),M(hex),p[0],p[1],p[2]));put(g,Cy(0.035,0.035,0.006,8),M(hex),0,0.09,0.088).rotation.x=Math.PI/2;return g}}
const CROPS={tohum_pamuk:{out:'pamuk',n:4,s:35,hex:'#f6f3ea',f:10},tohum_civit:{out:'civit',n:4,s:35,hex:'#3d6680',f:10},tohum_kokboya:{out:'kokboya',n:4,s:35,hex:'#b23a2a',f:10},tohum_papatya:{out:'papatya',n:4,s:35,hex:'#f2c230',f:10},tohum_keten:{out:'keten',n:4,s:45,hex:'#8fb4d9',f:14,t:2}};
const MATS={
hamderi:{ad:'Ham deri',g:'Ham madde',mk:()=>{const g=new THREE.Group();g.add(flat(hideShape(0.16),0.012,'#b98a62'));const f=flat(hideShape(0.12),0.004,'#c99a72');f.position.y=0.012;g.add(f);return g}},
pamuk:{ad:'Pamuk',g:'Ham madde',mk:()=>{const g=new THREE.Group();const st=put(g,Cy(0.008,0.01,0.22,5),M('#6b4a2b'),0,0.11,0);st.rotation.z=0.2;
[[0,0.2,0],[0.05,0.16,0.03],[-0.05,0.15,-0.02],[0.02,0.12,-0.05],[-0.03,0.23,0.04]].forEach(p=>put(g,new THREE.IcosahedronGeometry(0.045,0),M('#f6f3ea'),p[0],p[1],p[2]));return g}},
kutuk:{ad:'Kütük',g:'Ham madde',mk:()=>{const g=new THREE.Group();const l=put(g,Cy(0.08,0.085,0.34,8),M('#6b4528'),0,0.085,0);l.rotation.z=Math.PI/2;
[-0.171,0.171].forEach(x=>{const c=put(g,Cy(0.07,0.07,0.004,8),M('#d9b07a'),x,0.085,0);c.rotation.z=Math.PI/2});return g}},
kokboya:{ad:'Kök boya',g:'Ham madde',mk:()=>{const g=new THREE.Group();for(let i=0;i<4;i++){const r=put(g,new THREE.ConeGeometry(0.02,0.18,5),M('#b23a2a'),(i-1.5)*0.035,0.09,0);r.rotation.z=Math.PI+(i-1.5)*0.15}
for(let i=0;i<3;i++)put(g,new THREE.ConeGeometry(0.035,0.12,5),M('#4f7a3a'),(i-1)*0.04,0.24,0);return g}},
civit:{ad:'Çivit yaprağı',g:'Ham madde',mk:()=>{const g=new THREE.Group();put(g,Cy(0.008,0.008,0.16,5),M('#3f5a2c'),0,0.08,0);
[[0,0.17,0],[0.06,0.12,0.02],[-0.06,0.11,-0.02],[0.03,0.06,-0.05]].forEach(p=>{const l=put(g,new THREE.SphereGeometry(0.05,6,4),M('#3d6680'),p[0],p[1],p[2]);l.scale.set(1,0.35,0.6)});return g}},
ceviz:{ad:'Ceviz kabuğu',g:'Ham madde',mk:()=>{const g=new THREE.Group();[[0,0.05,0],[0.09,0.045,0.03],[-0.07,0.045,0.05],[0.02,0.12,0.02]].forEach(p=>put(g,new THREE.DodecahedronGeometry(0.05),M('#6b4a2b'),p[0],p[1],p[2]));return g}},
kaucuk:{ad:'Kauçuk',g:'Ham madde',mk:()=>{const g=new THREE.Group();put(g,B(0.22,0.08,0.14),M('#2f2a26',0.6),0,0.04,0);put(g,B(0.2,0.01,0.12),M('#3d3732',0.6),0,0.085,0);return g}},
pirinc:{ad:'Pirinç külçe',g:'Ham madde',mk:()=>{const g=new THREE.Group();put(g,B(0.22,0.05,0.11),M('#c9a23a',0.35),0,0.025,0);put(g,B(0.17,0.03,0.07),M('#d9b44a',0.35),0,0.065,0);return g}},
kurum:{ad:'Kurum',g:'Ham madde',mk:()=>{const g=new THREE.Group();const s=put(g,new THREE.SphereGeometry(0.1,8,6),M('#cdbb94'),0,0.09,0);s.scale.set(1,0.9,1);put(g,Cy(0.03,0.05,0.05,6),M('#cdbb94'),0,0.19,0);put(g,Cy(0.07,0.07,0.01,8),M('#262220'),0,0.17,0);return g}},cehri:{ad:'Cehri',g:'Ham madde',mk:()=>{const g=new THREE.Group();const t=put(g,Cy(0.006,0.008,0.22,4),M('#6b4a2e'),0,0.04,0);t.rotation.z=Math.PI/2;for(let i=0;i<9;i++)put(g,new THREE.SphereGeometry(0.022,7,5),M(i%3?'#c9a51a':'#7a8a2a',0.5),-0.08+(i%5)*0.04,0.06+Math.floor(i/5)*0.03,(i%2)*0.025-0.012);for(let i=0;i<3;i++){const l=put(g,new THREE.SphereGeometry(0.04,6,4),M('#4f7a3a'),-0.07+i*0.07,0.05,0.04);l.scale.set(1,0.25,0.55)}return g}},balik:{ad:'Balık',g:'Ham madde',mk:()=>{const g=new THREE.Group();const b=put(g,new THREE.SphereGeometry(0.06,10,7),M('#8a9aa8',0.35),0,0.05,0);b.scale.set(0.55,0.45,1.5);const t=put(g,new THREE.ConeGeometry(0.04,0.06,4),M('#6f7f8c',0.4),0,0.05,-0.11);t.rotation.x=-Math.PI/2;t.scale.z=0.3;put(g,new THREE.SphereGeometry(0.008,6,5),M('#111'),0.022,0.06,0.06);return g}},hceviz:{ad:'Hindistan cevizi',g:'Ham madde',mk:()=>{const g=new THREE.Group();[[0,0],[0.09,0.04]].forEach(q=>{const c=put(g,new THREE.DodecahedronGeometry(0.055,1),M('#6b4a2b',0.95),q[0],0.05,q[1]);c.scale.set(1,0.9,1.1);[[0.015,0.02],[-0.015,0.02],[0,-0.01]].forEach(e=>put(g,new THREE.SphereGeometry(0.008,5,4),M('#2a1a10'),q[0]+e[0],0.1,q[1]+e[1]))});return g}},palmyag:{ad:'Palm yağı',g:'Ham madde',mk:()=>{const g=new THREE.Group();put(g,Cy(0.05,0.055,0.12,12),M('#c98a3a',0.25),0,0.06,0);put(g,Cy(0.052,0.052,0.02,12),M('#e8a840',0.2),0,0.12,0);put(g,Cy(0.03,0.04,0.03,10),M('#8a5a30'),0,0.14,0);return g}},hsut:{ad:'Hindistan cevizi sütü',g:'Ham madde',mk:()=>{const g=new THREE.Group();const s=put(g,new THREE.SphereGeometry(0.065,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#6b4a2b',0.9),0,0.07,0);s.material.side=THREE.DoubleSide;put(g,Cy(0.058,0.058,0.006,14),M('#f4f0e6',0.3),0,0.065,0);return g}},hkabuk:{ad:'Hindistan cevizi kabuğu',g:'Ham madde',mk:()=>{const g=new THREE.Group();for(let i=0;i<2;i++){const s=put(g,new THREE.SphereGeometry(0.055,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#5a3b22',0.9),i*0.09-0.045,0.055,i*0.03);s.material.side=THREE.DoubleSide;s.rotation.z=i?0.3:-0.2}for(let i=0;i<6;i++){const f=put(g,Cy(0.003,0.003,0.12,3),M('#a07a4a'),0,0.01,0.06+i*0.006);f.rotation.z=Math.PI/2;f.rotation.y=i*0.3}return g}},palamut:{ad:'Meşe palamudu',g:'Ham madde',mk:()=>{const g=new THREE.Group();[[0,0],[0.07,0.03],[-0.06,0.035]].forEach(q=>{const n=put(g,new THREE.SphereGeometry(0.03,8,6),M('#a0703a',0.5),q[0],0.045,q[1]);n.scale.set(1,1.35,1);const c=put(g,new THREE.SphereGeometry(0.033,8,5,0,Math.PI*2,0,Math.PI/2),M('#6a5236',0.9),q[0],0.06,q[1]);c.rotation.x=Math.PI;put(g,Cy(0.004,0.004,0.025,4),M('#5a3b22'),q[0],0.1,q[1])});return g}},
yun:{ad:'Yün',g:'Ham madde',mk:()=>{const g=new THREE.Group();[[0,0.08,0,0.09],[0.09,0.07,0.03,0.07],[-0.08,0.07,-0.02,0.075],[0.01,0.15,0.01,0.07]].forEach(p=>put(g,new THREE.IcosahedronGeometry(p[3],1),M('#f4efe4',1),p[0],p[1],p[2]));return g}},
recine:{ad:'Reçine',g:'Ham madde',mk:()=>{const g=new THREE.Group();[[0,0.07,0,0.07],[0.1,0.045,0.03,0.045],[-0.08,0.04,0.04,0.04]].forEach(p=>{const d=put(g,new THREE.SphereGeometry(p[3],8,6),M('#d9952a',0.2),p[0],p[1],p[2]);d.scale.y=1.25});return g}},
papatya:{ad:'Sarı çiçek',g:'Ham madde',mk:()=>{const g=new THREE.Group();put(g,Cy(0.012,0.012,0.2,4),M('#4f7a3a'),0,0.1,0);const f=put(g,Cy(0.09,0.09,0.02,8),M('#f2c230'),0,0.21,0);f.rotation.x=0.5;put(g,new THREE.SphereGeometry(0.035,6,5),M('#8a4a1a'),0,0.225,0.015);const l=put(g,new THREE.SphereGeometry(0.05,6,4),M('#4f7a3a'),0.05,0.08,0);l.scale.set(1,0.3,0.5);return g}},
bogurtlen:{ad:'Böğürtlen',g:'Ham madde',mk:()=>{const g=new THREE.Group();[[0,0.05,0],[0.06,0.05,0.02],[-0.05,0.05,0.03],[0.02,0.1,0.02],[-0.02,0.05,-0.05]].forEach(p=>put(g,new THREE.DodecahedronGeometry(0.04),M('#5e3a6e',0.4),p[0],p[1],p[2]));const l=put(g,new THREE.SphereGeometry(0.06,6,4),M('#4f7a3a'),0.07,0.12,-0.02);l.scale.set(1,0.3,0.6);return g}},
keten:{ad:'Keten',g:'Ham madde',mk:()=>{const g=new THREE.Group();for(let i=0;i<4;i++){const st=put(g,Cy(0.008,0.008,0.24,4),M('#8a9a4a'),(i-1.5)*0.035,0.12,0);st.rotation.z=(i-1.5)*-0.12;put(g,new THREE.DodecahedronGeometry(0.03),M('#8fb4d9'),(i-1.5)*0.06,0.25,0)}put(g,B(0.12,0.025,0.03),M('#a0703c'),0,0.08,0.01);return g}},
sut:{ad:'Süt',g:'Ham madde',mk:()=>mkSut()},
tuy:{ad:'Tavuk tüyü',g:'Ham madde',mk:()=>mkTuy()},
atkili:{ad:'At kılı',g:'Ham madde',mk:()=>mkKil()},
boynuz:{ad:'Geyik boynuzu',g:'Ham madde',mk:()=>mkBoynuz()},
tas:{ad:'Taş',g:'Ham madde',mk:()=>mkTas()},
kil:{ad:'Kil',g:'Ham madde',mk:()=>mkCamur()},
kum:{ad:'Kum',g:'Ham madde',mk:()=>mkKum()},
sogut:{ad:'Söğüt dalı',g:'Ham madde',mk:()=>mkSogut()},
lavanta:{ad:'Lavanta',g:'Ham madde',mk:()=>mkLav()},
camur:{ad:'Yoğrulmuş kil',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();const b=put(g,Cy(0.12,0.13,0.09,10),M('#a8582f',0.7),0,0.045,0);put(g,Cy(0.08,0.12,0.05,10),M('#b8653a',0.7),0,0.11,0);return g}},
hasir:{ad:'Hasır şerit',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();for(let i=0;i<3;i++){const t=put(g,new THREE.TorusGeometry(0.1-i*0.02,0.018,4,20),M(i%2?'#b09a5a':'#8a7a3a'),0,0.02+i*0.025,0);t.rotation.x=Math.PI/2}return g}},
deri:{ad:'Deri',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();const r=put(g,Cy(0.055,0.055,0.3,10),M('#8a5530'),0,0.055,0);r.rotation.z=Math.PI/2;put(g,B(0.3,0.008,0.16),M('#8a5530'),0,0.004,0.1);return g}},
iplik:{ad:'İplik',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();put(g,Cy(0.045,0.045,0.14,10),M('#efe3c8'),0,0.09,0);put(g,Cy(0.07,0.07,0.02,10),M('#a0703c'),0,0.01,0);put(g,Cy(0.07,0.07,0.02,10),M('#a0703c'),0,0.17,0);return g}},
kumas:{ad:'Kumaş',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();['#e2d6bd','#cbb994','#e2d6bd'].forEach((c,i)=>{const b=put(g,B(0.3,0.03,0.2),M(c),0,0.015+i*0.03,0);b.rotation.y=(i-1)*0.12});return g}},
kereste:{ad:'Kereste',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();put(g,B(0.38,0.04,0.1),M('#c9955a'),0,0.02,-0.03);const b=put(g,B(0.38,0.04,0.1),M('#d4a066'),0,0.06,0.04);b.rotation.y=0.15;return g}},
taban:{ad:'Taban',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();g.add(flat(soleShape(0.6),0.02,'#2a221d'));return g}},
toka:{ad:'Toka',g:'İşlenmiş',mk:()=>buckle()},
boya_kahve:{ad:'Kahverengi boya',g:'İşlenmiş',mk:()=>pot(PAINTS[0].hex)},
boya_kirmizi:{ad:'Kırmızı boya',g:'İşlenmiş',mk:()=>pot(PAINTS[1].hex)},
boya_lacivert:{ad:'Lacivert boya',g:'İşlenmiş',mk:()=>pot(PAINTS[2].hex)},
boya_siyah:{ad:'Siyah boya',g:'İşlenmiş',mk:()=>pot(PAINTS[3].hex)},
boya_sari:{ad:'Sarı boya',g:'İşlenmiş',mk:()=>pot(PAINTS[4].hex)},
boya_mor:{ad:'Mor boya',g:'İşlenmiş',mk:()=>pot(PAINTS[5].hex)},
tohum_pamuk:{ad:'Pamuk tohumu',g:'Tohum',mk:seedMk('#f6f3ea')},
tohum_civit:{ad:'Çivit tohumu',g:'Tohum',mk:seedMk('#3d6680')},
tohum_kokboya:{ad:'Kök boya tohumu',g:'Tohum',mk:seedMk('#b23a2a')},
tohum_papatya:{ad:'Sarı çiçek tohumu',g:'Tohum',mk:seedMk('#f2c230')},
tohum_keten:{ad:'Keten tohumu',g:'Tohum',mk:seedMk('#8fb4d9')},
tutkal:{ad:'Tutkal',g:'Yardımcı',mk:()=>{const f=typeof fitM==='function'&&fitM('m_glue',{h:0.15});if(f){const g=new THREE.Group();f.rotation.z=0.25;g.add(f);return g}const g=new THREE.Group();put(g,Cy(0.055,0.055,0.1,10),M('#efe6c8'),0,0.05,0);put(g,Cy(0.058,0.058,0.03,10),M('#7a4a2a'),0,0.115,0);return g}},
cam:{ad:'Cam',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();put(g,new THREE.IcosahedronGeometry(0.09,1),new THREE.MeshStandardMaterial({color:'#8fc4c8',transparent:true,opacity:0.6,roughness:0.05}),0,0.08,0);return g}},
bakir:{ad:'Bakır külçe',g:'Ham madde',mk:()=>{const g=new THREE.Group();[0,1].forEach(i=>put(g,B(0.2,0.05,0.09),M('#c87a4a',0.3),0,0.025+i*0.05,i*0.02));return g}},
demir:{ad:'Demir külçe',g:'Ham madde',mk:()=>{const g=new THREE.Group();[0,1].forEach(i=>put(g,B(0.2,0.05,0.09),M('#6a6e74',0.35),0,0.025+i*0.05,i*0.02));return g}},
celik:{ad:'Çelik çubuk',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();[-0.04,0,0.04].forEach(x=>put(g,B(0.03,0.03,0.26),M('#9aa0a8',0.25),x,0.015,0));return g}},
koza:{ad:'İpek kozası',g:'Ham madde',mk:()=>{const g=new THREE.Group();[[0,0],[0.07,0.03],[-0.06,0.04]].forEach(q=>{const m=put(g,new THREE.SphereGeometry(0.04,8,6),M('#f6f0dc',1),q[0],0.04,q[1]);m.scale.set(1,0.8,1.6)});return g}},
ipek:{ad:'İpek iplik',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();put(g,Cy(0.06,0.06,0.1,14),M('#f4ead0',0.3),0,0.05,0);put(g,Cy(0.02,0.02,0.14,8),M('#8a5530'),0,0.07,0);return g}},
yag:{ad:'Domuz yağı',g:'Ham madde',mk:()=>{const g=new THREE.Group();put(g,Cy(0.08,0.09,0.13,14),M('#e8dcc0',0.4),0,0.065,0);put(g,Cy(0.085,0.085,0.02,14),M('#8a5a3a'),0,0.14,0);return g}},
bal:{ad:'Bal',g:'Ham madde',mk:()=>{const g=new THREE.Group();put(g,Cy(0.07,0.07,0.12,14),new THREE.MeshStandardMaterial({color:'#e8f0f2',transparent:true,opacity:0.35}),0,0.06,0);put(g,Cy(0.064,0.064,0.1,14),M('#e09a2a',0.25),0,0.05,0);put(g,Cy(0.074,0.074,0.02,14),M('#c0392b',0.8),0,0.125,0);return g}},
kece:{ad:'Keçe',g:'İşlenmiş',mk:()=>{const g=new THREE.Group();['#8a6a5a','#7a5a4a'].forEach((c,i)=>{const b=put(g,B(0.26,0.04,0.18),M(c,1),0,0.02+i*0.04,0);b.rotation.y=i*0.15});return g}},
balmumu:{ad:'Balmumu',g:'Yardımcı',mk:()=>{const g=new THREE.Group();put(g,B(0.18,0.06,0.12),M('#e8b84a',0.5),0,0.03,0);put(g,Cy(0.04,0.04,0.04,8),M('#f0c860',0.5),0.03,0.08,0);return g}}};

/* ---------- ürün modelleri ---------- */
function shoeModel(hex,style){const g=new THREE.Group(),um=M(hex,0.6),dk=M(shade(hex,-0.3),0.6);
g.add(flat(soleShape(1),0.028,'#2a221d',0.006));const mid=flat(soleShape(0.985),0.012,'#e9dfcc');mid.position.y=0.03;g.add(mid);
const up=mesh(ext(soleShape(0.9),0.08,0.04),um);up.rotation.x=-Math.PI/2;up.position.y=0.044;g.add(up);
const toe=put(g,new THREE.SphereGeometry(0.1,10,8),dk,0,0.1,-0.17);toe.scale.set(0.92,0.55,1.15);
put(g,B(0.17,0.12,0.11),um,0,0.2,0.21);const col=put(g,Cy(0.065,0.065,0.02,14),M('#1d1612'),0,0.205,0.12);col.scale.set(1,1,1.5);
const tg=put(g,B(0.09,0.02,0.15),um,0,0.215,0.0);tg.rotation.x=-0.45;
if(style==='Tokalı'){put(g,B(0.21,0.026,0.05),dk,0,0.185,-0.03);const b=buckle();b.scale.setScalar(0.45);b.rotation.z=Math.PI/2;b.position.set(0.105,0.17,-0.03);g.add(b)}
else for(let i=0;i<4;i++)put(g,B(0.12-i*0.012,0.012,0.014),M('#f4ecd8'),0,0.2-i*0.012,0.04-i*0.045);
soleShape(0.93).getSpacedPoints(26).slice(0,26).forEach(p=>put(g,B(0.012,0.006,0.012),M('#f4ecd8'),p.x*1.02,0.062,-p.y*1.02));
return {g,um}}
function cuzdanModel(hex){const g=new THREE.Group(),um=M(hex,0.6);g.add(flat(rrect(0.24,0.16,0.025),0.03,um,0.008));
put(g,B(0.24,0.006,0.01),M(shade(hex,-0.35)),0,0.045,0);
rrect(0.205,0.125,0.02).getSpacedPoints(28).slice(0,28).forEach(p=>put(g,B(0.008,0.004,0.008),M('#f4ecd8'),p.x,0.044,-p.y));
const t=put(g,B(0.06,0.01,0.05),M(shade(hex,-0.2)),0.12,0.04,0);g.rotation.y=0.3;return {g,um}}
function kemerModel(hex){const g=new THREE.Group(),um=M(hex,0.6);[0.13,0.105,0.08].forEach((r,i)=>{const t=put(g,new THREE.TorusGeometry(r,0.02,4,40),um,0,0.012+i*0.024,0);t.rotation.x=Math.PI/2;t.scale.z=0.6});
const b=buckle();b.position.set(0.14,0.02,0);b.rotation.y=Math.PI/2;g.add(b);put(g,B(0.12,0.012,0.04),um,0.2,0.012,0);return {g,um}}
function cantaModel(hex,style){const g=new THREE.Group(),um=M(hex,0.6),dk=M(shade(hex,-0.3),0.6);
const body=mesh(ext(rrect(0.36,0.26,0.05),0.12,0.02),um);body.position.set(0,0.15,-0.06);g.add(body);
put(g,B(0.37,0.12,0.02),dk,0,0.22,0.085);const b=buckle();b.scale.setScalar(0.5);b.rotation.x=Math.PI/2;b.position.set(0,0.17,0.1);g.add(b);
if(style==='Uzun askı'){const h=mesh(new THREE.TorusGeometry(0.165,0.009,5,28,Math.PI),dk);h.scale.y=1.9;h.position.set(0,0.27,0);g.add(h);[-1,1].forEach(k=>{put(g,B(0.03,0.05,0.13),dk,k*0.168,0.25,0)})}else{[-1,1].forEach(k=>{const h=mesh(new THREE.TorusGeometry(0.075,0.014,6,20,Math.PI),dk);h.position.set(0,0.275,k*0.035);g.add(h);[-1,1].forEach(j=>put(g,B(0.03,0.02,0.015),dk,j*0.075,0.28,k*0.035))})}
for(let i=0;i<10;i++)put(g,B(0.012,0.006,0.006),M('#f4ecd8'),-0.16+i*0.035,0.035,0.085);return {g,um}}
function atkiModel(hex){const g=new THREE.Group(),um=M(hex,0.9),lt=M(shade(hex,0.25),0.9);
for(let i=0;i<3;i++){const b=put(g,B(0.36,0.03,0.13),i%2?lt:um,0,0.015+i*0.03,0);b.rotation.y=(i-1)*0.18}
for(let i=0;i<6;i++){put(g,B(0.01,0.008,0.04),um,-0.2,0.08,-0.05+i*0.02);put(g,B(0.01,0.008,0.04),um,0.2,0.08,-0.05+i*0.02)}return {g,um}}
function kasikModel(hex,style,k){const g=new THREE.Group(),um=M(hex||'#c9955a',k&&k.cila?0.3:0.85);
const bw=mesh(new THREE.SphereGeometry(0.1,12,8,0,Math.PI*2,Math.PI/2,Math.PI/2),um);bw.material.side=THREE.DoubleSide;bw.scale.set(0.75,0.35,1);bw.position.set(0,0.04,-0.12);g.add(bw);
const hd=put(g,B(0.035,0.02,0.32),um,0,0.05,0.13);hd.rotation.x=-0.12;return {g,um}}
function tabureModel(hex,style,k){const g=new THREE.Group(),um=M(hex||'#c9955a',k&&k.cila?0.3:0.85);
put(g,Cy(0.2,0.2,0.05,14),um,0,0.4,0);for(let i=0;i<3;i++){const a=i/3*Math.PI*2,l=put(g,Cy(0.02,0.025,0.4,6),um,Math.cos(a)*0.14,0.19,Math.sin(a)*0.14);l.rotation.z=-Math.cos(a)*0.12;l.rotation.x=Math.sin(a)*0.12}
const rg=put(g,new THREE.TorusGeometry(0.15,0.01,4,20),um,0,0.15,0);rg.rotation.x=Math.PI/2;return {g,um}}

const PRODS=[
{id:'cuzdan',ad:'Cüzdan',tier:1,base:70,need:{deri:1,iplik:1,boya:1},sheet:'#9c6b4e',shape:()=>rrect(0.36,0.5,0.05),build:cuzdanModel,
 steps:[{t:'trace'},{t:'rhythm',k:'dik',n:10},{t:'hold',ad:'Katlama'},{t:'design'}]},
{id:'kemer',ad:'Kemer',tier:1,base:65,need:{deri:1,toka:1,boya:1},sheet:'#9c6b4e',shape:()=>rrect(0.1,0.8,0.04),build:kemerModel,
 steps:[{t:'trace'},{t:'rhythm',k:'delik',line:true,n:5},{t:'drag',what:'toka'},{t:'design'}]},
{id:'ayakkabi',ad:'Ayakkabı',tier:1,base:125,need:{deri:1,taban:1,iplik:1,tutkal:1,boya:1},sheet:'#9c6b4e',shape:()=>soleShape(1.12),styles:['Bağcıklı','Tokalı'],build:(h,st,k)=>SHOEB(h,st,k),
 steps:[{t:'trace'},{t:'rhythm',k:'dik',n:10},{t:'rhythm',k:'yapistir',n:6,sc:0.7},{t:'drag',what:'taban'},{t:'hold'},{t:'design'}]},
{id:'canta',ad:'Çanta',tier:2,base:170,need:{deri:2,iplik:1,toka:1,boya:1},sheet:'#9c6b4e',shape:()=>rrect(0.46,0.62,0.06),styles:['Kısa sap','Uzun askı'],build:(h,st,k)=>st==='Uzun askı'?cantaModel(h,st,k):CANB(h,st,k),
 steps:[{t:'trace'},{t:'rhythm',k:'dik',n:12},{t:'drag',what:'toka'},{t:'hold'},{t:'design'}]},
{id:'atki',ad:'Atkı',tier:2,base:85,need:{kumas:1,boya:1},sheet:'#e2d6bd',shape:()=>rrect(0.26,0.8,0.02),build:atkiModel,
 steps:[{t:'trace'},{t:'rhythm',k:'dik',n:10},{t:'design'}]},
{id:'kasik',hard:true,ad:'Ahşap kaşık',tier:3,base:60,need:{kereste:1,balmumu:1},sheet:'#c9955a',wood:true,shape:spoonShape,build:(h,st,k)=>KASB(h,st,k),
 steps:[{t:'trace',ad:'Oyma'},{t:'rub',k:'zimpara'},{t:'rub',k:'cila'},{t:'design'}]},
{id:'tabure',hard:true,ad:'Tabure',tier:3,base:130,need:{kereste:2,tutkal:1,balmumu:1},sheet:'#c9955a',wood:true,shape:()=>circleShape(0.27),build:(h,st,k)=>TABB(h,st,k),
 steps:[{t:'trace'},{t:'rhythm',k:'yapistir',n:3,sc:0.5},{t:'screw',ad:'Ayakları vidala',pts:[[-0.09,-0.09],[0.09,-0.09],[-0.09,0.09],[0.09,0.09]]},{t:'rub',k:'zimpara'},{t:'rub',k:'cila'},{t:'design'}]}];
const GLC={},GLW={};
function glbProd(n,size,fb,re,rx){return (hex,style,k)=>{const src=GLC[n];if(!src)return fb(hex,style,k);const g=new THREE.Group(),um=M(hex,0.6),m=src.scene.clone();if(rx){if(Array.isArray(rx))m.rotation.set(rx[0],rx[1],rx[2]);else m.rotation.x=rx}
m.traverse(o=>{if(o.isMesh){const a=(Array.isArray(o.material)?o.material:[o.material]).map(mt=>(re?re.test(mt.name):/brown/i.test(mt.name)&&!/dark/i.test(mt.name))?um:mt);o.material=a.length>1?a:a[0]}});
m.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(V(0,0,0));m.scale.multiplyScalar(size/Math.max(sz.x,sz.z));m.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(m);
m.position.set(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2);g.add(m);return {g,um}}}
var KASB=glbProd('spoon',0.34,kasikModel,/./,-Math.PI/2),TABB=glbProd('stool',0.3,tabureModel,/./),CANB=glbProd('briefcase',0.44,cantaModel,/lambert3SG/);['spoon','stool','briefcase','basket','soap','button'].forEach(n=>glb(n,()=>{}));
['sneaker','cap','boxing','basketball','sunglasses','glove','bow'].forEach(n=>glb(n,()=>{}));
var SHOEB=glbProd('pair_of_shoes',0.48,shoeModel,/lambert4SG/);glb('pair_of_shoes',()=>{});
PRODS.push({id:'sirt',ad:'Sırt çantası',tier:2,base:190,need:{deri:2,iplik:1,toka:1,boya:1},sheet:'#9c6b4e',shape:()=>rrect(0.5,0.6,0.07),build:glbProd('backpack',0.42,cantaModel),
 steps:[{t:'trace'},{t:'rub',k:'incelt'},{t:'rhythm',k:'dik',n:12},{t:'drag',what:'toka'},{t:'hold'},{t:'rub',k:'parlat'},{t:'design'}]});
const STEPTXT={kakma:['Kakma','Sedefleri yuvalara yerleştir'],akort:['Akort','Burguyu çevirip teli notaya getir'],cekis:['Kalite kontrol','Çek, kaçağı bul ve sık'],tetik:['Kalite kontrol','Tetiği çek, kırılma noktasında bırak'],kafes:['Kalite kontrol','Kuşu kaçırma: açılan telleri düzelt'],nisan:['Kalite kontrol','Yıldızı nişan işaretine hizala'],flip:['Çevirme','Butona basıp parçayı ters çevir'],trace:['Kesim','Kesik çizgiyi parmağınla takip et'],dik:['Dikiş','Halka noktaya oturduğunda dokun'],yapistir:['Yapıştırma','Halka noktaya oturduğunda dokun'],
delik:['Delik açma','Halka noktaya oturduğunda dokun'],taban:['Taban','Tabanı kesik çizgili alana sürükle'],toka:['Toka','Tokayı işaretli yere sürükle'],kristal:['Kristal','Kristali parmağınla tutup yuvaya sürükle'],kabza:['Kabza','Sapı tutup gövdenin üstüne sürükle'],
hold:['Pres','Basılı tut, yeşil bölgede bırak'],zimpara:['Zımpara','Yüzeyi parmağınla ovala'],cila:['Cila','Balmumunu parmağınla sür'],design:['Tasarım','Rengi ve stili seç']};
Object.assign(STEPTXT,{incelt:['Kenar inceltme','Kenarları parmağınla ovala'],parlat:['Parlatma','Yüzeyi parmağınla parlat']});
{const T={t:'trace'},IN={t:'rub',k:'incelt'},PA={t:'rub',k:'parlat'},D={t:'design'},dik=n=>({t:'rhythm',k:'dik',n});
const S2={cuzdan:[T,IN,dik(10),{t:'hold',ad:'Katlama'},PA,D],kemer:[T,IN,{t:'rhythm',k:'delik',line:true,n:5},{t:'drag',what:'toka'},PA,D],
ayakkabi:[T,IN,dik(10),{t:'rhythm',k:'yapistir',n:6,sc:0.7},{t:'drag',what:'taban'},{t:'hold'},PA,D],canta:[T,IN,dik(12),{t:'drag',what:'toka'},{t:'hold'},PA,D],
atki:[T,dik(10),{t:'hold',ad:'Ütü'},D],tabure:[T,{t:'rhythm',k:'yapistir',n:3,sc:0.5},{t:'hold',ad:'Sıkıştırma'},{t:'rub',k:'zimpara'},{t:'rub',k:'cila'},D]};
const AF={canta:['ayakkabi',2],tabure:['kasik',1],sirt:['canta',1]};PRODS.forEach(p=>{if(S2[p.id])p.steps=S2[p.id];p.after=AF[p.id]})}
Object.assign(STEPTXT,{bowheat:['Isıt ve yağla','Önce ısıt, sonra fırçayla yağla'],bowbend:['Germe','Yarım daireler çizerek ger'],bowsand:['Zımpara','Yay boyunca ileri geri sür'],bowstr:['Kiriş','İki uca dokunup bağla'],strips:['Kesme','Kesik çizgiler boyunca kes'],weave:['Örme','Sepetin etrafında daire çizerek ör'],spin:['Çark','Çömleğin etrafında daire çiz, hızı yeşilde tut'],stir:['Karıştırma','Kasenin içinde daire çiz'],pour:['Dökme','Basılı tut, çizgiye gelince bırak'],stuff:['Doldurma','Saniyede bir dokun'],blow:['Üfleme','Saniyede bir üfle'],grind:['Zımpara','Boncuğu dönen zımparaya bastır'],split:['Bölme','Çizgiler boyunca kes'],zig:['Zigzag kesim','Demir makasıyla çizgiyi izle'],weld:['Kaynak','Kaynak ucunu birleşimde gezdir'],gems:['Taş yerleştirme','Taşları yuvalara bırak'],roll:['Kıvırma','Daire çizerek kıvır'],screw:['Vidalama','Vidaları yerleştir, sonra sık'],dip:['Su verme','Basılı tutup suya daldır'],bend:['Bükme','Çubuğun etrafında daire çiz'],layer:['Katman','Cam katmanını ortaya sürükle'],torch:['Pürmüz','Alevi ürünün üzerinde gezdir'],woodbend:['Buharla bükme','Önce ısıt, sonra daire çizerek bük'],forge:['Körük','Körüğe ritimle bas, ateşi harla'],coil:['Kulp','Kili ileri geri yuvarlayıp uzat, sonra kupaya sürükle'],mount:['Montaj','Çemberi sürükleyip fıçının üstüne bırak'],tuft:['Kıl ekleme','Kıl demetini deliğe sürükle'],path:['Lehim','Havyanın ucunu çizgide gezdir'],hammer:['Çekiç','İşaretli noktaya dokunarak vur'],fold:['Katlama','Üst yarıyı tutup aşağı katla'],lace:['Bağcık','Bağcığı sıradaki deliğe sürükle'],shuttle:['Dokuma','Mekiği bir uçtan diğerine kaydır'],chisel:['Oyma','Kalemle çukura vur'],plane:['Rende','Rendeyi baştan sona it'],drill:['Matkap','Basılı tut, yeşilde bırak']});
Object.assign(STEPTXT,{nozzle:['Bağlantı','Kompresör ucunu topun sibobuna sürükle'],pump:['Şişirme','Saniyede bir bas: bas, çek!']});
Object.assign(STEPTXT,{oy:['Oyma','Çukuru parmağınla oy'],asm:['Montaj','Parçayı işaretli yere sürükle']});
{const T=(ad,o)=>Object.assign({t:'trace',ad},o||{}),Rb=(k,ad)=>({t:'rub',k,ad}),D={t:'design'},Y=(k,ad,o)=>Object.assign({t:'rhythm',k,ad},o||{}),A=(part,ad,slots,pose)=>({t:'asm',part,ad,slots,pose}),Hd=ad=>({t:'hold',ad}),rr=(w,h)=>()=>rrect(w,h,Math.min(w,h)*0.25);
const H4=[[0.17,0],[-0.17,0],[0,0.17],[0,-0.17]],LACE=[[-0.05,-0.15],[0.05,-0.15],[-0.05,-0.09],[0.05,-0.09],[-0.05,-0.03],[0.05,-0.03]],FR=[-0.09,-0.03,0.03,0.09];
const ST3={
tabure:[T('Oturak kesimi'),{t:'strips',saw:true,part:'bacak',ad:'Bacakları testereyle kes',n:4,W:0.3,L:0.4},Rb('zimpara','Oturağı zımparala'),{t:'drill',ad:'Bacak deliklerini del',pts:H4},Y('yapistir','Deliklere tutkal',{pts:H4}),A('bacak','Bacakları tak',H4,'leg'),{t:'screw',ad:'Bacakları vidala',pts:[[0.23,0],[-0.23,0],[0,0.23],[0,-0.23]],turns:1.5},Rb('cila','Cila'),D],
kasik:[T('Kaşık kesimi'),{t:'chisel',ad:'Çukuru oy'},Rb('zimpara','Zımpara'),Rb('cila','Cila'),D],
cuzdan:[T('Dış deri kesimi'),T('İç cep kesimi',{part:'cep',n:1,shape:rr(0.3,0.18),at:[-0.45,0]}),Rb('incelt','Kenar inceltme'),A('cep','Cebi yerleştir',[[0,0.1]],'flat'),Y('dik','Dikiş',{n:12}),{t:'fold',ad:'Katla'},Rb('parlat','Parlatma'),D],
kemer:[T('Kayış kesimi'),T('Toka bandı kesimi',{part:'band',n:1,shape:rr(0.07,0.14),at:[-0.4,0]}),Rb('incelt','Kenar inceltme'),{t:'hammer',ad:'Zımbayla delik aç',kind:'hole',hits:2,pts:[0,1,2,3,4].map(i=>[0,-0.32+i*0.05])},A('band','Bandı yerleştir',[[0,0.22]],'flat'),{t:'drag',what:'toka'},Y('dik','Band dikişi',{pts:[[-0.03,0.17],[0.03,0.19],[-0.03,0.25],[0.03,0.27]]}),Rb('parlat','Parlatma'),D],
ayakkabi:[T('Yüz kesimi'),T('Dil kesimi',{part:'dil',n:1,shape:rr(0.1,0.2),at:[-0.45,0]}),Rb('incelt','Kenar inceltme'),A('dil','Dili yerleştir',[[0,-0.05]],'flat'),Y('dik','Yüz dikişi',{n:10}),{t:'drag',what:'taban',ad:'Üst deriyi alt tabana oturt'},Y('yapistir','Deri ile taban arasına tutkal sür',{n:8,sc:1.06}),{t:'hammer',kind:'nail',hits:1,ad:'Üst deriyi tabana çivile',pts:soleShape(1.12).getSpacedPoints(8).slice(0,8).map(p=>[p.x*0.88,-p.y*0.88])},Hd('Preste sıkıştır'),Rb('parlat','Parlatma'),{t:'lace',ad:'Bağcık geçirme',pts:LACE},D],
canta:[T('Gövde kesimi'),T('Sap kesimi',{part:'sap',n:2,shape:rr(0.06,0.4),at:[-0.5,0]}),Rb('incelt','Kenar inceltme'),Y('dik','Kenar dikişi',{n:12}),A('sap','Sapları yerleştir',[[-0.12,-0.05],[0.12,-0.05]],'flat'),Y('dik','Sap dikişi',{pts:[[-0.12,-0.23],[-0.12,0.13],[0.12,0.13],[0.12,-0.23]]}),{t:'drag',what:'toka'},{t:'hammer',ad:'Perçin çak',kind:'rivet',hits:2,pts:[[-0.12,-0.22],[-0.12,0.12],[0.12,0.12],[0.12,-0.22]]},Rb('parlat','Parlatma'),D],
sirt:[T('Gövde kesimi'),T('Askı kesimi',{part:'aski',n:2,shape:rr(0.07,0.45),at:[-0.5,0]}),T('Kapak kesimi',{part:'kapak',n:1,shape:rr(0.38,0.18),at:[-0.47,0]}),Rb('incelt','Kenar inceltme'),Y('dik','Kenar dikişi',{n:12}),A('aski','Askıları tak',[[-0.11,0.02],[0.11,0.02]],'flat'),A('kapak','Kapağı tak',[[0,-0.2]],'flat'),{t:'drag',what:'toka'},{t:'hammer',ad:'Perçin çak',kind:'rivet',hits:2,pts:[[-0.11,-0.19],[-0.11,0.23],[0.11,0.23],[0.11,-0.19]]},Rb('parlat','Parlatma'),D],
atki:[{t:'shuttle',ad:'Tezgâhta doku',n:10},Y('dik','Kenar dikişi',{n:10}),Y('delik','Saçak açma',{pts:FR.map(x=>[x,-0.38]).concat(FR.map(x=>[x,0.38]))}),Hd('Ütü'),D]};
PRODS.forEach(p=>{if(ST3[p.id])p.steps=ST3[p.id]})}
{const lathe=(pts,um)=>{const m=mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),18),um);m.material.side=THREE.DoubleSide;return m},mt=(h,d,k)=>M(h||d,k&&k.cila?0.32:0.9);
function comlekModel(hex,s,k){const g=new THREE.Group(),um=mt(hex,'#b8653a',k);g.add(lathe([[0,0],[0.1,0],[0.15,0.06],[0.165,0.14],[0.13,0.22],[0.09,0.25],[0.115,0.285],[0.105,0.295]],um));[0.1,0.16].forEach(y=>{const t=put(g,new THREE.TorusGeometry(0.163,0.006,4,28),M(shade(hex||'#b8653a',-0.3)),0,y,0);t.rotation.x=Math.PI/2});return {g,um}}
function vazoModel(hex,s,k){const g=new THREE.Group(),um=mt(hex,'#b8653a',k);g.add(lathe([[0,0],[0.08,0],[0.125,0.08],[0.125,0.18],[0.075,0.29],[0.045,0.38],[0.05,0.44],[0.075,0.47],[0.07,0.48]],um));const t=put(g,new THREE.TorusGeometry(0.11,0.007,4,28),M(shade(hex||'#b8653a',-0.3)),0,0.21,0);t.rotation.x=Math.PI/2;return {g,um}}
function sepetModel(hex){const g=new THREE.Group(),h=hex||'#a08a4a',um=M(h,0.95),dk=M(shade(h,-0.25),0.95);const b=put(g,new THREE.CylinderGeometry(0.19,0.14,0.17,18,1,true),um,0,0.085,0);b.material.side=THREE.DoubleSide;put(g,Cy(0.14,0.14,0.01,18),dk,0,0.005,0);
 for(let i=0;i<4;i++){const r=0.145+i*0.0135,t=put(g,new THREE.TorusGeometry(r,0.008,4,30),i%2?um:dk,0,0.025+i*0.042,0);t.rotation.x=Math.PI/2}const hd=put(g,new THREE.TorusGeometry(0.17,0.012,5,24,Math.PI),dk,0,0.17,0);return {g,um}}
function mumModel(hex){const g=new THREE.Group(),um=M(hex||'#efe0b0',0.55),fl=new THREE.MeshBasicMaterial({color:'#ffc35a'});[[0,0.24,0],[0.09,0.17,0.04],[-0.08,0.13,0.05]].forEach(q=>{put(g,Cy(0.035,0.037,q[1],12),um,q[0],q[1]/2,q[2]);put(g,Cy(0.004,0.004,0.025,4),M('#222'),q[0],q[1]+0.012,q[2]);const f=put(g,new THREE.SphereGeometry(0.012,6,5),fl,q[0],q[1]+0.035,q[2]);f.scale.y=1.8;f.castShadow=false});return {g,um}}
function sabunModel(hex){const g=new THREE.Group(),um=M(hex||'#d9c8e8',0.45);[[0,0.025,0,0.2],[0.03,0.075,-0.01,-0.15]].forEach(q=>{const b=put(g,B(0.17,0.05,0.11),um,q[0],q[1],q[2]);b.rotation.y=q[3]});const l=mkLav();l.rotation.z=Math.PI/2;l.scale.setScalar(0.5);l.position.set(0.0,0.105,0);g.add(l);return {g,um}}
function tahtaModel(hex,s,k){const g=new THREE.Group(),um=mt(hex,'#c9955a',k);const t=flat(rrect(0.2,0.34,0.05),0.025,um,0.006);g.add(t);put(g,Cy(0.015,0.015,0.03,10),M('#2a1c10'),0,0.015,-0.14);return {g,um}}
function fircaModel(hex,s,k){const g=new THREE.Group(),um=mt(hex,'#c9955a',k);put(g,B(0.06,0.03,0.24),um,0,0.03,0.07);put(g,B(0.075,0.04,0.1),um,0,0.035,-0.1);const bm=M('#3b2a1e',0.95),bm2=M('#5a4030',0.95);[[-0.018,-0.13],[0.018,-0.13],[-0.018,-0.075],[0.018,-0.075]].forEach(q=>{for(let i=0;i<14;i++){const a=i*2.4,r=(i%5)*0.0035,L=0.07+(i*7%5)*0.006,h=put(g,B(0.004,L,0.004),i%3?bm:bm2,q[0]+Math.cos(a)*r,0.055+L/2,q[1]+Math.sin(a)*r);h.rotation.set(Math.sin(a)*0.18,0,Math.cos(a)*0.18)}});return {g,um}}
function dugmeModel(hex){const g=new THREE.Group(),um=M(hex||'#dccbaa',0.4);[[-0.055,-0.055],[0.055,-0.055],[-0.055,0.055],[0.055,0.055]].forEach(q=>{put(g,Cy(0.045,0.045,0.016,16),um,q[0],0.008,q[1]);[-0.012,0.012].forEach(d=>put(g,Cy(0.006,0.006,0.018,6),M('#2a1c10'),q[0]+d,0.009,q[1]))});return {g,um}}
function yastikModel(hex){const g=new THREE.Group(),um=M(hex||'#e2d6bd',0.95);const p=put(g,new THREE.SphereGeometry(0.2,16,10),um,0,0.07,0);p.scale.set(1,0.35,1);const t=put(g,new THREE.TorusGeometry(0.195,0.008,4,30),M(shade(hex||'#e2d6bd',-0.2)),0,0.07,0);t.rotation.x=Math.PI/2;return {g,um}}
const T=(ad,o)=>Object.assign({t:'trace',ad},o||{}),Rb=(k,ad)=>({t:'rub',k,ad}),D={t:'design'},Y=(k,ad,o)=>Object.assign({t:'rhythm',k,ad},o||{}),A=(part,ad,slots)=>({t:'asm',part,ad,slots,pose:'flat'}),Hd=ad=>({t:'hold',ad}),rr=(w,h)=>()=>rrect(w,h,Math.min(w,h)*0.25),ci=r=>()=>circleShape(r);
const NP=[
{id:'sepet',ad:'Söğüt sepet',tier:1,base:75,need:{hasir:2},sheet:'#a08a4a',wood:true,shape:ci(0.27),build:sepetModel,
 steps:[T('Taban kesimi'),{t:'strips',ad:'Hasırı şeritlere kes',n:6},{t:'asm',part:'serit',ad:'Çubukları tabana diz',slots:[0,1,2,3,4,5].map(i=>[0,0,i*Math.PI/6]),pose:'flat',stack:0.004},{t:'weave',ad:'Dalları ör',n:3},Y('dik','Ağzı bağla',{n:10}),D]},
{id:'sabun',cut:'kn',ad:'Lavanta sabunu',tier:1,base:55,need:{sut:1,lavanta:2},sheet:'#d9c8e8',wood:true,shape:rr(0.32,0.22),build:sabunModel,
 steps:[T('Kalıp kesimi'),{t:'stir',ad:'Süt ve lavantayı karıştır'},{t:'pour',ad:'Kalıba dök'},Y('delik','Damga bas',{pts:[[0,0]]}),Rb('parlat','Kenarları düzelt'),D]},
{id:'comlek',cut:'kn',ad:'Çömlek',tier:1,base:85,need:{camur:1},sheet:'#b8653a',wood:true,shape:ci(0.25),build:comlekModel,
 steps:[T('Kil tabanı kes'),{t:'spin',ad:'Çarkta şekillendir'},Y('delik','Desen kazı',{n:8}),{t:'rub',k:'torch',ad:'Pürmüzle fırınla'},Rb('cila','Sır sür'),D]},
{id:'vazo',cut:'kn',ad:'Vazo',tier:2,base:150,need:{camur:2,kum:1},sheet:'#b8653a',wood:true,shape:ci(0.2),build:vazoModel,after:['comlek',2],
 steps:[T('Gövde tabanı'),{t:'spin',ad:'Çarkta gövdeyi çek'},Y('delik','Desen kazı',{n:6}),{t:'rub',k:'torch',ad:'Pürmüzle fırınla'},Rb('cila','Sır sür'),D]},
{id:'mum',cut:'kn',ad:'Bal mumu',tier:2,base:60,need:{balmumu:2,iplik:1},sheet:'#efe0b0',wood:true,shape:ci(0.16),build:mumModel,
 steps:[T('Kalıp tabanı'),T('Fitil kes',{part:'fitil',n:3,shape:rr(0.03,0.26),at:[-0.45,0]}),A('fitil','Fitilleri yerleştir',[[0,0],[-0.08,0],[0.08,0]]),{t:'pour',ad:'Mumu dök'},Rb('parlat','Yüzeyi düzelt'),D]},
{id:'dugme',hard:true,ad:'Boynuz düğme',tier:2,base:75,need:{boynuz:1},sheet:'#dccbaa',wood:true,shape:ci(0.11),build:dugmeModel,
 steps:[T('İlk düğme'),T('Diğer düğmeler',{part:'dg',n:3,shape:ci(0.1),at:[-0.45,0]}),{t:'drill',ad:'İplik deliklerini del',pts:[[-0.03,0],[0.03,0]]},Rb('zimpara','Zımpara'),Rb('parlat','Parlatma'),D]},
{id:'yastik',ad:'Kuş tüyü yastık',tier:2,base:95,need:{kumas:1,tuy:3,iplik:1},sheet:'#e2d6bd',wood:true,shape:rr(0.42,0.42),build:yastikModel,after:['atki',1],
 steps:[T('Ön yüz kesimi'),T('Arka yüz kesimi',{part:'arka',n:1,shape:rr(0.3,0.3),at:[-0.5,0]}),A('arka','Yüzleri üst üste koy',[[0,0]]),Y('dik','Kenar dikişi',{n:10}),{t:'stuff',ad:'Tüyle doldur',n:8},Y('dik','Ağzını kapat',{pts:[[-0.1,-0.19],[0,-0.19],[0.1,-0.19]]}),D]},
{id:'tahta',hard:true,ad:'Kesme tahtası',tier:3,base:50,need:{kereste:1},sheet:'#c9955a',wood:true,shape:rr(0.3,0.52),build:tahtaModel,
 steps:[T('Tahta kesimi'),{t:'drill',ad:'Asma deliğini del',pts:[[0,0.21]]},{t:'plane',ad:'Rendele',n:6},Rb('cila','Yağla'),D]},
{id:'firca',hard:true,ad:'At kılı fırça',tier:3,base:75,need:{atkili:1,kereste:1,tutkal:1},sheet:'#c9955a',wood:true,shape:rr(0.1,0.45),build:fircaModel,
 steps:[T('Sap kesimi'),{t:'drill',ad:'Kıl deliklerini del',pts:[[-0.022,-0.17],[0.022,-0.17],[-0.022,-0.12],[0.022,-0.12]]},Y('yapistir','Deliklere tutkal',{pts:[[-0.022,-0.17],[0.022,-0.17],[-0.022,-0.12],[0.022,-0.12]]}),{t:'tuft',ad:'Kılları deliklere dök',pts:[[-0.022,-0.17],[0.022,-0.17],[-0.022,-0.12],[0.022,-0.12]]},Rb('zimpara','Sapı zımparala'),D]}];
NP.forEach(p=>PRODS.push(p));NP.find(p=>p.id==='sepet').build=glbProd('basket',0.34,sepetModel,/./);NP.find(p=>p.id==='sabun').build=glbProd('soap',0.26,sabunModel,/^Mat$/);{const bt=glbProd('button',0.09,dugmeModel,/Material/);NP.find(p=>p.id==='dugme').build=(h,st,k)=>{const r=bt(h,st,k);if(!GLC.button)return r;const g=new THREE.Group();[[-0.055,-0.055],[0.055,-0.055],[-0.055,0.055],[0.055,0.055]].forEach(q=>{const c=r.g.clone();c.position.set(q[0],0,q[1]);c.rotation.y=q[0]*9;g.add(c)});return {g,um:r.um}}}Object.assign(STEPTXT,{sekil:['Şekillendirme','Kili parmağınla şekillendir'],karistir:['Karıştırma','Karışımı parmağınla karıştır']})}

var BBALL;{const T=(ad,o)=>Object.assign({t:'trace',ad},o||{}),Rb=(k,ad)=>({t:'rub',k,ad}),D={t:'design'},Y=(k,ad,o)=>Object.assign({t:'rhythm',k,ad},o||{}),A=(part,ad,slots)=>({t:'asm',part,ad,slots,pose:'flat'}),Hd=(ad,tool)=>({t:'hold',ad,tool}),rr=(w,h)=>()=>rrect(w,h,Math.min(w,h)*0.25),ci=r=>()=>circleShape(r);
 const ballFb=(hex)=>{const g=new THREE.Group(),um=M(hex||'#c8642a',0.7);put(g,new THREE.SphereGeometry(0.15,20,14),um,0,0.15,0);[0,Math.PI/2].forEach(a=>{const t=put(g,new THREE.TorusGeometry(0.151,0.004,4,32),M('#222'),0,0.15,0);t.rotation.y=a});const t2=put(g,new THREE.TorusGeometry(0.151,0.004,4,32),M('#222'),0,0.15,0);t2.rotation.x=Math.PI/2;return {g,um}};
 const glassFb=(hex)=>{const g=new THREE.Group(),um=M(hex||'#3a2a20',0.4);[-0.085,0.085].forEach(x=>{const r=put(g,new THREE.TorusGeometry(0.06,0.012,6,20),um,x,0.07,0);put(g,Cy(0.055,0.055,0.004,16),M('#333',0.2),x,0.07,0).rotation.x=Math.PI/2});put(g,B(0.05,0.012,0.012),um,0,0.08,0);[-1,1].forEach(k=>put(g,B(0.012,0.012,0.22),um,k*0.15,0.08,-0.11));return {g,um}};
 const capFb=(hex)=>{const g=new THREE.Group(),um=M(hex||'#3f6fa8',0.9);const d=put(g,new THREE.SphereGeometry(0.13,16,10,0,Math.PI*2,0,Math.PI/2),um,0,0,0);d.scale.y=0.8;put(g,Cy(0.1,0.1,0.01,16,1,false,0,Math.PI),um,0,0.005,0.12).scale.z=0.9;return {g,um}};
 const bowFb=(hex)=>{const g=new THREE.Group(),um=M(hex||'#8a5a34',0.6);const a=put(g,new THREE.TorusGeometry(0.3,0.018,6,24,Math.PI*0.9),um,0,0.02,0);a.rotation.x=-Math.PI/2;a.rotation.z=Math.PI*0.55;put(g,B(0.008,0.008,0.56),M('#efe3c8'),-0.07,0.02,0);return {g,um}};
 const gloveFb=(hex)=>{const g=new THREE.Group(),um=M(hex||'#a3302a',0.5);[-0.1,0.1].forEach(x=>{const b=put(g,new THREE.SphereGeometry(0.08,12,10),um,x,0.08,0.02);b.scale.set(1,0.9,1.3);put(g,Cy(0.055,0.06,0.07,12),M('#222'),x,0.06,-0.09).rotation.x=Math.PI/2});return {g,um}};
 const tintB=(n,size,fb,rx)=>{const base=glbProd(n,size,fb,null,rx);return (hex,st,k)=>{const src=GLC[n];if(!src)return fb(hex,st,k);const r=base('#ffffff',st,k);let um=null;r.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();if(!um)um=o.material;else o.material=um;um.color.set(hex)}});return {g:r.g,um:um||r.um}}};
BBALL=tintB('basketball',0.3,ballFb);
 const NP2=[
 {id:'spor',ad:'Spor ayakkabı',tier:2,base:150,need:{deri:1,taban:1,iplik:1,tutkal:1,boya:1},sheet:'#e8e2d4',shape:()=>soleShape(1.1),build:glbProd('sneaker',0.46,shoeModel,/./),after:['ayakkabi',2],
  steps:[{t:'drag',what:'taban',ad:'Tabanı tezgaha koy'},Y('yapistir','Tabana tutkal sür',{n:8,sc:0.95}),T('Beyaz kumaşı kes',{part:'ust',n:1,shape:()=>soleShape(1.1),at:[-0.45,0],col:'#f4f1ea'}),A('ust','Kumaşı tabanın üstüne yapıştır',[[0,0]]),Hd('Preste sıkıştır'),T('Yan şeritleri kes',{part:'serit',n:2,shape:rr(0.045,0.3),at:[-0.5,0],col:'#f4f1ea'}),A('serit','Şeritleri yerleştir',[[-0.055,-0.02],[0.055,-0.02]]),Y('dik','Şeritleri dik',{pts:[[-0.055,-0.12],[-0.055,-0.04],[-0.055,0.04],[-0.055,0.12],[0.055,0.12],[0.055,0.04],[0.055,-0.04],[0.055,-0.12]]}),{t:'lace',ad:'Bağcık geçirme',pts:[[-0.05,-0.15],[0.05,-0.15],[-0.05,-0.09],[0.05,-0.09],[-0.05,-0.03],[0.05,-0.03]]},D]},
 {id:'sapka',ad:'Şapka',tier:1,base:65,need:{kumas:1,iplik:1,boya:1},sheet:'#e2d6bd',shape:ci(0.24),build:glbProd('cap',0.36,capFb,/./),
  steps:[T('Tepe kesimi'),T('Siperlik',{part:'siper',n:1,shape:rr(0.26,0.12),at:[-0.45,0]}),Y('dik','Dilim dikişi',{n:10}),A('siper','Siperliği yerleştir',[[0,0.22]]),Y('dik','Siperlik dikişi',{pts:[[-0.1,0.2],[-0.04,0.22],[0.04,0.22],[0.1,0.2]]}),{t:'pour',steam:true,ad:'Buharla şekillendir'},D]},
 {id:'boks',ad:'Boks eldiveni',tier:2,base:170,need:{deri:2,yun:1,iplik:1,boya:1},sheet:'#9c6b4e',shape:rr(0.34,0.44),build:glbProd('boxing',0.42,gloveFb,/Upper/),after:['cuzdan',2],
  steps:[T('Gövde kesimi'),T('Bilek bandı',{part:'bant',n:2,shape:rr(0.08,0.3),at:[-0.5,0]}),Rb('incelt','Kenar inceltme'),Y('dik','Gövde dikişi',{n:12}),A('bant','Bilek bantlarını tak',[[-0.08,-0.15],[0.08,-0.15]]),Y('dik','Bant dikişi',{pts:[[-0.08,-0.24],[-0.08,-0.06],[0.08,-0.06],[0.08,-0.24]]}),{t:'stuff',ad:'Yün doldur',n:8},Rb('parlat','Parlatma'),D]},
 {id:'basket',ad:'Basketbol topu',tier:2,base:170,need:{deri:2,kaucuk:1,iplik:1},sheet:'#c8642a',wood:true,shape:()=>wedgeShape(0.24,0,Math.PI/2),fullShape:ci(0.24),tools:['kompresor'],build:(h,st,k)=>BBALL(h==='#c8642a'?'#ffffff':h,st,k),
  steps:[T('İlk paneli kes'),T('Diğer paneller',{part:'panel',n:3,at:[-0.4,0.05]}),{t:'asm',part:'panel',ad:'Panelleri birleştir',slots:[[0,0,Math.PI/2],[0,0,Math.PI],[0,0,Math.PI*1.5]],pose:'flat',tile:true},Y('dik','Panel dikişi',{seam:true,pts:[[-0.22,0],[-0.165,0],[-0.11,0],[-0.055,0],[0,0],[0.055,0],[0.11,0],[0.165,0],[0.22,0],[0,0.22],[0,0.165],[0,0.11],[0,0.055],[0,-0.055],[0,-0.11],[0,-0.165],[0,-0.22]]}),{t:'drag',what:'nozzle',ad:'Kompresör ucunu tak',to3d:true},{t:'pump',ad:'Bas, çek: topu şişir',n:10,tool:'kompresor'},D]},
 {id:'gozluk',ad:'Boynuz gözlük',tier:3,base:220,need:{boynuz:1,kum:2},sheet:'#3a2a20',wood:true,hard:true,shape:rr(0.44,0.16),tools:['havya'],build:glbProd('sunglasses',0.42,glassFb,/Plastic/),
  steps:[T('Çerçeve kesimi'),T('Cam yuvalarını oy',{hole:true,n:2,shape:()=>ellShape(0.075,0.055),at:[[-0.1,0.005],[0.1,0.005]]}),T('Saplar',{part:'sap',n:2,shape:rr(0.03,0.32),at:[-0.5,0]}),T('Camları kes',{part:'cam',n:2,shape:()=>ellShape(0.073,0.053),at:[-0.42,0.08],col:'#9fd3e8',thin:true,glass:true}),{t:'asm',part:'cam',ad:'Camları yerleştir',slots:[[-0.1,0.005],[0.1,0.005]],pose:'flat',tile:true},Y('delik','Menteşe delikleri',{pts:[[-0.2,0],[0.2,0]]}),{t:'screw',ad:'Menteşe vidalarını sık',pts:[[-0.2,0],[0.2,0]],turns:1.5},A('sap','Sapları tak',[[-0.2,0.12],[0.2,0.12]]),Rb('zimpara','Zımpara'),Rb('parlat','Parlatma'),D]}];
 NP2.forEach(p=>PRODS.push(p));const lath=(pts,um,seg)=>{const m=mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg||20),um);m.material.side=THREE.DoubleSide;return m};
const kaseM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#6b4528',0.8);um.side=THREE.DoubleSide;g.add(lath([[0,0],[0.06,0],[0.12,0.03],[0.15,0.08],[0.155,0.1],[0.145,0.1],[0.14,0.08],[0.11,0.035],[0,0.02]],um,22));return {g,um}},
havanM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#9a958c',0.9);um.side=THREE.DoubleSide;g.add(lath([[0,0],[0.11,0],[0.13,0.02],[0.14,0.13],[0.15,0.15],[0.125,0.15],[0.11,0.13],[0.08,0.05],[0,0.04]],um,18));const t=put(g,Cy(0.022,0.03,0.22,10),M(shade(hex||'#9a958c',-0.12),0.9),0.04,0.17,0);t.rotation.z=-0.5;return {g,um}},
kalemM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#9c6b4e',0.6);g.add(lath([[0,0],[0.075,0],[0.08,0.005],[0.08,0.2],[0.072,0.2],[0.072,0.012]],um,22));const dk=M(shade(hex||'#c8935a',-0.28),0.8);[0.03,0.17].forEach(y=>put(g,Cy(0.083,0.083,0.012,22),dk,0,y,0));put(g,B(0.004,0.19,0.003),dk,0,0.1,0.0805);return {g,um}};
const anahM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#9c6b4e',0.6);const t=flat(rrect(0.07,0.17,0.03),0.012,um);t.position.y=0;g.add(t);put(g,Cy(0.008,0.008,0.014,10),M('#1d1612'),0,0.007,-0.06);const r=put(g,new THREE.TorusGeometry(0.035,0.005,6,20),M('#c9a23a',0.3),0,0.01,-0.11);r.rotation.x=Math.PI/2;return {g,um}};
const saksiM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#b8653a',0.85);g.add(lath([[0,0],[0.09,0],[0.13,0.18],[0.15,0.19],[0.15,0.22],[0.135,0.22],[0.12,0.19],[0.08,0.02],[0,0.02]],um,22));put(g,Cy(0.12,0.12,0.01,18),M('#4a3020',1),0,0.2,0);return {g,um}};
const tespihM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#dccbaa',0.35);for(let i=0;i<18;i++){const a=i/18*Math.PI*2;put(g,new THREE.SphereGeometry(0.018,8,6),um,Math.cos(a)*0.12,0.018,Math.sin(a)*0.12+0.02)}put(g,Cy(0.012,0.02,0.05,8),um,0,0.02,-0.12).rotation.x=Math.PI/2;for(let i=0;i<5;i++)put(g,Cy(0.002,0.002,0.07,4),M('#7a1a1a'),-0.01+i*0.005,0.01,-0.18).rotation.x=Math.PI/2;return {g,um}};
const tepsiM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#c9955a',0.7);put(g,B(0.5,0.02,0.34),um,0,0.01,0);[[0,0.17,0.5,0.02],[0,-0.17,0.5,0.02]].forEach(q=>put(g,B(q[2],0.05,q[3]),um,q[0],0.035,q[1]));[[0.25,0],[-0.25,0]].forEach(q=>{put(g,B(0.02,0.07,0.34),um,q[0],0.045,0);put(g,B(0.022,0.02,0.08),M(shade(hex||'#c9955a',-0.3)),q[0],0.06,0)});return {g,um}};
const mumsetM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#cdb8e0',0.5),jar=new THREE.MeshStandardMaterial({color:'#e8f0f2',transparent:true,opacity:0.35,roughness:0.1}),fl=new THREE.MeshBasicMaterial({color:'#ffc35a'});[-0.12,0,0.12].forEach(x=>{put(g,Cy(0.05,0.05,0.09,16),jar,x,0.045,0);put(g,Cy(0.046,0.046,0.07,16),um,x,0.035,0);put(g,Cy(0.003,0.003,0.02,4),M('#222'),x,0.08,0);const f=put(g,new THREE.SphereGeometry(0.01,6,5),fl,x,0.098,0);f.scale.y=1.8;f.castShadow=false});return {g,um}};
const NP3=[
 {id:'kalemlik',ad:'Ahşap kalemlik',tier:1,base:45,need:{kereste:1},wood:true,sheet:'#c8935a',shape:rr(0.5,0.13),build:kalemM,
  steps:[T('Tahta şeridi kes',{wood:true}),Rb('zimpara','Yüzeyi zımparala'),{t:'woodbend',ad:'Buharla ısıt ve bük'},Rb('cila','Vernik sür'),D]},
 {id:'anahtarlik',ad:'Anahtarlık',tier:1,base:25,need:{deri:1,toka:1},sheet:'#9c6b4e',shape:rr(0.1,0.26),build:anahM,
  steps:[T('Deri kesimi'),{t:'hammer',ad:'Halka deliğini zımbala',kind:'hole',hits:2,pts:[[0,-0.09]]},Rb('incelt','Kenar inceltme'),{t:'drag',what:'toka',ad:'Halkayı tak'},Rb('parlat','Parlatma'),D]},
 {id:'saksi',cut:'kn',ad:'Saksı',tier:1,base:55,need:{camur:1},sheet:'#b8653a',wood:true,shape:ci(0.22),build:saksiM,after:['comlek',1],
  steps:[T('Kil tabanı kes'),{t:'spin',ad:'Çarkta saksıyı çek'},Y('delik','Kenar deseni',{n:10}),{t:'rub',k:'torch',ad:'Pürmüzle fırınla'},Rb('cila','Sır sür'),D]},
 {id:'tespih',hard:true,ad:'Boynuz tespih',tier:2,base:110,need:{boynuz:1,iplik:1},sheet:'#dccbaa',wood:true,shape:rr(0.4,0.12),build:tespihM,
  steps:[T('Boncuk çubuğu kes'),{t:'split',ad:'Çubuğu kare parçalara böl',tool:'testere'},{t:'grind',ad:'Boncukları zımparada yuvarla'},{t:'drill',ad:'Boncukları del',pts:[[-0.15,0],[-0.075,0],[0,0],[0.075,0],[0.15,0]]},{t:'lace',ad:'Boncukları ipe diz',pts:[[-0.15,0],[-0.075,0],[0,0],[0.075,0],[0.15,0]]},Rb('parlat','Parlatma'),D]},
 {id:'tepsi',hard:true,ad:'Ahşap tepsi',tier:3,base:120,need:{kereste:2,tutkal:1,balmumu:1},sheet:'#c9955a',wood:true,shape:rr(0.5,0.34),build:tepsiM,after:['tahta',1],
  steps:[T('Tepsi kesimi'),{t:'plane',ad:'Yüzeyi rendele',n:5},Y('yapistir','Kenar çıtalarını yapıştır',{n:10,sc:0.92}),Hd('Sıkıştır'),{t:'screw',ad:'Kulpları vidala',pts:[[-0.2,0],[0.2,0]]},Rb('cila','Yağla'),D]},
 {id:'mumset',cut:'kn',ad:'Kokulu mum seti',tier:2,base:110,need:{balmumu:2,lavanta:1,iplik:1},sheet:'#cdb8e0',wood:true,shape:rr(0.42,0.16),build:mumsetM,after:['mum',1],
  steps:[T('Kalıp tabanı'),T('Fitil kes',{part:'fitil',n:3,shape:rr(0.03,0.14),at:[-0.45,0]}),A('fitil','Fitilleri yerleştir',[[-0.12,0],[0,0],[0.12,0]]),{t:'stir',ad:'Lavantayı balmumuna karıştır'},{t:'pour',ad:'Kalıplara dök'},Rb('parlat','Yüzeyi düzelt'),D]}];
NP3.forEach(p=>PRODS.push(p));
const balM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#e09a2a',0.25);put(g,Cy(0.1,0.1,0.2,18),new THREE.MeshStandardMaterial({color:'#e8f0f2',transparent:true,opacity:0.3,roughness:0.05}),0,0.1,0);put(g,Cy(0.094,0.094,0.17,18),um,0,0.087,0);put(g,Cy(0.105,0.105,0.03,18),M('#d9c8a0',0.9),0,0.215,0);put(g,new THREE.TorusGeometry(0.104,0.004,4,24),M('#7a1a1a'),0,0.205,0).rotation.x=Math.PI/2;return {g,um}};
const terlikM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#8a6a5a',1);[-0.1,0.1].forEach(x=>{const s=flat(soleShape(0.75),0.025,um);s.position.set(x,0,0);g.add(s);const d=put(g,new THREE.SphereGeometry(0.07,12,8,0,Math.PI*2,0,Math.PI/2),um,x,0.02,-0.08);d.scale.set(1,0.7,1.2)});return {g,um}};
const G4=(n,r)=>{const o=[];for(let i=0;i<n;i++){const a=i*2.4,rr=r*Math.sqrt((i+0.5)/n);o.push([Math.round(Math.cos(a)*rr*1000)/1000,Math.round(Math.sin(a)*rr*1000)/1000])}return o};
const glassM=c=>new THREE.MeshStandardMaterial({color:c,transparent:true,opacity:0.55,roughness:0.05,metalness:0.1});
const siseM=(hex)=>{const g=new THREE.Group(),um=glassM(hex||'#8fc4c8');g.add(lath([[0,0],[0.09,0],[0.1,0.02],[0.1,0.16],[0.05,0.22],[0.03,0.3],[0.035,0.32],[0,0.32]],um,20));return {g,um}};
const nazarM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#1f48b8',0.15);const d=put(g,new THREE.SphereGeometry(0.1,18,10),um,0,0.03,0);d.scale.y=0.3;[[0.07,'#ffffff'],[0.045,'#7fc8f0'],[0.022,'#151313']].forEach((q,i)=>{const c=put(g,Cy(q[0],q[0],0.006,18),M(q[1],0.15),0,0.06+i*0.003,0);c.castShadow=false});return {g,um}};
const cezveM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#c87a4a',0.25);um.metalness=0.6;g.add(lath([[0,0],[0.08,0],[0.09,0.05],[0.075,0.13],[0.085,0.16],[0,0.16]],um,20));const h=put(g,Cy(0.012,0.014,0.26,8),M('#5a3519'),0.2,0.12,0);h.rotation.z=1.2;return {g,um}};
const btepsiM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#c87a4a',0.25);um.metalness=0.6;put(g,B(0.48,0.012,0.32),um,0,0.006,0);[[0,0.16,0.48,0.03],[0,-0.16,0.48,0.03]].forEach(q=>put(g,B(q[2],0.03,0.012),um,q[0],0.02,q[1]));[[0.24,0],[-0.24,0]].forEach(q=>put(g,B(0.012,0.03,0.32),um,q[0],0.02,q[1]));return {g,um}};
const bicakM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#9aa0a8',0.2);um.metalness=0.7;const s=new THREE.Shape();s.moveTo(-0.025,0);s.lineTo(0.02,0);s.quadraticCurveTo(0.03,0.2,-0.025,0.3);s.lineTo(-0.025,0);const b=flat(s,0.008,um);b.position.y=0.01;g.add(b);put(g,B(0.05,0.03,0.16),M('#5a3519',0.7),0,0.015,0.08);return {g,um}};
const nalM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#6a6e74',0.35);um.metalness=0.5;const t=put(g,new THREE.TorusGeometry(0.11,0.022,6,20,Math.PI*1.35),um,0,0.02,0);t.rotation.x=Math.PI/2;t.rotation.z=-0.2*Math.PI;return {g,um}};
const esarpM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#f4ead0',0.25);const pg=new THREE.PlaneGeometry(0.4,0.4,12,12);const ps=pg.attributes.position;for(let i=0;i<ps.count;i++)ps.setZ(i,Math.sin(ps.getX(i)*18)*0.012+Math.cos(ps.getY(i)*14)*0.01);pg.computeVertexNormals();const m=put(g,pg,um,0,0.03,0);m.rotation.x=-Math.PI/2;m.material.side=THREE.DoubleSide;return {g,um}};
const haliM=(hex)=>{const g=new THREE.Group(),um=M(hex||'#a83a2a',0.95);put(g,B(0.46,0.015,0.62),um,0,0.008,0);put(g,B(0.38,0.017,0.54),M('#e8d8b0',0.95),0,0.009,0);put(g,B(0.3,0.019,0.46),um,0,0.01,0);const r=put(g,Cy(0.07,0.07,0.021,4),M('#1f48b8',0.95),0,0.011,0);r.rotation.y=Math.PI/4;for(let i=0;i<9;i++)[-0.32,0.32].forEach(z=>put(g,B(0.006,0.004,0.04),M('#e8d8b0'),-0.2+i*0.05,0.004,z+Math.sign(z)*0.02));return {g,um}};
[{id:'sise',ad:'Cam şişe',tier:2,base:90,need:{cam:2},sheet:'#8fc4c8',wood:true,shape:ci(0.12),build:siseM,
  steps:[{t:'spin',ad:'Camı boruda çevir'},{t:'rub',k:'torch',ad:'Pürmüzle camı erit'},{t:'blow',ad:'Üfleyerek şişir',n:8},Rb('sekil','Elle şekillendir'),D]},
 {id:'nazar',ad:'Nazar boncuğu',tier:2,base:55,need:{cam:1,boya_lacivert:1},sheet:'#1f48b8',wood:true,shape:ci(0.1),build:nazarM,
  steps:[{t:'layer',ad:'Renkli camları katman katman ekle'},{t:'rub',k:'torch',ad:'Pürmüzle camları erit'},{t:'spin',ad:'Boncuğu çubukta çevir'},Rb('sekil','Elle yuvarla'),D]},
 {id:'cezve',ad:'Bakır cezve',tier:2,base:140,need:{bakir:2,kereste:1,pirinc:1},sheet:'#c87a4a',wood:true,shape:ci(0.2),build:cezveM,
  steps:[T('Bakır levhayı kes'),{t:'hammer',kind:'dent',hits:1,ad:'Çekiçle döv',pts:G4(12,0.17)},T('Sapı kes',{part:'sap',n:1,shape:rr(0.05,0.26),at:[-0.45,0],col:'#5a3519',wood:true}),{t:'asm',part:'sap',ad:'Sapı yerleştir',slots:[[0.31,0,Math.PI/2]],pose:'flat'},{t:'hammer',kind:'rivet',hits:3,ad:'Pirinç bileziği geçirip çak',pts:[[0.22,0],[0.29,0]]},{t:'spin',ad:'Tornada gövdeyi biçimlendir'},{t:'rub',k:'torch',ad:'İçini ısıtıp kalayla'},Rb('parlat','Parlatma'),D]},
 {id:'btepsi',ad:'Bakır tepsi',tier:2,base:130,need:{bakir:2},sheet:'#c87a4a',wood:true,shape:rr(0.48,0.32),build:btepsiM,after:['cezve',1],
  steps:[T('Bakır levhayı kes'),{t:'hammer',kind:'dent',hits:1,ad:'Çekiçle döv',pts:[-0.15,-0.05,0.05,0.15].flatMap(x=>[-0.08,0.03,0.11].map(z=>[x,z-0.015]))},Y('delik','Kalem işi',{n:12,sc:0.8}),{t:'rub',k:'torch',ad:'Isıtıp kalayla'},Rb('parlat','Parlatma'),D]},
 {id:'bicak',hard:true,ad:'Demir bıçak',tier:3,base:170,need:{celik:1,kereste:1},sheet:'#9aa0a8',wood:true,shape:rr(0.08,0.5),build:bicakM,
  steps:[T('Çeliği kes'),{t:'forge',ad:'Ocakta körükle kızdır'},{t:'hammer',kind:'dent',hits:2,ad:'Örste döv',pts:[[0,-0.2],[0,-0.12],[0,-0.04],[0,0.04],[-0.02,-0.16],[0.02,-0.08]]},{t:'dip',ad:'Suya daldır'},T('Ahşap sapı kes',{part:'sap',n:1,shape:rr(0.07,0.2),at:[-0.45,0],col:'#6b4a2e',wood:true}),A('sap','Sapı takıma geçir',[[0,0.16]]),{t:'hammer',kind:'rivet',hits:2,ad:'Sap perçinlerini çak',pts:[[0,0.11],[0,0.21]]},Hd('Sapı preste sıkıştır'),Rb('zimpara','Bile'),D]},
 {id:'katana',hard:true,ad:'Katana',tier:1,gem:25,base:280,need:{celik:2,kereste:1,deri:1},sheet:'#b8bec6',wood:true,shape:rr(0.07,0.72),build:bicakM,
  steps:[T('Çelik çubuğu kes'),{t:'forge',ad:'Ocakta körükle kızdır'},{t:'hammer',kind:'dent',hits:2,ad:'Namluyu örste döv',pts:[[0,-0.3],[0,-0.2],[0,-0.1],[0,0],[0,0.1],[-0.015,-0.25],[0.015,-0.05]]},{t:'dip',ad:'Suya daldırıp sertleştir'},Rb('zimpara','Ağzı bile'),T('Ahşap sapı kes',{part:'sap',n:1,shape:rr(0.06,0.24),at:[-0.45,0],col:'#3a2418',wood:true}),A('sap','Sapı namluya geçir',[[0,0.3]]),{t:'hammer',kind:'rivet',hits:2,ad:'Sap pimini çak',pts:[[0,0.27]]},Rb('cila','Namluyu parlat'),D]},
 {id:'isin',hard:true,ad:'Işın kılıcı',tier:1,gem:20,base:320,need:{pirinc:2,bakir:1,cam:2},sheet:'#c8ccd0',wood:true,shape:()=>rrect(0.05,0.66,0.012),build:bicakM,
  steps:[T('Pirinç gövdeyi kes'),{t:'rub',k:'torch',ad:'Pürmüzle tavla'},{t:'drill',ad:'Kristal yuvasını del',pts:[[0,0.1]]},{t:'drag',what:'kristal',ad:'Kristali yerleştir'},{t:'screw',ad:'Kristal kapağını vidala',pts:[[0,0.045],[0,0.155]]},{t:'drag',what:'kabza',ad:'Kabza sapını geçir'},{t:'hammer',kind:'dent',hits:1,ad:'Sapı perçinle',pts:[[0,-0.27],[0,-0.05]]},Rb('parlat','Parlatma'),D]},
 {id:'hsabun',cut:'kn',ad:'Hindistan cevizi sabunu',tier:2,base:90,need:{hsut:1,palmyag:1,yag:1},sheet:'#f1e7d2',wood:true,shape:rr(0.32,0.22),build:sabunModel,after:['sabun',1],
  steps:[T('Kalıp kesimi'),{t:'stir',ad:'Hindistan cevizi sütünü ve yağları karıştır'},{t:'pour',ad:'Kalıba dök'},Y('delik','Damga bas',{pts:[[0,0]]}),Rb('parlat','Kenarları düzelt'),D]},
 {id:'hkase',hard:true,ad:'Hindistan cevizi kâsesi',tier:2,base:80,need:{hkabuk:1,balmumu:1},sheet:'#6b4528',wood:true,shape:()=>ellShape(0.17,0.17),build:kaseM,
  steps:[T('Kabuğu testereyle ikiye kes'),{t:'chisel',ad:'İçini oy',c:[0,0],r:[0.12,0.12]},Rb('zimpara','Kenarları zımparala'),Rb('cila','Balmumuyla cilala'),D]},
 {id:'havan',hard:true,ad:'Taş havan',tier:2,base:95,need:{tas:3},sheet:'#9a958c',wood:true,shape:()=>ellShape(0.17,0.17),build:havanM,
  steps:[T('Taşı testereyle kes'),{t:'chisel',ad:'Havanın çukurunu oy',c:[0,0],r:[0.11,0.11]},{t:'hammer',kind:'dent',hits:1,ad:'Dış yüzeyi çekiçle düzle',pts:[[0.13,0],[-0.13,0],[0,0.13],[0,-0.13]]},Rb('zimpara','Zımparala'),D]},
 {id:'nal',hard:true,ad:'At nalı',tier:3,base:80,need:{celik:1},sheet:'#6a6e74',wood:true,shape:rr(0.06,0.5),build:nalM,
  steps:[T('Çelik çubuğu kes'),{t:'forge',ad:'Ocakta körükle kızdır'},{t:'bend',ad:'Örste U şeklinde bük'},{t:'hammer',kind:'dent',hits:1,ad:'Örste döv',pts:[[-0.115,0.066],[-0.103,-0.016],[-0.039,-0.07],[0.039,-0.07],[0.103,-0.016],[0.115,0.066]]},{t:'drill',ad:'Mıh deliklerini del',pts:[[-0.118,0.046],[-0.088,-0.037],[0.088,-0.037],[0.118,0.046]]},D]},
 {id:'tac',hard:true,ad:'Pirinç taç',tier:3,base:240,need:{pirinc:2,cam:1},sheet:'#d9a23a',wood:true,shape:rr(0.56,0.07),after:['btepsi',1],
  build:(hex)=>{const g=new THREE.Group(),um=M(hex,0.35);put(g,Cy(0.13,0.13,0.06,20,1,true),um,0,0.03,0).material.side=THREE.DoubleSide;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;put(g,new THREE.ConeGeometry(0.025,0.07,4),um,Math.cos(a)*0.13,0.09,Math.sin(a)*0.13);put(g,new THREE.SphereGeometry(0.012,6,5),M('#c0392b',0.3),Math.cos(a)*0.135,0.035,Math.sin(a)*0.135)}return {g,um}},
  steps:[T('Taban plakasını kes'),{t:'zig',ad:'Demir makasıyla zigzag uçları kes',tool:'makas'},{t:'weld',ad:'İki plakayı kaynakla'},{t:'rub',k:'torch',ad:'Pürmüzle tavla'},{t:'gems',ad:'Taşları yerleştir'},Rb('parlat','Parlatma'),{t:'roll',ad:'Plakayı halkaya kıvır'},D]},
 {id:'esarp',ad:'İpek eşarp',tier:3,base:190,need:{ipek:2,boya:1},sheet:'#f4ead0',shape:rr(0.36,0.36),build:esarpM,
  steps:[{t:'shuttle',ad:'İpeği doku',n:12},Y('dik','Kenar dikişi',{n:10}),Hd('Ütü'),D]},
 {id:'hali',ad:'Yün halı',tier:3,base:270,need:{yun:6,iplik:2,boya:1},sheet:'#a83a2a',wood:true,shape:rr(0.44,0.6),build:haliM,
  steps:[{t:'shuttle',ad:'Tezgâhta halı dok',n:16},Y('dik','Düğüm at',{n:12}),Rb('incelt','Havı kırp'),D]}].forEach(p=>PRODS.push(p));
[{id:'balkav',ad:'Bal kavanozu',tier:2,base:70,need:{bal:2,kum:1,iplik:1},sheet:'#e09a2a',wood:true,cut:'sc',shape:ci(0.14),build:balM,
  steps:[T('Kapak bezini kes'),{t:'pour',ad:'Balı kavanoza dök'},{t:'lace',ad:'Kapağı iple bağla',pts:[0,1,2,3,4,5,6].map(i=>[Math.cos(i/6*6.283)*0.1,Math.sin(i/6*6.283)*0.1])},D]},
 {id:'terlik',ad:'Keçe terlik',tier:2,base:90,need:{kece:1,iplik:1},sheet:'#8a6a5a',shape:()=>soleShape(1),build:terlikM,
  steps:[T('Taban keçesini kes'),T('Yüz keçesi',{part:'yuz',n:1,shape:rr(0.2,0.16),at:[-0.45,0]}),Rb('sekil','Keçeyi ıslak ovala'),A('yuz','Yüzü yerleştir',[[0,-0.1]],'flat'),Y('dik','Kenar dikişi',{n:10}),Hd('Kalıpta kurut'),D]},
 {id:'eldiven',ad:'Deri eldiven',tier:2,base:100,need:{deri:1,iplik:1},sheet:'#9c6b4e',shape:rr(0.3,0.42),build:glbProd('glove',0.36,gloveFb,/./),after:['cuzdan',1],
  steps:[T('Avuç parçasını kes'),T('Parmak parçası',{part:'parmak',n:1,shape:rr(0.22,0.14),at:[-0.45,0]}),Rb('incelt','Kenar inceltme'),A('parmak','Parmakları yerleştir',[[0,0.14]],'flat'),Y('dik','Parmak dikişi',{n:12}),Rb('parlat','Yağla ve parlat'),D]},
 {id:'yay',ad:'Ahşap yay',tier:2,base:160,need:{kereste:2,iplik:1},sheet:'#8a5a34',wood:true,shape:rr(0.05,0.62),build:glbProd('bow',0.62,bowFb,/LightWood/,-Math.PI/2),after:['kasik',1],
  steps:[T('Uzun ince çıta kes',{wood:true}),{t:'bowheat',ad:'Isıt ve yağla'},{t:'bowbend',ad:'Elle gererek bük'},{t:'bowsand',ad:'Zımparayla şekil ver'},{t:'bowstr',ad:'Kirişi bağla'},D]}].forEach(p=>PRODS.push(p));
}

const PHASE={oy:'Hazırlık',asm:'Birleştirme',trace:'Hazırlık',incelt:'Hazırlık',dik:'Birleştirme',yapistir:'Birleştirme',delik:'Birleştirme',taban:'Birleştirme',toka:'Birleştirme',hold:'Birleştirme',zimpara:'Bitiriş',cila:'Bitiriş',parlat:'Bitiriş',design:'Bitiriş'};
const stepKey=s=>s.t==='rhythm'||s.t==='rub'?s.k:s.t==='drag'?s.what:s.t;

/* ---------- yeni ürünler: kalkan, tencere, balta, fıçı, hançer, seramik kupa ---------- */
{const T=(ad,o)=>Object.assign({t:'trace',ad},o||{}),Rb=(k,ad)=>({t:'rub',k,ad}),D={t:'design'},Y=(k,ad,o)=>Object.assign({t:'rhythm',k,ad},o||{}),A=(part,ad,slots,pose)=>({t:'asm',part,ad,slots,pose:pose||'flat'}),Hd=ad=>({t:'hold',ad}),rr=(w,h)=>()=>rrect(w,h,Math.min(w,h)*0.25),ci=r=>()=>circleShape(r);
 const rimSide=sx=>{const s=new THREE.Shape(),P=(x,y)=>[sx*(x-0.1),y+0.025];s.moveTo(...P(0.2,0.19));s.lineTo(...P(0.2,0.02));s.quadraticCurveTo(...P(0.184,-0.168),...P(0,-0.24));s.lineTo(...P(0,-0.195));s.quadraticCurveTo(...P(0.15,-0.135),...P(0.16,0.02));s.lineTo(...P(0.16,0.19));s.lineTo(...P(0.2,0.19));return s};
 const shieldShape=()=>{const s=new THREE.Shape(),w=0.2,h=0.24;s.moveTo(-w,h);s.lineTo(w,h);s.lineTo(w,0.02);s.quadraticCurveTo(w*0.92,-h*0.7,0,-h);s.quadraticCurveTo(-w*0.92,-h*0.7,-w,0.02);s.lineTo(-w,h);return s};
 const axeShape=()=>{const s=new THREE.Shape();s.moveTo(-0.05,-0.06);s.lineTo(0.03,-0.07);s.quadraticCurveTo(0.17,-0.12,0.2,-0.17);s.quadraticCurveTo(0.24,0,0.2,0.17);s.quadraticCurveTo(0.17,0.12,0.03,0.07);s.lineTo(-0.05,0.06);s.lineTo(-0.05,-0.06);return s};
 const G4=(n,r)=>{const o=[];for(let i=0;i<n;i++){const a=i*2.4,q=r*Math.sqrt((i+0.5)/n);o.push([Math.round(Math.cos(a)*q*1000)/1000,Math.round(Math.sin(a)*q*1000)/1000])}return o};
 const ring=(n,r)=>{const o=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.push([Math.round(Math.cos(a)*r*1000)/1000,Math.round(Math.sin(a)*r*1000)/1000])}return o};
 const lath=(pts,um,seg)=>{const m=mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg||18),um);m.material.side=THREE.DoubleSide;return m};
 /* model yüklenmezse görünen basit yedek modeller */
 const kalkanFb=hex=>{const g=new THREE.Group(),um=M(hex||'#8a5530',0.8);const b=flat(shieldShape(),0.03,um,0.004);g.add(b);put(g,Cy(0.05,0.05,0.03,14),M('#9aa0a8',0.3),0,0.045,0.02);return {g,um}};
 const tencereFb=hex=>{const g=new THREE.Group(),um=M(hex||'#c87a4a',0.3);um.metalness=0.6;g.add(lath([[0,0],[0.15,0],[0.16,0.02],[0.16,0.12],[0.17,0.13]],um,24));put(g,B(0.22,0.02,0.04),M('#3a3a40'),0.27,0.11,0);return {g,um}};
 const baltaFb=hex=>{const g=new THREE.Group(),um=M(hex||'#9aa0a8',0.3);um.metalness=0.6;put(g,B(0.04,0.03,0.46),M('#7a5230'),0,0.015,0);const h=flat(axeShape(),0.012,um,0.003);h.position.set(0,0.02,-0.2);g.add(h);return {g,um}};
 const ficiFb=hex=>{const g=new THREE.Group(),um=M(hex||'#a0703c',0.85);g.add(lath([[0,0],[0.13,0],[0.15,0.08],[0.155,0.15],[0.15,0.22],[0.13,0.3],[0,0.3]],um,18));[0.04,0.26].forEach(y=>{const t=put(g,new THREE.TorusGeometry(0.142,0.006,4,24),M('#3a3a40'),0,y,0);t.rotation.x=Math.PI/2});return {g,um}};
 const hancerFb=hex=>{const g=new THREE.Group(),um=M(hex||'#b8bec6',0.25);um.metalness=0.7;put(g,B(0.04,0.008,0.22),um,0,0.01,-0.08);put(g,B(0.1,0.02,0.02),M('#8a6a2a'),0,0.012,0.04);put(g,B(0.03,0.025,0.1),M('#5a3519'),0,0.012,0.1);return {g,um}};
 const kupaFb=hex=>{const g=new THREE.Group(),um=M(hex||'#e8e0d0',0.5);g.add(lath([[0,0],[0.07,0],[0.075,0.01],[0.075,0.16],[0.068,0.16]],um,20));const k=put(g,new THREE.TorusGeometry(0.045,0.011,6,14,Math.PI),um,0.075,0.085,0);k.rotation.z=-Math.PI/2;return {g,um}};
 const NP3=[
 {id:'kalkan',hard:true,ad:'Ahşap kalkan',tier:3,base:230,need:{kereste:2,demir:1,deri:1,tutkal:1},sheet:'#a0703c',wood:true,shape:shieldShape,build:kalkanFb,after:['tahta',1],
  steps:[T('Tahtayı kalkan şeklinde kes',{wood:true}),T('Demir kenarları kes: üst + iki yan',{part:'plaka',n:3,shape:i=>i?rimSide(i===1?1:-1):rrect(0.4,0.05,0.0125),at:[-0.45,0],col:'#7a7f86',metal:true}),{t:'forge',part:'plaka',ad:'Demir parçaları ocakta kızdır'},A('plaka','Kızgın demirleri kalkanın kenarlarına koy',[[0,-0.215],[0.1,0.025],[-0.1,0.025]]),{t:'hammer',kind:'rivet',hits:1,ad:'Demirleri çekiçle döverek çak',pts:[[-0.12,-0.215],[0,-0.215],[0.12,-0.215],[0.18,-0.1],[0.18,0.04],[0.1,0.145],[-0.18,-0.1],[-0.18,0.04],[-0.1,0.145]]},{t:'flip',ad:'Kalkanı ters çevir, arka yüz üste gelsin'},T('Deri kolluğu kes',{part:'kolluk',n:1,shape:rr(0.05,0.22),at:[-0.45,0],col:'#6b4a2e',leather:true}),Y('yapistir','Arka yüze, kolluğun yerine tutkal sür',{pts:[[0,-0.08],[0,-0.02],[0,0.04],[0,0.1]]}),A('kolluk','Kolluğu kalkanın arkasına yapıştır',[[0,0.02]]),D]},
 {id:'tencere',ad:'Bakır tencere',tier:2,base:150,need:{bakir:2,demir:1},sheet:'#c87a4a',wood:true,shape:ci(0.2),build:tencereFb,after:['cezve',1],
  steps:[T('Bakır levhayı kes'),{t:'hammer',kind:'dent',hits:1,ad:'Çukurlaştırarak döv',pts:G4(10,0.16)},{t:'spin',ad:'Tornada gövdeyi çek'},T('Demir sapı kes',{part:'sap',n:1,shape:rr(0.05,0.3),at:[-0.45,0],col:'#4a4a50',metal:true}),{t:'asm',part:'sap',ad:'Sapı yerleştir',slots:[[0.33,0,Math.PI/2]],pose:'flat'},{t:'hammer',kind:'rivet',hits:2,ad:'Sapı perçinle',pts:[[0.22,0],[0.28,0]]},{t:'rub',k:'torch',ad:'İçini ısıtıp kalayla'},Rb('parlat','Parlatma'),D]},
 {id:'balta',hard:true,ad:'Balta',tier:3,base:190,need:{celik:1,kereste:1},sheet:'#9aa0a8',wood:true,shape:axeShape,build:baltaFb,after:['bicak',1],
  steps:[T('Balta başını kes'),{t:'forge',ad:'Ocakta körükle kızdır'},{t:'hammer',kind:'dent',hits:2,ad:'Ağzı örste döv',pts:[[0.17,-0.1],[0.19,0],[0.17,0.1],[0.08,0]]},{t:'dip',ad:'Suya daldırıp sertleştir'},{t:'drill',ad:'Sap yuvasını del',pts:[[-0.02,0]]},T('Ahşap sapı kes',{part:'sap',n:1,shape:rr(0.05,0.44),at:[-0.45,0],col:'#7a5230',wood:true}),A('sap','Başı sapa geçir',[[-0.02,0.2]]),{t:'hammer',kind:'rivet',hits:2,ad:'Kamayı çak',pts:[[-0.02,0]]},Rb('zimpara','Ağzı bile'),D]},
 {id:'fici',hard:true,ad:'Meşe fıçı',tier:2,base:160,need:{kereste:3,demir:1,tutkal:1},sheet:'#a0703c',wood:true,shape:ci(0.2),build:ficiFb,after:['tabure',1],
  steps:[T('Alt ve üst kapağı kes'),{t:'strips',saw:true,part:'cita',ad:'Yan çıtaları testereyle kes',n:6,W:0.36,L:0.42},Rb('zimpara','Çıtaları rendele'),Y('yapistir','Çıtaları kapağa tutkalla',{n:8}),Hd('Kalıpta sıkıştır'),{t:'forge',band:1,ad:'Demir şeridi ocakta kızdır'},{t:'hammer',kind:'dent',hits:1,at:'band',ad:'Şeridi örste döv',pts:[[0,-0.18],[0,-0.09],[0,0],[0,0.09],[0,0.18]]},{t:'bend',full:1,n:2,ad:'Şeritleri çember şeklinde bük'},{t:'mount',ad:'Çemberleri fıçıya geçir'},{t:'hammer',kind:'rivet',hits:2,ad:'Çemberleri çivi çakarak sabitle',pts:ring(6,0.125)},Rb('cila','Yağla'),D]},
 {id:'hancer',hard:true,ad:'Hançer',tier:3,base:180,need:{celik:1,kereste:1,deri:1},sheet:'#b8bec6',wood:true,shape:rr(0.07,0.36),build:hancerFb,after:['bicak',1],
  steps:[T('Çeliği kes'),{t:'forge',ad:'Ocakta körükle kızdır'},{t:'hammer',kind:'dent',hits:2,ad:'Namluyu örste döv',pts:[[0,-0.14],[0,-0.07],[0,0],[0,0.07]]},{t:'dip',ad:'Suya daldır'},Rb('zimpara','Ağzı bile'),T('Ahşap kabzayı kes',{part:'sap',n:1,shape:rr(0.06,0.16),at:[-0.45,0],col:'#5a3519',wood:true}),A('sap','Kabzayı geçir',[[0,0.16]]),Y('dik','Deri şeridi sar',{pts:[[0,0.11],[0,0.14],[0,0.17],[0,0.2]]}),Rb('parlat','Namluyu parlat'),D]},
 {id:'kupa',cut:'kn',ad:'Seramik kupa',tier:1,base:70,need:{camur:1},sheet:'#d9c8b0',wood:true,shape:ci(0.16),build:kupaFb,craft:hex=>{const r=kupaFb(hex);r.kulp=r.g.children[1];r.kulp.visible=false;return r},after:['comlek',1],
  steps:[T('Kil tabanı kes'),{t:'spin',ad:'Çarkta gövdeyi çek'},{t:'coil',ad:'Kilden kulp yuvarla ve tak'},{t:'rub',k:'torch',ad:'Pürmüzle fırınla'},Rb('cila','Sır sür'),D]}];
 NP3.forEach(p=>PRODS.push(p))}

/* ---------- Üst kat şaheserleri (Kademe 5+, sadece üst katta yapılır) ---------- */
MATS.sedef={ad:'Sedef',g:'Ham madde',mk:()=>{const g=new THREE.Group(),m=M('#e9eef0',0.25);[[0,0,0.07],[0.06,0.03,0.05],[-0.05,-0.03,0.045]].forEach(([x,z,r])=>{const o=put(g,Cy(r,r*1.1,0.012,7),m,x,0.008,z);o.scale.z=0.7});put(g,Cy(0.03,0.03,0.003,7),M('#b9d4e0',0.2),0,0.016,0);return g}};
MATS.gumus={ad:'Gümüş külçe',g:'Ham madde',mk:()=>{const g=new THREE.Group();put(g,B(0.22,0.05,0.11),M('#c8ccd2',0.25),0,0.025,0);put(g,B(0.17,0.03,0.07),M('#dde1e6',0.2),0,0.065,0);return g}};
/* şekiller (yatay düzlemde; y ekseni sahnede -z olur) */

const lutShape=()=>{const s=new THREE.Shape();s.moveTo(0,0.21);s.bezierCurveTo(0.12,0.2,0.18,0.08,0.17,-0.04);s.bezierCurveTo(0.16,-0.16,0.08,-0.22,0,-0.22);s.bezierCurveTo(-0.08,-0.22,-0.16,-0.16,-0.17,-0.04);s.bezierCurveTo(-0.18,0.08,-0.12,0.2,0,0.21);return s};
/* geçici modeller: gerçek .glb gelince glbProd ile değişir */
function baglamaModel(hex){const g=new THREE.Group(),um=M(hex||'#7a4524',0.55),dk=M('#3a2213',0.6),lt=M('#d9b98a',0.6),st=M('#e8e2d0',0.3);
 const b=put(g,new THREE.SphereGeometry(0.17,14,10,0,Math.PI*2,0,Math.PI/2),um,0,0.0,0.02);b.rotation.x=Math.PI;b.scale.set(1,0.55,1.25);b.position.y=0.095;
 for(let i=-3;i<=3;i++){const r=put(g,B(0.004,0.002,0.4),dk,i*0.045,0.012+0.06*Math.cos(i*0.4),0.02);r.visible=false}
 const kp=put(g,Cy(1,1,0.008,28),lt,0,0.098,0.02);kp.scale.set(0.165,1,0.205);
 put(g,Cy(0.025,0.025,0.01,14),dk,0,0.103,-0.04);
 put(g,B(0.05,0.03,0.42),um,0,0.095,-0.4);put(g,B(0.052,0.006,0.4),dk,0,0.111,-0.4);
 for(let i=0;i<9;i++)put(g,B(0.054,0.004,0.004),st,0,0.115,-0.24-i*0.04);
 const hd=put(g,B(0.06,0.035,0.16),um,0,0.08,-0.67);hd.rotation.x=0.35;
 [-1,1].forEach(sx=>{for(let i=0;i<3;i++){const p=put(g,Cy(0.008,0.008,0.05,6),dk,sx*0.05,0.075,-0.62-i*0.045);p.rotation.z=Math.PI/2}});
 put(g,B(0.06,0.012,0.012),dk,0,0.104,0.15);
 for(let i=-1;i<=1;i++)put(g,B(0.002,0.002,0.82),st,i*0.012,0.118,-0.27);
 g.scale.setScalar(0.82);return {g,um}}
function sandikModel(hex){const g=new THREE.Group(),um=M(hex||'#5e3418',0.5),dk=M('#3a1f0f',0.55),sd=M('#eef3f4',0.2),br=M('#c9a23a',0.3);
 put(g,B(0.46,0.17,0.3),um,0,0.085,0);put(g,B(0.48,0.02,0.32),dk,0,0.01,0);
 const ld=put(g,B(0.48,0.05,0.32),um,0,0.195,0);
 [[-0.14,-0.07],[0.14,-0.07],[-0.14,0.07],[0.14,0.07],[0,0]].forEach(([x,z],i)=>{const o=put(g,Cy(i===4?0.045:0.028,i===4?0.045:0.028,0.006,i===4?8:6),sd,x,0.222,z);o.rotation.y=0.4});
 [[-0.2,0],[0.2,0]].forEach(([x])=>put(g,B(0.02,0.005,0.3),br,x,0.223,0));
 put(g,B(0.05,0.06,0.012),br,0,0.17,0.157);put(g,B(0.47,0.012,0.012),sd,0,0.13,0.152);
 return {g,um}}
{const T=(ad,o)=>Object.assign({t:'trace',ad},o||{}),Rb=(k,ad)=>({t:'rub',k,ad}),D={t:'design'},Y=(k,ad,o)=>Object.assign({t:'rhythm',k,ad},o||{}),A=(part,ad,slots)=>({t:'asm',part,ad,slots,pose:'flat'}),Hd=ad=>({t:'hold',ad}),rr=(w,h)=>()=>rrect(w,h,Math.min(w,h)*0.25);
PRODS.push(
{id:'baglama',ust:1,hard:true,ad:'Bağlama',tier:5,base:900,need:{kereste:3,iplik:2,boynuz:1},sheet:'#b07a48',wood:true,shape:lutShape,build:baglamaModel,vrot:[1.25,0,0],
 steps:[T('Tekne dilimlerini kes'),{t:'chisel',ad:'Tekneyi içten oy',c:[0,0.02],r:[0.12,0.15]},Y('yapistir','Dilimleri tutkalla',{pts:[[-0.12,-0.1],[0.12,-0.1],[-0.15,0.05],[0.15,0.05],[0,0.2]]}),Hd('Tekneyi kalıpta sıkıştır'),{t:'plane',ad:'Tekneyi rendele',n:5},Rb('zimpara','Tekneyi zımparala'),
  T('Göğüs kapağını kes',{part:'kapak',n:1,shape:()=>ellShape(0.15,0.19),at:[-0.45,0],col:'#d9b98a',wood:true}),A('kapak','Kapağı tekneye oturt',[[0,0.02]]),Y('yapistir','Kapak kenarını yapıştır',{n:8,sc:0.85}),{t:'drill',ad:'Ses deliğini aç',pts:[[0,-0.06]]},
  T('Sapı kes',{part:'sap',n:1,shape:rr(0.05,0.4),at:[-0.45,0],col:'#7a4524',wood:true}),A('sap','Sapı gövdeye tak',[[0,-0.39]]),{t:'drill',ad:'Burgu deliklerini aç',pts:[[-0.03,-0.56],[0.03,-0.56],[-0.03,-0.6],[0.03,-0.6]]},
  Y('dik','Perdeleri bağla',{pts:[[0,-0.26],[0,-0.3],[0,-0.34],[0,-0.38],[0,-0.42],[0,-0.46],[0,-0.5]]}),{t:'lace',ad:'Telleri geçir',pairs:true,pts:[[-0.018,0.15],[-0.018,-0.58],[-0.006,0.15],[-0.006,-0.58],[0.006,0.15],[0.006,-0.58],[0.018,0.15],[0.018,-0.58]]},Rb('cila','Cila çek'),Rb('parlat','Son parlatma'),{t:'akort',ad:'Telleri akort et',notes:[['La',220],['Re',293.66],['Sol',392],['La',440]],x:[-0.018,-0.006,0.006,0.018],pegs:[[-0.035,-0.575],[-0.035,-0.62],[0.035,-0.575],[0.035,-0.62]]},D]},
{id:'sandik',ust:1,hard:true,ad:'Sedef kakma sandık',tier:5,base:1200,need:{kereste:3,sedef:2,tutkal:1,balmumu:1},sheet:'#8a5530',wood:true,shape:()=>rrect(0.5,0.34,0.02),build:sandikModel,
 steps:[T('Alt paneli (tabanı) kes'),{t:'plane',ad:'Tahtaları rendele',n:5},T('Yan tahtaları kes',{part:'yan',n:4,shape:i=>i<2?rrect(0.5,0.04,0.008):rrect(0.04,0.3,0.008),at:[-0.45,0],col:'#3a2416',wood:true}),A('yan','Yanları kutuya diz',[[0,-0.15],[0,0.15],[-0.23,0],[0.23,0]]),
  Y('yapistir','Köşeleri tutkalla',{pts:[[-0.23,-0.15],[0.23,-0.15],[-0.23,0.15],[0.23,0.15]]}),{t:'hammer',kind:'nail',hits:1,ad:'Köşelere kavela çak',pts:[[-0.23,-0.15],[0.23,-0.15],[-0.23,0.15],[0.23,0.15]]},Hd('Kutuyu mengenede sık'),
  T('Pirinç kaplı kapağı kes',{part:'kapak',n:1,shape:()=>rrect(0.5,0.34,0.02),at:[-0.45,0],col:'#a8822a',metal:true}),Object.assign(A('kapak','Kapağı kutunun üstüne oturt',[[0,0]]),{lift:0.037}),{t:'screw',ad:'Kapak menteşelerini vidala',pts:[[-0.14,-0.15],[0.14,-0.15]]},
  T('Yeşil mermer levhaları kes',{part:'levha',n:4,shape:()=>rrect(0.097,0.28,0.008),at:[-0.45,0],col:'#1f5a36'}),A('levha','Levhaları kapağa eşit aralıkla diz',[[-0.1815,0],[-0.0605,0],[0.0605,0],[0.1815,0]]),
  T('Pirinç kuşakları kes',{part:'kusak',n:3,shape:()=>rrect(0.024,0.34,0.004),at:[-0.45,0],col:'#d9b04a',metal:true}),A('kusak','Kuşakları levha aralarına yerleştir',[[-0.121,0],[0,0],[0.121,0]]),{t:'hammer',kind:'rivet',hits:1,ad:'Kuşak uçlarını perçinle',pts:[[-0.121,-0.155],[0,-0.155],[0.121,-0.155],[-0.121,0.155],[0,0.155],[0.121,0.155]]},
  {t:'kakma',ad:'Levhalara sedef kak',slots:[{p:[-0.1815,0],k:'d',s:0.8},{p:[-0.0605,0],k:'c',s:0.7},{p:[0.0605,0],k:'c',s:0.7},{p:[0.1815,0],k:'d',s:0.8}]},
  T('Pirinç kilit rozetini kes',{part:'rozet',n:1,shape:()=>circleShape(0.035),at:[0.42,0.24],col:'#c9a23a',metal:true}),A('rozet','Kilit rozetini ön yüze tak',[[0,0.152]]),{t:'hammer',kind:'nail',hits:1,ad:'Rozet çivilerini çak',pts:[[-0.028,0.152],[0.028,0.152]]},
  Rb('cila','Balmumu cila sür'),Rb('parlat','Sedefleri parlat'),D]}
);}

/* ---------- Nargile ve işlemeli tabanca ---------- */
const RS=1.4,R2=(x,z)=>[x*RS,z*RS],polyS=P=>{const s=new THREE.Shape();s.moveTo(P[0][0],P[0][1]);P.slice(1).forEach(q=>s.lineTo(q[0],q[1]));s.lineTo(P[0][0],P[0][1]);return s},rvT=([x,y])=>[(x-0.07)*RS,(y+0.03)*RS];
/* tabanca parçaları (tezgâha yan yatmış, namlu sağa): gövde plakası, namlu çubuğu, top (3B silindir), ceviz kabza */
const revShape=()=>polyS([[0.30,0.075],[0.30,0.035],[0.04,0.035],[0.04,0.0],[0.0,-0.015],[-0.02,-0.005],[-0.05,-0.02],[-0.06,-0.03],[-0.10,-0.15],[-0.16,-0.14],[-0.14,0.03],[-0.11,0.085],[-0.06,0.095],[0.0,0.075]].map(rvT));
const frameShape=()=>polyS([[0.05,0.08],[0.05,0.03],[0.04,0.0],[0.0,-0.015],[-0.02,-0.005],[-0.05,-0.02],[-0.06,-0.03],[-0.10,-0.15],[-0.16,-0.14],[-0.14,0.03],[-0.11,0.085],[-0.06,0.095],[0.0,0.085]].map(rvT));
const RVG=[[-0.065,-0.03],[-0.103,-0.14],[-0.152,-0.132],[-0.135,0.025],[-0.11,0.055],[-0.075,0.04]].map(rvT),RVGC=[RVG.reduce((a,q)=>a+q[0],0)/RVG.length,RVG.reduce((a,q)=>a+q[1],0)/RVG.length];
const gripShape=()=>polyS(RVG.map(q=>[q[0]-RVGC[0],q[1]-RVGC[1]]));
const RV={bar:[(0.175-0.07)*RS,-(0.055+0.03)*RS],barL:0.25*RS,barH:0.04*RS,cyl:[-0.07*RS,-(0.045+0.03)*RS],cylR:0.04*RS,cylL:0.085*RS,grip:[RVGC[0],-RVGC[1]],jx:(0.05-0.07)*RS,mz:(0.30-0.07)*RS};
/* top: yan yatmış 3B silindir; dönen kısım userData.rotor */
function revCyl(){const g=new THREE.Group(),ro=new THREE.Group(),r=RV.cylR,l=RV.cylL,st=M('#5d636b',0.3);st.metalness=0.55;g.add(ro);ro.rotation.z=0;
 const b=new THREE.Mesh(Cy(r,r,l,20),st);b.rotation.z=Math.PI/2;b.castShadow=true;ro.add(b);
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2+Math.PI/6,f=new THREE.Mesh(B(l*0.7,0.006,0.012),M('#2c3036',0.4));f.position.set(0,Math.cos(a)*r*0.97,Math.sin(a)*r*0.97);f.rotation.x=-a;ro.add(f);const h=new THREE.Mesh(Cy(r*0.2,r*0.2,0.004,10),M('#14161a',0.6));h.rotation.z=Math.PI/2;h.position.set(l/2+0.001,Math.cos(a-Math.PI/6)*r*0.58,Math.sin(a-Math.PI/6)*r*0.58);ro.add(h)}
 const ax=new THREE.Mesh(Cy(r*0.18,r*0.18,l*1.15,8),M('#c9c4b8',0.3));ax.rotation.z=Math.PI/2;g.add(ax);g.userData.rotor=ro;g.userData.sh=rrect(l,r*2,0.01);return g}
/* geçici modeller (glb yüklenince yerlerine model gelir) */
function nargileModel(hex){const g=new THREE.Group(),gl=new THREE.MeshStandardMaterial({color:hex||'#3f7f9a',transparent:true,opacity:0.6,roughness:0.15}),cu=M('#b8733a',0.35),cl=M('#a4532e',0.8);
 const lt=new THREE.LatheGeometry([[0,0],[0.09,0.005],[0.13,0.06],[0.12,0.13],[0.05,0.19],[0.035,0.22]].map(q=>new THREE.Vector2(q[0],q[1])),20);put(g,lt,gl,0,0,0);
 put(g,Cy(0.018,0.022,0.3,10),cu,0,0.36,0);put(g,Cy(0.09,0.09,0.012,18),cu,0,0.47,0);put(g,Cy(0.045,0.03,0.05,12),cl,0,0.5,0);
 hkHose(g,V(-0.08,0.15,0.06),1);return {g,um:gl}}
function tabancaModel(hex){const g=new THREE.Group(),st=M('#6a7078',0.3),wd=M(hex&&hex!=='#596068'?hex:'#5a3420',0.6);const b=flat(revShape(),0.02,st);b.position.y=0.01;g.add(b);
 const gr=flat(gripShape(),0.012,wd);gr.position.set(RV.grip[0],0.022,RV.grip[1]);g.add(gr);const c=revCyl();c.position.set(RV.cyl[0],0.02+RV.cylR*0.55,RV.cyl[1]);g.add(c);return {g,um:wd}}
/* nargile hortumu + marpuç (model ölçeğinde s=1 için metre) */
function hkHose(par,a,s){const P=[a,a.clone().add(V(-0.05*s,-0.02*s,0.05*s)),a.clone().add(V(-0.11*s,-0.1*s,0.09*s)),a.clone().add(V(-0.13*s,-a.y+0.012*s,0.02*s)),a.clone().add(V(-0.07*s,-a.y+0.012*s,-0.08*s)),a.clone().add(V(0.01*s,-a.y+0.012*s,-0.11*s))];
 const cv=new THREE.CatmullRomCurve3(P),h=new THREE.Mesh(new THREE.TubeGeometry(cv,48,0.009*s,8,false),M('#5a2e1a',0.85));h.castShadow=true;par.add(h);
 for(let i=1;i<12;i++){const q=cv.getPointAt(i/12),tg=cv.getTangentAt(i/12),r=new THREE.Mesh(new THREE.TorusGeometry(0.0095*s,0.0022*s,5,10),M('#c9a23a',0.35));r.position.copy(q);r.lookAt(q.clone().add(tg));par.add(r)}
 const e=cv.getPointAt(1),t=cv.getTangentAt(1),mp=new THREE.Group();mp.position.copy(e);mp.lookAt(e.clone().add(t));par.add(mp);
 const a1=new THREE.Mesh(Cy(0.011*s,0.011*s,0.03*s,10),M('#c9a23a',0.3));a1.rotation.x=Math.PI/2;a1.position.z=0.015*s;mp.add(a1);
 const a2=new THREE.Mesh(Cy(0.009*s,0.006*s,0.06*s,10),M('#3a2213',0.5));a2.rotation.x=Math.PI/2;a2.position.z=0.06*s;mp.add(a2);
 const a3=new THREE.Mesh(Cy(0.005*s,0.004*s,0.015*s,8),M('#e8e2d0',0.3));a3.rotation.x=Math.PI/2;a3.position.z=0.097*s;mp.add(a3)}
/* nargile parçaları glb'den ayrıştırılır: şişe (cam + süs taşları), gövde (boyun, boru, hortum ağzı), tabla, lüle; hortum çizilir */
/* nargile glb'si oyunun model yükleyicisinde malzemeye göre birleştiriliyor; parçalara ayırmak için ham hali ayrıca yüklenir */
let HKRAW=null;setTimeout(function hkLoad(){if(!THREE.GLTFLoader){setTimeout(hkLoad,1500);return}new THREE.GLTFLoader().load(AU('models/m_nargile.glb'),g=>{HKRAW=g},undefined,()=>{})},2500);
function nargileFull(hex){const g=new THREE.Group();let um=null;['sise','govde','tabla','lule','hortum'].forEach(k=>{const r=hkPiece(k,hex,HKS);g.add(r.g);if(k==='sise')um=r.um});return {g,um}}
const HKS=0.42/2.75,HKY=y=>(y+1.62)*HKS;
function hkMat(b,hex){const glass=new THREE.MeshStandardMaterial({color:hex||'#3f7f9a',transparent:true,opacity:0.55,roughness:0.12,metalness:0.1,side:THREE.DoubleSide,depthWrite:false}),cu=M('#b8733a',0.3),gd=M('#d9a83a',0.3),cl=M('#a4532e',0.85);cu.metalness=0.5;gd.metalness=0.6;
 return b.min.y<-1.5?glass:b.max.y<-0.45?gd:b.max.x<-0.5&&b.min.z>0.5?cu:b.min.y>=2.5?cl:cu}
function hkKey(b){return b.min.y<-1.5||b.max.y<-0.45?'sise':b.min.y>=2.5?'lule':b.min.y>2.2?'tabla':'govde'}
function hkPiece(key,hex,sc){const g=new THREE.Group(),inn=new THREE.Group();inn.scale.setScalar(sc);inn.position.y=1.62*sc;g.add(inn);let um=null;const src=HKRAW;
 if(src){src.scene.updateMatrixWorld(true);src.scene.traverse(o=>{if(!o.isMesh)return;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);if(hkKey(b)!==key)return;const mt=hkMat(b,hex),m=new THREE.Mesh(o.geometry,mt);m.applyMatrix4(o.matrixWorld);m.castShadow=true;inn.add(m);if(key==='sise'&&mt.transparent)um=mt})}
 else{const cu=M('#b8733a',0.35);if(key==='sise'){um=new THREE.MeshStandardMaterial({color:hex||'#3f7f9a',transparent:true,opacity:0.6,roughness:0.15});put(inn,new THREE.SphereGeometry(1.2,18,14),um,0,-0.4,0)}if(key==='govde')put(inn,Cy(0.18,0.22,1.7,10),cu,0,1.5,0);if(key==='tabla')put(inn,Cy(0.9,0.9,0.1,18),cu,0,2.4,0);if(key==='lule')put(inn,Cy(0.45,0.3,0.6,12),M('#a4532e',0.85),0,2.85,0)}
 if(key==='hortum')hkHose(inn,V(-1.08,-0.12,1.08),10.5);
 if(key==='lule'){[[0,0],[0.14,0.08],[-0.12,0.1],[0.02,-0.15]].forEach(([x,z])=>{const k=new THREE.Mesh(B(0.16,0.09,0.16),new THREE.MeshStandardMaterial({color:'#2a1a14',emissive:'#ff5a1a',emissiveIntensity:0.9,roughness:0.9}));k.position.set(x+0.05,3.32,z-0.08);k.rotation.y=x*7;inn.add(k)})}
 return {g,um:um||M(hex||'#3f7f9a',0.3)}}
/* glb nargile: renksiz geliyor; cam, bakır, lüle, süs taşları boyanır, hortum/marpuç ve kor eklenir */
function hkPost(g,hex){const m=g.children[0];if(!m)return;const glass=new THREE.MeshStandardMaterial({color:hex||'#3f7f9a',transparent:true,opacity:0.55,roughness:0.12,metalness:0.1,side:THREE.DoubleSide,depthWrite:false}),cu=M('#b8733a',0.3),gd=M('#d9a83a',0.3),cl=M('#a4532e',0.85);cu.metalness=0.5;gd.metalness=0.6;
 m.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(m.matrixWorld).invert();m.traverse(o=>{if(!o.isMesh)return;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
  if(b.min.y<-1.5)o.material=glass;else if(b.max.y<-0.45)o.material=gd;else if(b.max.x<-0.5&&b.min.z>0.5)o.material=cu;else if(b.min.y>=2.5)o.material=cl;else o.material=cu;o.castShadow=true});
 hkHose(m,V(-1.08,-0.12,1.08),10.5);
 [[0,0],[0.14,0.08],[-0.12,0.1],[0.02,-0.15]].forEach(([x,z])=>{const k=new THREE.Mesh(B(0.16,0.09,0.16),new THREE.MeshStandardMaterial({color:'#2a1a14',emissive:'#ff5a1a',emissiveIntensity:0.9,roughness:0.9}));k.position.set(x+0.05,3.32,z-0.08);k.rotation.y=x*7;m.add(k)})}
{const T=(ad,o)=>Object.assign({t:'trace',ad},o||{}),Rb=(k,ad)=>({t:'rub',k,ad}),D={t:'design'},Y=(k,ad,o)=>Object.assign({t:'rhythm',k,ad},o||{}),A=(part,ad,slots)=>({t:'asm',part,ad,slots,pose:'flat'}),ci=r=>()=>circleShape(r);
PRODS.push(
{id:'nargile',ust:1,hard:true,ad:'Nargile',tier:5,base:1100,need:{cam:2,bakir:2,deri:1,kil:1},sheet:'#3f7f9a',shape:ci(0.2),build:nargileFull,craft:hex=>hkPiece('sise',hex,HKS/1.6),
 steps:[T('Cam parçasını kes',{glass:true}),T('Bakır gövde levhasını kes',{part:'govde',n:1,shape:()=>rrect(0.08,0.3,0.01),at:[-0.42,0],col:'#b8733a',metal:true}),T('Bakır tablayı kes',{part:'tabla',n:1,shape:ci(0.1),at:[-0.42,0],col:'#c98a4a',metal:true}),
  T('Lüleyi kilden kes',{part:'lule',n:1,shape:ci(0.05),at:[-0.38,0.24],col:'#a4532e',keep:true}),{t:'drill',ad:'Lüleye hava deliklerini aç',hy:0.013,pts:[[-0.38,0.24],[-0.358,0.24],[-0.402,0.24],[-0.38,0.218],[-0.38,0.262]]},
  Rb('torch','Camı pürmüzle ısıt'),{t:'blow',ad:'Camı üfleyerek şişir',n:8},Rb('sekil','Boynu yukarı doğru biçimlendir'),
  {t:'asm',part:'govde',mk:'govde',ad:'Gövdeyi şişenin ağzına tak',slots:[[0,0]],oy:HKY(0.69)},{t:'asm',part:'tabla',mk:'tabla',ad:'Tablayı gövdeye geçir',slots:[[0,0]],oy:HKY(2.53)},
  {t:'asm',part:'lule',mk:'lule',ad:'Lüleyi tablaya oturt',slots:[[0,0]],oy:HKY(3.27)},{t:'asm',part:'hortum',mk:'hortum',ad:'Hortumu hortum ağzına bağla',slots:[[0,0]],oy:HKY(-0.12),oc:[-1.08*HKS,1.08*HKS]},
  Rb('parlat','Bakırı parlat'),{t:'cekis',ad:'Çekiş kontrolü'},D]},
{id:'tabanca',ust:1,hard:true,ad:'İşlemeli tabanca',tier:5,base:1500,need:{celik:2,demir:1,kereste:1,sedef:1},sheet:'#596068',shape:frameShape,build:tabancaModel,vrot:[1.35,0,0],
 steps:[T('Çelik gövde plakasını kes',{metal:true,solid:{d:0.024,bv:0.006,steel:1,det:'rev'}}),T('Namlu çubuğunu kes',{part:'namlu',n:1,shape:()=>rrect(RV.barL,RV.barH,0.006),at:[0.1,0.3],col:'#7a8088',metal:true,solid:{round:1,steel:1}}),
  {t:'forge',part:'namlu',ad:'Namluyu ocakta kızdır'},{t:'dip',part:'namlu',ad:'Namluya su verip sertleştir'},A('namlu','Namluyu gövdeye hizala',[RV.bar]),
  {t:'path',ad:'Namlu eklemini lehimle',paths:[[0,1,2,3,4].map(i=>[RV.jx,RV.bar[1]-RV.barH/2+i*RV.barH/4])]},{t:'drill',ad:'Namlu kanalını aç',pts:[[RV.mz-0.012,RV.bar[1]]]},
  T('Top için çelik diski kes',{part:'top',n:1,shape:()=>circleShape(RV.cylR),at:[0.3,0.3],col:'#5d636b',metal:true,keep:true}),
  {t:'drill',ad:'Topa altı yuva aç',hy:0.013,pts:[0,1,2,3,4,5].map(i=>[0.3+Math.cos(i*Math.PI/3)*RV.cylR*0.58,0.3+Math.sin(i*Math.PI/3)*RV.cylR*0.58])},
  Object.assign(A('top','Topu gövdedeki yuvasına tak',[RV.cyl]),{cyl:1}),
  T('Ceviz kabzayı kes',{part:'kabza',n:1,shape:gripShape,at:[0.3,0.3],col:'#5a3420',wood:true,solid:{d:0.014,bv:0.007,walnut:1}}),Object.assign(A('kabza','Kabzayı tutamağın üstüne oturt',[RV.grip]),{lift:0.026}),{t:'screw',ad:'Kabza vidalarını sık',pts:[[RV.grip[0]+0.01,RV.grip[1]-0.06],[RV.grip[0]-0.01,RV.grip[1]+0.07]]},
  {t:'kakma',ad:'Kabzaya sedef kak',slots:[{p:[RV.grip[0],RV.grip[1]+0.005],k:'c',s:0.75},{p:[RV.grip[0]+0.012,RV.grip[1]-0.075],k:'d',s:0.6,r:1.2},{p:[RV.grip[0]-0.018,RV.grip[1]+0.085],k:'d',s:0.6,r:-1.9}]},
  {t:'path',grav:1,ad:'Namluya gravür işle',paths:[[0,1,2,3,4,5,6,7,8,9].map(i=>[RV.jx+0.03+i*0.028,RV.bar[1]+Math.sin(i*0.9)*0.01])]},Rb('parlat','Çeliği parlat'),
  {t:'tetik',ad:'Tetik kontrolü (kuru tetik)'},D]}
);}

/* ---------- Kuş kafesi ve usturlap ---------- */
const KF={R:0.11,H0:0.042,H:0.26};
function brassM(hex){const m=M(hex||'#a07a28',0.3);m.metalness=0.6;return m}
function kfPart(key,hex,sc){const g=new THREE.Group(),R=KF.R,H0=KF.H0,H=KF.H,bm=brassM(hex&&hex!=='#b58a2e'?hex:'#a07a28');let um=bm;
 if(key==='taban'){const b=put(g,Cy(R+0.02,R+0.025,0.03,28),M('#3e2112',0.5),0,0.015,0);b.castShadow=true}
 if(key==='tel'){const bars=[];for(let i=0;i<16;i++){const a=i/16*Math.PI*2,x=Math.cos(a)*R,z=Math.sin(a)*R;const b=put(g,Cy(0.0035,0.0035,H,6),bm,x,H0+H/2,z);b.castShadow=true;b.userData.a=a;bars.push(b)}
  [0.006,H*0.5,H].forEach(h=>{const r=put(g,new THREE.TorusGeometry(R,0.0042,6,40),bm,0,H0+h,0);r.rotation.x=Math.PI/2});
  const pc=put(g,Cy(0.004,0.004,R*1.9,8),M('#5a3420',0.6),0,H0+0.09,0);pc.rotation.z=Math.PI/2;g.userData.bars=bars}
 if(key==='kubbe'){for(let i=0;i<8;i++){const t=put(g,new THREE.TorusGeometry(R,0.0035,6,24,Math.PI),bm,0,H0+H,0);t.rotation.y=i*Math.PI/8}
  put(g,new THREE.SphereGeometry(0.014,10,8),bm,0,H0+H+R+0.006,0);const hk=put(g,new THREE.TorusGeometry(0.018,0.004,6,16),bm,0,H0+H+R+0.035,0);hk.castShadow=true}
 if(key==='kapi'){const d=new THREE.Group();d.position.set(0,H0,R+0.004);g.add(d);const fm=brassM('#8a6420');[[0,0.005,0.07,0.006],[0,0.115,0.07,0.006]].forEach(q=>put(d,B(q[2],q[3],0.006),fm,q[0],q[1],0));[-0.035,0.035].forEach(x=>put(d,B(0.006,0.116,0.006),fm,x,0.06,0));[-0.012,0.012].forEach(x=>put(d,Cy(0.0025,0.0025,0.11,5),fm,x,0.06,0));put(d,new THREE.TorusGeometry(0.008,0.002,5,10),fm,0.045,0.06,0)}
 if(key==='kus'){const k=new THREE.Group(),y=M('#f2c84b',0.6),bo=put(k,new THREE.SphereGeometry(0.02,10,8),y,0,0,0);bo.scale.set(1.25,1,1);put(k,new THREE.SphereGeometry(0.013,10,8),y,0.022,0.013,0);const bk=put(k,new THREE.ConeGeometry(0.005,0.012,6),M('#e07a2a',0.5),0.038,0.012,0);bk.rotation.z=-Math.PI/2;
  [-1,1].forEach(sd=>put(k,new THREE.SphereGeometry(0.0028,6,5),M('#1a1a1a',0.4),0.03,0.018,sd*0.007));const tl=put(k,B(0.025,0.004,0.014),M('#d9a83a',0.6),-0.028,0.005,0);tl.rotation.z=0.4;k.position.set(0,H0+0.112,0);g.add(k);g.userData.bird=k}
 g.scale.setScalar(sc||1);return {g,um}}
function kafesModel(hex){const g=new THREE.Group();let um=null;['taban','tel','kubbe','kapi','kus'].forEach(k=>{const r=kfPart(k,hex,1);g.add(r.g);if(k==='tel')um=r.um});return {g,um}}
/* usturlap: ağ (rete) — çember, kollar, burç halkası ve yıldız işaretçileri */
function reteGroup(hex){const g=new THREE.Group(),inn=new THREE.Group();inn.rotation.x=-Math.PI/2;g.add(inn);const bm=brassM(hex||'#b8902f'),d=0.004,add=sh=>{const m=new THREE.Mesh(ext(sh,d,0.0012),bm);m.castShadow=true;inn.add(m);return m};
 const ring=(r1,r2,cx,cy)=>{const s=new THREE.Shape();s.absarc(cx||0,cy||0,r2,0,Math.PI*2,false);const h=new THREE.Path();h.absarc(cx||0,cy||0,r1,0,Math.PI*2,true);s.holes.push(h);return s};
 add(ring(0.101,0.113));add(ring(0.058,0.066,0,0.032));add(circleShape(0.018));
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2+0.3,s=new THREE.Shape(),w=0.004;s.moveTo(Math.cos(a)*0.016-Math.sin(a)*w,Math.sin(a)*0.016+Math.cos(a)*w);s.lineTo(Math.cos(a)*0.104-Math.sin(a)*w,Math.sin(a)*0.104+Math.cos(a)*w);s.lineTo(Math.cos(a)*0.104+Math.sin(a)*w,Math.sin(a)*0.104-Math.cos(a)*w);s.lineTo(Math.cos(a)*0.016+Math.sin(a)*w,Math.sin(a)*0.016-Math.cos(a)*w);add(s)}
 [[0,0.022,1],[1.3,0.012],[2.4,0.012],[3.6,0.012],[4.7,0.012]].forEach(([a,l,main])=>{const s=new THREE.Shape(),r0=0.098,w=main?0.012:0.007;s.moveTo(Math.cos(a)*r0-Math.sin(a)*w,Math.sin(a)*r0+Math.cos(a)*w);s.lineTo(Math.cos(a)*(r0+l+0.012),Math.sin(a)*(r0+l+0.012));s.lineTo(Math.cos(a)*r0+Math.sin(a)*w,Math.sin(a)*r0-Math.cos(a)*w);const m=add(s);if(main){m.material=M('#b8402a',0.4)}});
 g.userData.sh=circleShape(0.113);return g}
function usturlapModel(hex){const g=new THREE.Group(),bm=brassM(hex||'#a07a28');put(g,Cy(0.14,0.14,0.012,40),bm,0,0.006,0).castShadow=true;const rim=put(g,new THREE.TorusGeometry(0.138,0.006,6,40),bm,0,0.012,0);rim.rotation.x=Math.PI/2;
 for(let i=0;i<36;i++){const a=i/36*Math.PI*2,t=put(g,B(i%3?0.008:0.014,0.001,0.0018),M('#3a2a12',0.6),Math.cos(a)*(0.125-(i%3?0:0.003)),0.0125,Math.sin(a)*(0.125-(i%3?0:0.003)));t.rotation.y=-a}
 const c2=put(g,new THREE.TorusGeometry(0.07,0.001,4,40),M('#3a2a12',0.6),0,0.0125,0);c2.rotation.x=Math.PI/2;const rt=reteGroup();rt.position.y=0.013;g.add(rt);
 const al=put(g,B(0.27,0.004,0.018),brassM('#8a6420'),0,0.02,0);al.rotation.y=0.6;put(g,Cy(0.008,0.008,0.012,10),bm,0,0.022,0);
 const th=put(g,Cy(0.03,0.03,0.012,16,1,false,0,Math.PI),bm,0,0.006,-0.138);th.rotation.y=Math.PI/2;const hr=put(g,new THREE.TorusGeometry(0.02,0.004,6,16),bm,0,0.008,-0.18);hr.rotation.x=Math.PI/2;return {g,um:bm}}
{const T=(ad,o)=>Object.assign({t:'trace',ad},o||{}),Rb=(k,ad)=>({t:'rub',k,ad}),D={t:'design'},A=(part,ad,slots)=>({t:'asm',part,ad,slots,pose:'flat'}),ci=r=>()=>circleShape(r),RG=(r,n)=>Array.from({length:n+1},(_,i)=>[Math.cos(i/n*Math.PI*2)*r,Math.sin(i/n*Math.PI*2)*r]);
PRODS.push(
{id:'kafes',ust:1,hard:true,ad:'Süslü kuş kafesi',tier:5,base:1000,need:{pirinc:2,kereste:1,demir:1},sheet:'#b58a2e',shape:ci(0.13),build:kafesModel,mkPart:kfPart,
 steps:[T('Ceviz tabanı kes',{wood:true,solid:{d:0.03,bv:0.006,walnut:1}}),{t:'drill',ad:'Tel yuvalarını aç',pts:RG(0.11,16).slice(0,16).filter((_,i)=>i%2===0)},
  T('Pirinç telleri kes',{part:'tel',n:1,shape:()=>rrect(0.3,0.06,0.004),at:[-0.42,0],col:'#c9a23a',metal:true}),Rb('torch','Telleri tavlayıp yumuşat'),
  {t:'asm',part:'tel',mk:'tel',ad:'Tel gövdeyi tabana dik',slots:[[0,0]],oy:KF.H0+0.006,r:0.115,rest:[0.34,0.06]},{t:'path',ad:'Tel diplerini lehimle',paths:[RG(0.11,16)]},
  {t:'asm',part:'kubbe',mk:'kubbe',ad:'Kubbeyi tellerin üstüne oturt',slots:[[0,0]],oy:KF.H0+KF.H,r:0.115,rest:[0.36,0.08]},
  {t:'asm',part:'kapi',mk:'kapi',ad:'Kapıyı ön yüze tak',slots:[[0,0]],oy:KF.H0+0.06,oc:[0,KF.R],r:0.04,rest:[0.34,0.1]},
  Rb('parlat','Pirinci parlat'),{t:'kafes',ad:'Tel aralığı kontrolü'},D]},
{id:'usturlap',ust:1,hard:true,ad:'Usturlap',tier:5,base:1400,need:{pirinc:3,gumus:1},sheet:'#b58a2e',shape:ci(0.14),build:usturlapModel,vrot:[Math.PI/2,0,0],
 steps:[T('Pirinç ana diski kes',{metal:true,solid:{d:0.01,bv:0.003,brass:1}}),{t:'hammer',kind:'dent',hits:1,ad:'Kenarı dövüp düzelt',pts:[[0.13,0],[-0.13,0],[0,0.13],[0,-0.13]]},
  {t:'path',grav:1,ad:'Derece halkasını kazı',paths:[RG(0.125,24)]},{t:'path',grav:1,ad:'Ufuk çizgilerini kazı',paths:[[[-0.11,0],[-0.06,0],[0,0],[0.06,0],[0.11,0]],RG(0.07,16)]},
  {t:'drill',ad:'Merkez deliğini aç',pts:[[0,0]]},
  T('Ağ (örümcek) levhasını kes',{part:'rete',n:1,shape:ci(0.115),at:[-0.42,0],col:'#c9a23a',metal:true,solid:{fn:()=>reteGroup()}}),Rb('zimpara','Ağın kollarını eğele'),
  Object.assign(A('rete','Ağı diskin üstüne oturt',[[0,0]]),{lift:0.006}),
  T('Gözetleme cetvelini kes',{part:'alid',n:1,shape:()=>rrect(0.27,0.018,0.004),at:[-0.42,0],col:'#b8902f',metal:true,solid:{d:0.004,bv:0.0015,brass:1}}),A('alid','Cetveli merkeze yerleştir',[[0,0,0.6]]),{t:'screw',ad:'Merkez pimini vidala',pts:[[0,0]]},
  T('Askı halkasını kes',{part:'halka',n:1,shape:ci(0.022),at:[0.42,0.24],col:'#c9a23a',metal:true,solid:{d:0.006,bv:0.002,brass:1}}),A('halka','Halkayı tepeye tak',[[0,-0.158]]),
  Rb('parlat','Pirinci parlat'),{t:'nisan',ad:'Kalibrasyon: yıldız nişanı'},D]}
);}

/* ---------- ikonlar ---------- */
const IR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});IR.setSize(96,96);IR.toneMapping=THREE.ACESFilmicToneMapping;IR.toneMappingExposure=1.3;
const IS=new THREE.Scene();IS.add(new THREE.HemisphereLight('#fff2dc','#6a5040',0.8));const il=new THREE.DirectionalLight('#ffffff',0.9);il.position.set(1,2,1.5);IS.add(il);
const IC=new THREE.PerspectiveCamera(28,1,0.01,10);
function snap(obj){IS.add(obj);const bb=new THREE.Box3().setFromObject(obj),sz=bb.getSize(V(0,0,0)),c=bb.getCenter(V(0,0,0)),r=Math.max(sz.x,sz.y,sz.z);
IC.position.set(c.x+r*1.2,c.y+r*1.3,c.z+r*1.9);IC.near=r*0.05;IC.far=r*12;IC.updateProjectionMatrix();IC.lookAt(c);IR.render(IS,IC);const u=IR.domElement.toDataURL();IS.remove(obj);return u}
const ICON={};Object.keys(MATS).forEach(k=>ICON[k]=snap(MATS[k].mk()));
{const BAL={"cuzdan":115,"kemer":115,"ayakkabi":170,"canta":190,"atki":90,"kasik":75,"tabure":130,"sirt":200,"sepet":75,"sabun":60,"comlek":75,"vazo":105,"mum":80,"dugme":85,"yastik":120,"tahta":65,"firca":95,"spor":160,"sapka":100,"boks":180,"basket":170,"gozluk":170,"kalemlik":65,"anahtarlik":80,"saksi":60,"tespih":105,"tepsi":115,"mumset":110,"sise":80,"nazar":65,"cezve":135,"btepsi":115,"bicak":150,"nal":95,"esarp":175,"hali":240,"balkav":100,"terlik":130,"yay":130,"havan":80,"tac":220};PRODS.forEach(p=>{if(BAL[p.id])p.base=BAL[p.id]})}
const icP=p=>{try{ICON[p.id]=snap(p.build(p.sheet,p.styles&&p.styles[0]).g)}catch(e){}};PRODS.forEach(icP);
let icT=0;function iconsRefresh(){PRODS.forEach(icP);try{refresh()}catch(e){}try{vitrinSync()}catch(e){}}
setTimeout(()=>{['backpack','basket','boxing','briefcase','button','cap','pair_of_shoes','sneaker','soap','spoon','stool','sunglasses','basketball','solder'].forEach(n=>glb(n,()=>{clearTimeout(icT);icT=setTimeout(iconsRefresh,500)}))},1500);
setTimeout(()=>{const gB=(n,size,fb,re,o)=>{o=o||{};const b=glbProd(n,size,fb,/(?!)/,o.rx);return (hex,st,k)=>{if(!GLC[n])return fb(hex,st,k);const r=b(hex,st,k);let um=null;r.g.traverse(q=>{if(q.isMesh){const ms=(Array.isArray(q.material)?q.material:[q.material]).map(mt=>{if(!re.test(mt.name)||(o.nat&&(!hex||String(hex).toLowerCase()===String(o.nat).toLowerCase())))return mt;if(!um){um=mt.clone();if(o.noMap)um.map=null;const c=new THREE.Color(hex);if(o.mix!=null)c.lerp(new THREE.Color('#ffffff'),o.mix);um.color.copy(c);um.needsUpdate=true}return um});q.material=ms.length>1?ms:ms[0]}});if(o.post)o.post(r.g,hex);return {g:r.g,um:um||r.um}}};
 const P=id=>PRODS.find(p=>p.id===id),H=Math.PI/2,MB={
  sise:['m_bottle',0.2,/mat5/],balkav:['m_jar',0.2,/mat25|mat24/,{mix:0.25}],tespih:['m_necklace',0.36,/./,{rx:-H}],nal:['m_horseshoe',0.19,/./],
  bicak:['m_knife',0.46,/^Grey$/,{rx:H}],terlik:['m_slippers',0.44,/SlipperMain/],tahta:['m_cboard',0.46,/./,{noMap:true}],mum:['m_candle',0.2,/./,{mix:0.35}],
  btepsi:['m_tray',0.48,/./,{noMap:true}],yastik:['m_pillow',0.46,/./],vazo:['m_vase',0.24,/./],tac:['m_crown',0.34,/blinn1SG/],katana:['m_katana',0.6,/lambert1/,{rx:[H,H,0],mix:0.5,nat:1}],isin:['m_saber',0.5,/^mat5$/,{nat:1}],kalkan:['m_shield',0.42,/LightWood/,{rx:-H}],tencere:['m_pot',0.42,/^Mat$/,{noMap:true}],kupa:['m_mugc',0.2,/^Mat$/,{noMap:true}],balta:['m_axeq',0.46,/Atlas/,{rx:-H,mix:0.5,nat:1}],hancer:['m_dagger',0.4,/Wood/,{rx:-H,nat:1}],fici:['m_barrel',0.3,/Material\.001/],cezve:['m_cezve',0.36,/^Metal$/],baglama:['m_baglama',0.66,/Material\.003/,{mix:0.3,nat:1}],sandik:['m_chest_t',0.5,/(?:)/,{mix:0.35,nat:1}],tabanca:['m_tabanca',0.64,/DarkWood/,{mix:0.2,nat:1}]};
 Object.entries(MB).forEach(([id,a])=>{const p=P(id);if(p){p.build=gB(a[0],a[1],p.build,a[2],a[3]&&a[3].nat?Object.assign({},a[3],{nat:p.sheet}):a[3]);glb(a[0],()=>{clearTimeout(icT);icT=setTimeout(iconsRefresh,500)})}});
 const an=P('anahtarlik');if(an){const fb=an.build;an.build=(hex,st,k)=>{const r=fb(hex,st,k);const src=GLC.m_key;if(src){const m=src.scene.clone();m.rotation.x=-H;m.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(m),s=bb.getSize(V(0,0,0));m.scale.multiplyScalar(0.16/Math.max(s.x,s.z));m.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(m);m.position.set(0.07-(bb.min.x+bb.max.x)/2,-bb.min.y,0.05-(bb.min.z+bb.max.z)/2);r.g.add(m)}return r};glb('m_key',()=>{})}
 glb('saw2',()=>{const w=fitM('saw2',{w:0.3});if(w){const i=TL.sw.children[0];i.children.forEach(c=>c.visible=false);w.position.set(0,-0.004,-0.04);i.add(w)}});glb('m_gcut',()=>{const w=fitM('m_gcut',{rx:Math.PI/2,w:0.2});if(w){w.traverse(o=>{if(o.isMesh){o.material=o.material.clone();if(o.material.name==='blinn3SG'){o.material.color.set('#d4d9dc');o.material.metalness=0.6;o.material.roughness=0.3}else{o.material.color.set('#2f6b8a');o.material.roughness=0.5}}});const i=TL.gc.children[0];i.children.forEach(c=>c.visible=false);w.position.z=0.1;i.add(w)}});glb('axe',()=>{const w=fitM('axe',{rz:Math.PI,h:0.36});if(w){const i=TL.ax.children[0];i.children.forEach(c=>c.visible=false);w.position.y=-0.005;i.add(w)}});
 ['m_glue','m_screw','m_hammer','m_sledge','m_fan','m_torch','m_pipe','m_anvil','m_bellow','m_mulberry','m_crown','m_chest2','m_bucket','m_fici','m_gcut'].forEach(n=>glb(n,()=>{}))},1600);
const img=k=>`<img src="${ICON[k]}" alt="">`;

/* ---------- ışıklar ---------- */
const hemi=new THREE.HemisphereLight('#ffe2b0','#3a2412',0.45);S.add(hemi);
const sun=new THREE.DirectionalLight('#ffcf85',1.5);sun.position.set(1.5,4.5,-9);sun.target.position.set(-0.5,0,1);S.add(sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(LOW?1024:2048,LOW?1024:2048);Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:20});sun.shadow.bias=-0.0008;S.add(sun);
const lamp=new THREE.PointLight('#ffb35c',1.4,8,2);lamp.position.set(0,2.6,0.6);lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);S.add(lamp);
const benchL=new THREE.PointLight('#ffd9a0',0.7,4,2);benchL.position.set(0.6,2.2,1.5);S.add(benchL);
const iL1=new THREE.PointLight('#ffc080',1.7,16,2);iL1.position.set(OI,3.7,0.6);iL1.shadow.mapSize.set(LOW?512:1024,LOW?512:1024);iL1.shadow.bias=-0.002;S.add(iL1);
const iL2=new THREE.PointLight('#ff7a30',0.9,5,2);iL2.position.set(OI-2.0,1.1,-2.6);S.add(iL2);
const gSun=new THREE.DirectionalLight('#fff0d0',1.35);gSun.position.set(OB-6,10,6);gSun.target.position.set(OB,0,-0.5);S.add(gSun.target);S.add(gSun);
gSun.shadow.mapSize.set(LOW?1024:2048,LOW?1024:2048);Object.assign(gSun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30});gSun.shadow.bias=-0.0006;
const pSun=new THREE.DirectionalLight('#fff0d0',1.3);pSun.position.set(OP-5,10,6);pSun.target.position.set(OP,0,-0.5);S.add(pSun.target);S.add(pSun);pSun.shadow.mapSize.set(LOW?1024:2048,LOW?1024:2048);Object.assign(pSun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:45});pSun.shadow.bias=-0.0006;
const dL=new THREE.PointLight('#ffc888',2.1,16,2);dL.position.set(OD,3.2,1.2);const dL2=new THREE.PointLight('#ffd9a8',0.6,9,1.4);dL2.position.set(OD,3.6,-1.6);S.add(dL2);dL.shadow.mapSize.set(LOW?512:1024,LOW?512:1024);dL.shadow.bias=-0.002;S.add(dL);
const LIGHTS={home:[[sun,1.5],[lamp,1.4],[benchL,0.7],[hemi,0.45]],islik:[[iL1,1.3],[iL2,0.5],[hemi,0.42]],bahce:[[gSun,1.0],[hemi,0.36]],pazar:[[pSun,1.05],[hemi,0.4]],depo:[[dL,1.15],[dL2,0.7],[hemi,0.42]]};
const SHAD={home:[sun],islik:[iL1],bahce:[gSun],pazar:[pSun],depo:[dL]};
const BGS={home:'#2b1d12',islik:'#2a1c12',bahce:'#a9d3e8',pazar:'#b9d6e4',depo:'#2a1c12'};
function setLights(v){const k=(v==='bench'||v==='vitrin')?'home':v;[sun,lamp,benchL,iL1,iL2,gSun,pSun,dL,dL2].forEach(l=>{l.visible=false;l.castShadow=false});LIGHTS[k].forEach(([l,i])=>{l.intensity=i;l.visible=true});SHAD[k].forEach(l=>l.castShadow=true);R.shadowMap.needsUpdate=true;S.background.set(BGS[k]);R.toneMappingExposure=({home:1.3,pazar:1.22,bahce:1.08,islik:1.12,depo:1.12})[k]||1.3}

/* ---------- dükkân ---------- */
const FLPK=[];for(let i=0;i<9;i++)FLPK.push(add(B(0.66,0.05,9),M(i%2?'#7a4a2a':'#6c4024'),-2.64+i*0.66,0,0));
const wallM=M('#9a6a42'),beam=M('#5a3519');
add(B(6,3.4,0.15),wallM,0,1.7,-4);add(B(0.15,3.4,9),wallM,-3,1.7,0);add(B(0.15,3.4,9),wallM,3,1.7,0);
const winM=glow('#ffe6a8');add(B(1.6,1.2,0.05),winM,1.2,2,-3.9).castShadow=false;
[[1.8,0.1,0.15,1.2,2.65],[1.8,0.1,0.15,1.2,1.35],[0.08,1.2,0.12,1.2,2],[1.6,0.08,0.12,1.2,2]].forEach(b=>add(B(b[0],b[1],b[2]),beam,b[3],b[4],-3.88));
const doorM=glow('#f6d38a'),opM=glow('#2f6b5a');add(B(1.2,2.3,0.05),doorM,-1.4,1.15,-3.9).castShadow=false;add(B(0.46,0.2,0.03),opM,-1.4,1.75,-3.84).castShadow=false;
add(B(1.4,0.12,0.18),beam,-1.4,2.36,-3.88);add(B(0.12,2.36,0.18),beam,-2.06,1.18,-3.88);add(B(0.12,2.36,0.18),beam,-0.74,1.18,-3.88);
const shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.7,1.3,5,4,1,true),new THREE.MeshBasicMaterial({color:'#ffd68a',transparent:true,opacity:0.07,depthWrite:false,blending:THREE.AdditiveBlending}));
shaft.position.set(0.6,1.4,-1.6);shaft.rotation.set(1.1,0.785,0);S.add(shaft);
const shelfItems=[()=>shoeModel('#6e3d1f','Bağcıklı'),()=>cuzdanModel('#a3302a'),()=>cantaModel('#2c3e6b','Kısa sap'),()=>kemerModel('#262220'),()=>atkiModel('#a3302a'),()=>shoeModel('#262220','Tokalı')];
const VBD=[],VBDL=[],LSI=[];[-2.7,2.7].forEach((x,si)=>{for(let k=0;k<3;k++){const bd=add(B(0.45,0.06,2.6),M('#6e4122'),x,0.9+k*0.7,-1.4);(x>0?VBD:VBDL).push(bd);
if(x>0)continue;for(let j=0;j<3;j++){const it=shelfItems[(j+k+si*2)%shelfItems.length]();it.g.scale.setScalar(0.85);it.g.position.set(x,0.93+k*0.7,-2.3+j*0.85);it.g.rotation.y=x<0?-1.2:1.2;S.add(it.g);LSI.push([it.g,k,j])}}});

const VIT=new THREE.Group();S.add(VIT);const VSL=[];for(let k=0;k<3;k++)for(let j=0;j<3;j++)VSL.push(V(2.7,0.93+k*0.7,-2.3+j*0.85));
add(B(0.05,0.32,1.0),M('#5a3519'),2.92,2.95,-1.45);
function canTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function kilim(c,w,h){c.fillStyle='#b5533c';c.fillRect(0,0,w,h);c.fillStyle='#f0e2c4';c.fillRect(10,10,w-20,h-20);c.fillStyle='#8e3a2a';c.fillRect(18,18,w-36,h-36);
const n=4,cw=(w-36)/n;for(let i=0;i<n;i++){const cx=18+cw*(i+0.5),cy=h/2;[[cw*0.46,'#f0e2c4'],[cw*0.34,'#2f6b5a'],[cw*0.22,'#e3b24a'],[cw*0.1,'#8e3a2a']].forEach(([r,col])=>{c.fillStyle=col;c.beginPath();c.moveTo(cx,cy-r*1.5);c.lineTo(cx+r,cy);c.lineTo(cx,cy+r*1.5);c.lineTo(cx-r,cy);c.closePath();c.fill()})}
c.fillStyle='#f0e2c4';for(let x=0;x<w;x+=12){c.fillRect(x,2,6,5);c.fillRect(x+6,h-7,6,5)}}
function cini(c,w,h){c.fillStyle='#f6f1e6';c.fillRect(0,0,w,h);const s=h;for(let x=0;x<w;x+=s){c.strokeStyle='#2c5f8a';c.lineWidth=2;c.strokeRect(x+1,1,s-2,s-2);c.fillStyle='#2c5f8a';
for(let k=0;k<4;k++){const a=k*Math.PI/2;c.beginPath();c.ellipse(x+s/2+Math.cos(a)*s*0.2,s/2+Math.sin(a)*s*0.2,s*0.16,s*0.07,a,0,7);c.fill()}c.fillStyle='#b5533c';c.beginPath();c.arc(x+s/2,s/2,s*0.08,0,7);c.fill();
c.fillStyle='#3f8a6e';[[0,0],[s,0],[0,s],[s,s]].forEach(q=>{c.beginPath();c.arc(x+q[0],q[1],s*0.14,0,7);c.fill()})}}
const rugM=new THREE.MeshStandardMaterial({map:canTex(256,160,kilim),roughness:0.95});
const r1=add(new THREE.PlaneGeometry(2.3,1.45),rugM,-0.35,0.03,-1.5);r1.rotation.x=-Math.PI/2;r1.castShadow=false;r1.visible=false;
const ciniM=new THREE.MeshStandardMaterial({map:canTex(512,64,cini),roughness:0.4});
const AWN=new THREE.Group();
function plant(x,y,z,k){put(S,Cy(0.14*k,0.1*k,0.2*k,8),M('#b06a3a'),x,y,z);for(let i=0;i<6;i++){const a=i/6*Math.PI*2,l=put(S,new THREE.ConeGeometry(0.06*k,0.38*k,4),M(i%2?'#4f7a3a':'#5f8a44'),x+Math.cos(a)*0.1*k,y+0.2*k,z+Math.sin(a)*0.1*k);l.rotation.z=Math.cos(a)*0.6;l.rotation.x=-Math.sin(a)*0.6}}
place('plant_white',{x:-0.35,z:-3.45,h:1.0});place('flower_pot2',{x:2.15,z:-3.4,h:0.75,ry:1});const RG0=new THREE.Group();S.add(RG0);place('round_rug',{par:RG0,x:-1.45,y:0.03,z:-2.55,w:1.3});

const DL0=new THREE.Group();S.add(DL0);const SHO0=new THREE.Group();place('light_desk',{par:DL0,x:1.02,y:1.085,z:1.08,h:0.42,ry:-2.4});
const Y=1.085,BC=V(0,Y,1.66);
const CTB=M('#8a5530'),CTT=M('#a8693a');add(B(4.2,1.0,1.3),CTB,0,0.5,1.7);add(B(4.4,0.08,1.42),CTT,0,1.04,1.7);
for(let i=0;i<3;i++)add(B(4.2,0.04,0.02),beam,0,0.25+i*0.28,2.36);
const MATB=M('#3d5a3a'),MATL=M('#577a52'),MATG=new THREE.Group();S.add(MATG);MATG.add(add(B(1.36,0.006,1.0),MATB,0,Y-0.002,1.66));
if(!TEMEL){
for(let i=0;i<7;i++)MATG.add(add(B(0.004,0.008,1.0),MATL,-0.6+i*0.2,Y-0.001,1.66));
for(let i=0;i<5;i++)MATG.add(add(B(1.36,0.008,0.004),MATL,0,Y-0.001,1.26+i*0.2));
}

add(B(0.05,0.02,0.32),M('#c0c4c8'),0.9,Y+0.01,1.25).rotation.y=0.5;
{const bz=1.08;[['#a3302a',-0.6],['#2c3e6b',-0.47],['#c9982a',-0.34]].forEach(([h,x])=>{const o=pot(h);o.scale.setScalar(0.75);o.position.set(x,Y,bz);S.add(o)});
const br=new THREE.Group();put(br,Cy(0.009,0.011,0.2,6),M('#a0703c'),0,0,0);put(br,Cy(0.012,0.012,0.04,6),M('#b8bcc0',0.4),0,0.115,0);put(br,new THREE.ConeGeometry(0.014,0.06,6),M('#3a2a1e'),0,0.165,0);br.rotation.z=Math.PI/2;br.rotation.y=0.3;br.position.set(-0.13,Y+0.014,bz);S.add(br);
const sc=new THREE.Group();[0.35,-0.35].forEach(a=>{const b=put(sc,B(0.022,0.006,0.2),M('#c8ccd0',0.3),0,0,0);b.rotation.y=a;const t=put(sc,new THREE.TorusGeometry(0.028,0.008,5,12),M('#b5533c'),Math.sin(a)*0.12,0,Math.cos(a)*0.12);t.rotation.x=Math.PI/2});sc.position.set(0.14,Y+0.01,bz+0.01);sc.rotation.y=1.25;S.add(sc);place('scissors2',{par:sc,swap:1,w:0.21,rx:Math.PI/2,y:0});
const sp=MATS.iplik.mk();sp.scale.setScalar(0.7);sp.position.set(0.38,Y,bz);S.add(sp);
add(new THREE.SphereGeometry(0.045,8,6),M('#b5533c'),0.54,Y+0.02,bz).scale.y=0.6;[[0.52,0.25],[0.56,-0.25]].forEach(q=>{const n=add(Cy(0.003,0.003,0.07,4),M('#d0d4d8',0.3),q[0],Y+0.06,bz);n.rotation.z=q[1]});
add(B(0.5,0.008,0.045),M('#e3c98a'),-0.36,Y+0.004,2.26);for(let i=0;i<10;i++)add(B(0.004,0.002,0.02),M('#4a3423'),-0.585+i*0.05,Y+0.009,2.25);
const ml=new THREE.Group();put(ml,Cy(0.04,0.04,0.1,8),M('#8a5530'),0,0,0).rotation.z=Math.PI/2;put(ml,Cy(0.011,0.011,0.18,6),M('#5a3519'),0,0,0.11).rotation.x=Math.PI/2;ml.position.set(0.4,Y+0.04,2.25);ml.rotation.y=0.6;S.add(ml);place('m_hammer',{par:ml,swap:1,w:0.3,y:-0.035})}
const cordL=add(new THREE.CylinderGeometry(0.01,0.01,0.6,4),M('#222'),0,2.95,0.6);
const shadeL=add(new THREE.ConeGeometry(0.3,0.25,8,1,true),M('#3b2616'),0,2.55,0.6);shadeL.material.side=THREE.DoubleSide;
const bulbL=add(new THREE.SphereGeometry(0.08,8,6),glow('#ffdd99'),0,2.45,0.6);bulbL.castShadow=false;
const CL0=new THREE.Group();S.add(CL0);[cordL,shadeL,bulbL].forEach(m=>CL0.add(m));
const DN=80,pg=new THREE.BufferGeometry(),pp=new Float32Array(DN*3);
for(let i=0;i<DN;i++){pp[i*3]=-1+Math.random()*3;pp[i*3+1]=0.4+Math.random()*2.6;pp[i*3+2]=-3.5+Math.random()*3.5}
pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
S.add(new THREE.Points(pg,new THREE.PointsMaterial({color:'#ffe3a0',size:0.025,transparent:true,opacity:0.8,blending:THREE.AdditiveBlending,depthWrite:false})));

/* Temel sürümün dükkânı. Doğrama ve konsollar sahne ölçülerinde,
   sarkıt mevcut ampulün çevresinde. Etkileşim grupları korunur. */
if(TEMEL){
 glb('test_dograma',g=>S.add(g.scene.clone()));
 glb('test_raf',g=>{
  for(const side of [-1,1]){
   const rack=g.scene.clone();
   rack.scale.x=side;
   SHO0.add(rack);
  }
  S.add(SHO0);
 });
 glb('test_sarkit',g=>{
  const shade=g.scene.clone();
  shade.position.set(0,2.385,0.6);
  CL0.add(shade);
  CL0.remove(shadeL);
 });

 // Ceviz tahtaların damarları her açılışta aynı kalsın.
 CTT.map=canTex(1024,512,(c,w,h)=>{
  let seed=73;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let j=0;j<4;j++){
   const top=j*h/4;
   c.save();
   c.beginPath();c.rect(0,top,w,h/4);c.clip();
   c.fillStyle=['#d5b693','#ecd6b2','#e1c5a1','#ceae8e'][j];
   c.fillRect(0,top,w,h/4);
   const knot=[290,753,335,690][j];
   for(let i=0;i<66;i++){
    const x=rand()*w*1.6-w*.6,y=top+rand()*128,span=45+rand()*580;
    const bend=rand()*10-5;
    c.beginPath();
    for(let k=0;k<=40;k++){
     const u=x+span*k/40,dy=y-top-64;
     const ripple=dy*1.4*Math.exp(-(((u-knot)/74)**2+(dy/27)**2));
     c.lineTo(u,y+ripple+bend*Math.sin(u/86)+Math.sin(u/32+j));
    }
    c.lineWidth=.6+rand()*2.1;
    c.strokeStyle=i%3?'rgba(88,32,10,.18)':'rgba(255,235,174,.42)';
    c.stroke();
   }
   c.fillStyle='#946441';c.fillRect(0,top,w,1.6);
   c.fillStyle='#ffdfa8';c.fillRect(0,top+2,w,1);
   c.restore();
  }
 });

 // Izgara aynı 0,2 birimlik aralığı kullanır. Tek doku, kesim düzlemini boş bırakır.
 MATB.map=canTex(816,600,(c,w,h)=>{
  c.fillStyle='#9cbdc1';c.fillRect(0,0,w,h);
  c.fillStyle='#e1efdf';
  for(let x=48;x<w;x+=120)c.fillRect(x-1,14,2,h-28);
  for(let y=60;y<h;y+=120)c.fillRect(14,y-1,w-28,2);
  c.strokeStyle='#ffedbe';c.lineWidth=3;c.strokeRect(12,12,w-24,h-24);
  c.setLineDash([7,5]);c.lineWidth=2;c.strokeRect(5,5,w-10,h-10);
  c.fillStyle='#fff4cc';
  for(let x=48;x<w;x+=12){
   const len=(x-48)%60?5:12;
   c.fillRect(x-1,14,2,len);c.fillRect(x-1,h-14-len,2,len);
  }
  for(const x of [30,w-30])for(const y of [30,h-30]){
   c.save();c.translate(x,y);c.rotate(Math.PI/4);
   c.fillRect(-9,-9,18,18);c.fillStyle='#365348';c.fillRect(-4,-4,8,8);
   c.restore();
  }
 });

 // Pencerenin gün saati ve hava durumuna göre değişen rengi dokuyu da boyar.
 winM.map=canTex(512,384,(c,w,h)=>{
  const sky=c.createLinearGradient(0,0,0,295);
  sky.addColorStop(0,'#549bcb');sky.addColorStop(1,'#ffeec6');
  c.fillStyle=sky;c.fillRect(0,0,w,h);
  function oval(x,y,a,b,color){
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill();
  }
  function shape(color,...pts){
   c.fillStyle=color;c.beginPath();
   for(const [x,y] of pts)c.lineTo(x,y);
   c.closePath();c.fill();
  }
  for(const [x,y] of [[72,99],[197,66],[410,127]]){
   oval(x,y,63,8,'#f8efda');oval(x-12,y-8,25,12,'#f8efda');
  }
  shape('#90b5bd',[0,206],[76,140],[168,224],[301,141],[375,193],[468,155],[512,180],[512,h],[0,h]);
  shape('#669196',[0,163],[100,240],[162,207],[303,262],[416,193],[512,251],[512,h],[0,h]);
  for(const [x,y] of [[2,244],[235,278],[370,241],[458,291],[130,314]]){
   c.fillStyle='#eec18a';c.fillRect(x,y,117,140);
   c.fillStyle='#ad6241';c.fillRect(x+18,y-36,13,36);
   shape('#b65737',[x-9,y+4],[x+21,y-27],[x+94,y-27],[x+125,y+4]);
   for(let i=0;i<3;i++){
    c.fillStyle='#475866';c.fillRect(x+14+i*34,y+17,14,25);
   }
  }
  for(const [x,y] of [[20,230],[133,190],[158,229],[275,245],[470,192],[498,241]]){
   oval(x,y+103,17,103,'#2a5756');oval(x-5,y+86,10,77,'#477564');
  }
 });
}

/* ---------- işlik ---------- */
const LBL=[];
for(let i=0;i<10;i++)add(B(0.66,0.05,12),M(i%2?'#5e3a22':'#54331d'),OI-3+i*0.66,0,1);
add(B(44,0.05,44),M('#4a3424'),OI,-0.04,1).castShadow=false;
add(B(6.5,3.6,0.15),M('#6e4a30'),OI,1.8,-4);add(B(0.15,3.6,12),M('#6e4a30'),OI-3.2,1.8,1);add(B(0.15,3.6,12),M('#6e4a30'),OI+3.2,1.8,1);
['deri','iplik','kumas','kereste','boya_kahve','balmumu'].forEach((k,i)=>{const o=MATS[k].mk();o.scale.setScalar(1.4);o.position.set(OI-2.4+i*0.95,2.22,-3.82);S.add(o)});
place('barrel',{x:OI-2.85,z:5.6,h:0.85});add(Cy(0.3,0.26,0.7,10),M('#8a5530'),OI+2.75,0.35,5.6);
add(B(1.3,0.9,0.06),TEMEL?winM:glow('#ffe6a8'),OI+1.6,2.9,-3.9).castShadow=false;
/* bölümlü salon: ısı · ahşap ve toprak · tekstil */
{const fl=(w,d,c,x,z,y)=>{const m=add(B(w,0.014,d),M(c),OI+x,y||0.032,z);m.castShadow=false;return m};
 fl(3.05,4.5,'#7a3e2c',-1.6,-1.7);for(let i=1;i<8;i++)fl(3.05,0.02,'#5e2e20',-1.6,-3.95+i*0.56,0.041);for(let i=1;i<5;i++)fl(0.02,4.5,'#5e2e20',-3.1+i*0.6,-1.7,0.041);
 fl(3.05,4.5,'#b08a5a',1.6,-1.7);for(let i=1;i<8;i++)fl(0.02,4.5,'#8e6a40',0.08+i*0.38,-1.7,0.041);
 for(let i=0;i<9;i++)fl(0.66,0.9,i%2?'#a8a296':'#8e887c',-2.75+i*0.69,1.1,0.04);
 add(B(0.12,0.55,4.4),M('#7a5636'),OI,0.27,-1.8);add(B(0.18,0.06,4.46),M('#a8743e'),OI,0.57,-1.8);
 [[-3.12,0.62,2.5],[0.62,0.62,2.5]].forEach(([x,z,w])=>{add(B(w,0.36,0.1),M('#7a5636'),OI+x+w/2,0.18,z);add(B(w+0.04,0.05,0.16),M('#a8743e'),OI+x+w/2,0.38,z)});
 const r=add(new THREE.PlaneGeometry(5.8,5.0),rugM,OI,0.035,4.15);r.rotation.x=-Math.PI/2;r.castShadow=false;
 [[-2.6,6.0,'#c8a06a'],[-2.15,6.25,'#8a6aa8'],[2.55,6.0,'#3f6fa8'],[2.1,6.3,'#b5533c']].forEach(([x,z,c])=>{add(Cy(0.2,0.16,0.26,10),M('#9a7a4a'),OI+x,0.13,z);add(new THREE.SphereGeometry(0.15,8,6),M(c),OI+x,0.3,z)});
 for(let k=0;k<3;k++)add(B(0.7,0.08,0.5),M(['#d9c8a0','#b5533c','#3f6fa8'][k]),OI,0.06+k*0.08,5.6).rotation.y=k*0.2;
 [['Isı köşesi',V(OI-1.6,3.15,-3.9)],['Ahşap ve toprak',V(OI-0.05+1.0,3.15,-3.9)],['Tekstil',V(OI,0.06,1.75)]].forEach(([t,v])=>{const l=label('islik',v,t,true);l.el.classList.add('zt')})}
{const t=add(new THREE.PlaneGeometry(6.2,0.42),ciniM,OI,0.75,-3.915);t.castShadow=false}
for(let i=0;i<6;i++)add(B(0.5,0.04,0.3),M('#7a4a2a'),OI-2.4+i*0.95,2.2,-3.85);
function mkFici(g){place('barel_p',{par:g,h:0.95,ry:0.4})}
function mkCikrik(g){put(g,B(0.9,0.08,0.35),M('#7a4a2a'),0,0.3,0);[-0.35,0.35].forEach(x=>put(g,B(0.06,0.3,0.06),M('#5a3519'),x,0.12,0));
put(g,B(0.06,0.6,0.06),M('#5a3519'),-0.2,0.6,0);const w=put(g,new THREE.TorusGeometry(0.32,0.025,5,20),M('#8a5530'),-0.2,0.9,0.05);
for(let i=0;i<4;i++){const s=put(g,B(0.62,0.02,0.02),M('#8a5530'),-0.2,0.9,0.05);s.rotation.z=i*Math.PI/4}g.userData.wheel=w;
put(g,Cy(0.04,0.04,0.12,8),M('#efe3c8'),0.3,0.45,0);put(g,B(0.04,0.2,0.04),M('#5a3519'),0.3,0.38,0)}
function mkKazan(g){place('campfire',{par:g,w:0.85,cb:w=>{w.scale.y=0.42}});place('cauldron',{par:g,y:0.26,w:0.88})}
function mkPres(g){put(g,B(0.8,0.12,0.5),M('#5a3519'),0,0.06,0);[-0.33,0.33].forEach(x=>put(g,B(0.08,1.0,0.08),M('#5a3519'),x,0.55,0));put(g,B(0.8,0.12,0.14),M('#5a3519'),0,1.05,0);
put(g,Cy(0.035,0.035,0.5,8),M('#8a8a90',0.4),0,0.8,0);put(g,B(0.55,0.06,0.35),M('#6a6a70',0.4),0,0.5,0);put(g,B(0.5,0.02,0.04),M('#8a8a90',0.4),0,1.15,0)}
function mkOrs(g){place('anvil_wb',{par:g,h:0.9,ry:-0.5})}
function mkTestere(g){place('bench_wood',{par:g,w:1.15,ry:Math.PI/2,cb:w=>{w.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(w),inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),top=bb.max.clone().applyMatrix4(inv).y;place('woodlog',{par:g,x:-0.12,y:top,w:0.62,ry:0.15});place('handsaw',{par:g,x:0.12,y:top,z:0.12,w:0.5,ry:0.4})}})}
const HID=new THREE.MeshBasicMaterial({visible:false});
function mkCark(g){put(g,B(0.7,0.42,0.6),M('#7a4a2a'),0,0.21,0.05);const w=new THREE.Group();w.position.set(0,0.45,0);g.add(w);put(w,Cy(0.28,0.28,0.05,20),M('#8a5530'),0,0,0);put(w,Cy(0.1,0.12,0.12,12),M('#b8653a',0.7),0,0.08,0);put(w,B(0.04,0.02,0.2),M('#5a3519'),0.18,0.03,0);g.userData.wheel=w;put(g,B(0.5,0.05,0.3),M('#6b4528'),0,0.08,0.42)}
function mkDokuma(g){[[-0.42,-0.25],[0.42,-0.25],[-0.42,0.25],[0.42,0.25]].forEach(q=>put(g,B(0.07,0.95,0.07),M('#5a3519'),q[0],0.47,q[1]));[[0.9,-0.25],[0.55,0.25]].forEach(q=>put(g,B(0.9,0.07,0.07),M('#7a4a2a'),0,q[0],q[1]));put(g,B(0.8,0.02,0.5),M('#d9c8a0'),0,0.56,0);for(let i=0;i<9;i++)put(g,B(0.012,0.4,0.012),M('#b09a5a'),-0.36+i*0.09,0.75,-0.25);put(g,Cy(0.04,0.04,0.86,8),M('#8a5530'),0,0.56,0.3).rotation.z=Math.PI/2;put(g,B(0.86,0.06,0.04),M('#a8743e'),0,0.62,0.0)}
const RTM={hceviz:90,palmyag:150,kurum:120,cehri:60,balik:90,palamut:90,yag:300,koza:600,bal:300,balmumu:300,kum:30,tas:40,sogut:30,lavanta:45,kil:45,tuy:60,kutuk:90,sut:120,yun:300,atkili:420,boynuz:900};const STX={fici:9,cikrik:4,kazan:4,dokuma:5,cark:4};
const fmtT=sec=>{sec=Math.max(0,Math.ceil(sec));if(sec<60)return sec+' sn';if(sec<3600)return Math.floor(sec/60)+' dk'+(sec%60?' '+sec%60+' sn':'');const h=Math.floor(sec/3600);return h+' sa '+Math.floor(sec%3600/60)+' dk'};
const ST=[
{id:'fici',ad:'Tabaklama fıçısı',tier:1,mk:mkFici,rec:[{in:{hamderi:1},out:{deri:1},s:20}]},
{id:'cikrik',ad:'Çıkrık',tier:1,mk:mkCikrik,rec:[{in:{pamuk:2},out:{iplik:1},s:10},{in:{yun:1},out:{iplik:1},s:8},{in:{iplik:2},out:{kumas:1},s:15,tier:2},{in:{keten:2},out:{kumas:1},s:12,tier:2},{in:{koza:2},out:{ipek:1},s:15,tier:2}]},
{id:'kazan',ad:'Boya kazanı',tier:1,mk:mkKazan,rec:[{in:{ceviz:2},out:{boya_kahve:1},s:12},{in:{kokboya:2},out:{boya_kirmizi:1},s:12},{in:{civit:2},out:{boya_lacivert:1},s:12},{in:{papatya:2},out:{boya_sari:1},s:12},{in:{bogurtlen:2},out:{boya_mor:1},s:12},{in:{cehri:2},out:{boya_sari:1},s:12},{in:{balik:2},out:{tutkal:1},s:10},{in:{hceviz:1},out:{hsut:1,hkabuk:1},s:10},{in:{palamut:2},out:{boya_kahve:1},s:12},{in:{kurum:1},out:{boya_siyah:1},s:8},{in:{recine:2},out:{tutkal:1},s:8},{in:{kum:3},out:{cam:1},s:15,tier:2}]},
{id:'pres',ad:'Kalıp presi',tier:1,mk:mkPres,rec:[{in:{kaucuk:1},out:{taban:2},s:10}]},
{id:'ors',ad:'Ocak ve örs',tier:2,mk:mkOrs,rec:[{in:{pirinc:1},out:{toka:2},s:12},{in:{demir:1,kurum:1},out:{celik:1},s:20,tier:3}]},
{id:'testere',ad:'Testere tezgâhı',tier:3,mk:mkTestere,rec:[{in:{kutuk:1},out:{kereste:2},s:8}]},
{id:'cark',ad:'Çömlekçi çarkı',tier:1,mk:mkCark,rec:[{in:{kil:2},out:{camur:1},s:12}]},
{id:'dokuma',ad:'Dokuma tezgâhı',tier:1,mk:mkDokuma,rec:[{in:{sogut:3},out:{hasir:1},s:12},{in:{yun:2},out:{kumas:1},s:16},{in:{yun:3},out:{kece:1},s:20}]}];
ST.forEach(s=>s.rec.forEach(r=>{r.s=Math.round(r.s*(STX[s.id]||4))}));
/* sıra: fici, cikrik, kazan, pres, ors, testere, cark, dokuma */
const SP=[[-2.2,-0.55],[1.5,3.0],[-0.85,-1.9],[2.2,-0.55],[-2.2,-3.0],[2.2,-3.0],[0.85,-1.9],[-1.5,3.0]];
ST.forEach((s,i)=>{const g=new THREE.Group(),m=new THREE.Group(),x=OI+SP[i][0],z=SP[i][1];if(TEMEL)temelIstasyon(s,m);else s.mk(m);m.scale.setScalar(0.88);m.position.y=0.06;g.add(m);s.m=m;s.wheel=m.userData.wheel;s.liq=m.userData.liq;
s.base=put(g,Cy(0.72,0.75,0.06,28),M('#6e4a2c'),0,0.03,0);const h=new THREE.Mesh(Cy(0.95,0.95,1.7,12),HID);h.position.y=0.85;g.add(h);
g.position.set(x,0,z);g.userData.st=s;S.add(g);s.g=g;s.jobs=[];s.lvl=1;s.ready=null;s.lbl=label('islik',V(x,0.08,z+0.78),null,true);s.lbl.el.classList.add('stl','sm');s.lbl.el.onclick=()=>stationTap(s)});

/* İşlik modelleri kendi ölçülerini ve hareket eksenlerini GLB içinde taşır.
   İstasyonun seçim alanı, kilidi ve üretim durumu üst grupta kalır. */
function temelIstasyon(s,m){
 const fallback=()=>{s.mk(m);s.wheel=m.userData.wheel};
 if(!THREE.GLTFLoader){fallback();return}
 const path='models/test_islik_'+s.id+'.glb';
 new THREE.GLTFLoader().load(AU(path),g=>{
  const model=g.scene,part=name=>model.getObjectByName(name);
  prepModel(model);
  // Dönen parçalar birleştirilmez. Çıkrığın eğimi dönüş ekseninden bağımsızdır.
  switch(s.id){
   case 'cikrik':{
    const w=s.wheel=part('Cikrik');
    w.rotation.x=-0.38;
    break;
   }
   case 'cark':s.wheel=part('Cark');break;
   case 'kazan':{
    const dye=part('Boya').material,foam=part('Kopuk');
    let last;
    s.modelTick=(t,job)=>{
     if(last!==job){
      last=job;
      const paint=job&&PAINTS.find(p=>job.r.out['boya_'+p.id]);
      dye.color.set(paint?paint.hex:job?'#deba70':'#752b40');
     }
     foam.position.y=0.806+(job ? 0.008*(1+Math.sin(t*6)) : 0);
     foam.rotation.y=job?t*.65:0;
    };
    s.modelTick(0,null);
    break;
   }
   case 'pres':{
    const plate=part('Tabla'),handle=part('Kol'),y=plate.position.y,top=handle.position.y;
    s.modelTick=(t,job)=>{
     const travel=job?(1-Math.cos(t*3))*.5:0;
     plate.position.y=y-.25*travel;
     handle.position.y=top-.25*travel;
     handle.rotation.y=travel*Math.PI*2;
    };
    break;
   }
   case 'ors':{
    const hammer=part('Tokmak');
    model.rotation.y=-.28;
    s.modelTick=(t,job)=>{hammer.rotation.x=job ? 0.72*Math.abs(Math.sin(t*3)) : 0};
    break;
   }
   case 'testere':{
    const saw=part('Testere'),z=saw.position.z;
    model.rotation.y=.35;
    s.modelTick=(t,job)=>{saw.position.z=z+(job ? 0.125*Math.sin(t*6) : 0)};
    break;
   }
   case 'dokuma':{
    const shuttle=part('Mekik');
    s.modelTick=(t,job)=>{shuttle.position.x=job ? 0.26*Math.sin(t*4) : 0};
    break;
   }
  }
  m.add(model);
 },undefined,fallback);
}

if(TEMEL){
 glb('test_islik_salon',g=>{
  const trim=g.scene.clone();
  trim.position.x=OI;
  S.add(trim);
 });
 // Üretim durumuna göre renk değiştiren kaidelerin üzerinde ince kakma.
 const inlay=canTex(256,256,(c,w,h)=>{
  c.translate(w/2,h/2);
  c.fillStyle='#fff8ec';c.fillRect(-128,-128,w,h);
  for(const [radius,width,color] of [[116,18,'#805c41'],[123,3,'#ffda83'],[108,3,'#f8cc80']]){
   c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(0,0,radius,0,2*Math.PI);c.stroke();
  }
  c.fillStyle='#ffe9bb';
  for(let i=0;i<16;i++){
   c.rotate(Math.PI/8);c.beginPath();
   c.moveTo(-6,116);c.lineTo(0,112);c.lineTo(6,116);c.lineTo(0,120);c.fill();
  }
 });
 ST.forEach(s=>{
  s.base.material.map=inlay;
  // Dar ekranda merkezdeki iki etiket birbirine değmesin.
  if(s.id==='kazan')s.lbl.pos.x-=.25;
  if(s.id==='cark')s.lbl.pos.x+=.25;
 });
}

/* ---------- bahçe ---------- */
function mkSut(){const g=new THREE.Group();put(g,Cy(0.1,0.08,0.18,10),M('#a9afb5',0.35),0,0.09,0);put(g,Cy(0.092,0.092,0.012,10),M('#fbf8f0'),0,0.176,0);const h=put(g,new THREE.TorusGeometry(0.09,0.008,4,12,Math.PI),M('#6f757a',0.35),0,0.18,0);return g}
function mkTuy(){const g=new THREE.Group();[[0,0,0],[0.06,0.01,0.03],[-0.05,0.02,-0.02]].forEach((p,i)=>{const f=put(g,new THREE.ConeGeometry(0.035,0.2,5),M(i?'#f3eee4':'#d9c3a0'),p[0],0.02+p[1],p[2]);f.scale.z=0.3;f.rotation.set(Math.PI/2,0,0.5+i*0.9);put(g,Cy(0.003,0.003,0.08,3),M('#c9b48c'),p[0],0.02+p[1],p[2]).rotation.set(Math.PI/2,0,0.5+i*0.9)});return g}
function mkKil(){const g=new THREE.Group();for(let i=0;i<7;i++){const h=put(g,Cy(0.006,0.006,0.26,3),M(i%2?'#3b2a1e':'#4a3526'),(i-3)*0.008,0.02,(i%3)*0.008);h.rotation.set(Math.PI/2,0,0.05*(i-3))}put(g,Cy(0.03,0.03,0.03,8),M('#b5533c'),0,0.02,0).rotation.x=Math.PI/2;return g}
function mkBoynuz(){const g=new THREE.Group(),c=M('#dccbaa');const a=put(g,Cy(0.012,0.02,0.3,5),c,0,0.03,0);a.rotation.z=Math.PI/2;[[-0.06,0.6],[0.03,0.75],[0.1,0.5]].forEach(q=>{const t=put(g,Cy(0.007,0.011,0.12,4),c,q[0],0.07,0);t.rotation.z=-q[1]});return g}
function mkTas(){const g=new THREE.Group();[[0,0.06,0,0.075,'#8d8a84'],[0.08,0.04,0.04,0.05,'#a09c94'],[-0.07,0.04,0.03,0.055,'#7d7a74']].forEach(q=>put(g,new THREE.DodecahedronGeometry(q[3]),M(q[4]),q[0],q[1],q[2]));if(window.__zd)place('m_rocks',{par:g,swap:1,w:0.24});return g}
function mkCamur(){const g=new THREE.Group();[[0,0.05,0,0.07],[0.07,0.035,0.04,0.05]].forEach(q=>{const b=put(g,new THREE.SphereGeometry(q[3],8,6),M('#b8653a',0.7),q[0],q[1],q[2]);b.scale.y=0.7});return g}
function mkKum(){const g=new THREE.Group();put(g,new THREE.ConeGeometry(0.13,0.1,9),M('#e2cf9a'),0,0.05,0);put(g,new THREE.ConeGeometry(0.07,0.06,7),M('#d8c48c'),0.09,0.03,0.05);return g}
function mkSogut(){const g=new THREE.Group();for(let i=0;i<5;i++){const b=put(g,Cy(0.005,0.008,0.32,4),M(i%2?'#8a7a3a':'#7a8a3a'),(i-2)*0.012,0.02,0);b.rotation.set(Math.PI/2,0,(i-2)*0.06)}for(let i=0;i<4;i++){const l=put(g,new THREE.SphereGeometry(0.025,5,4),M('#7fa04a'),-0.1+i*0.07,0.03,0.02*(i%2));l.scale.set(1.6,0.3,0.6)}return g}
function mkLav(){const g=new THREE.Group();for(let i=0;i<3;i++){const x=(i-1)*0.035;put(g,Cy(0.005,0.005,0.2,3),M('#6f8a4a'),x,0.1,0).rotation.z=(i-1)*0.15;for(let j=0;j<4;j++)put(g,new THREE.SphereGeometry(0.016,5,4),M('#8a6bc0'),x+(i-1)*0.015*j/4,0.17+j*0.025,0)}return g}
function quad(par,body,dark,s,horn){const g=new THREE.Group();par.add(g);[[-0.16,-0.28],[0.16,-0.28],[-0.16,0.28],[0.16,0.28]].forEach(p=>put(g,Cy(0.045,0.04,0.42,5),M(dark),p[0]*s,0.21*s,p[1]*s).scale.set(s,s,s));
 put(g,B(0.42*s,0.36*s,0.8*s),M(body),0,0.58*s,0);put(g,B(0.24*s,0.26*s,0.32*s),M(body),0,0.78*s,0.5*s);put(g,B(0.2*s,0.12*s,0.06*s),M(dark),0,0.72*s,0.67*s);if(horn)[-1,1].forEach(k=>put(g,new THREE.ConeGeometry(0.025*s,0.12*s,4),M('#e8dcc0'),k*0.1*s,0.95*s,0.48*s));return g}
function animal(n,o,fb){const g=new THREE.Group();g.position.set(o.x,0,o.z);g.rotation.y=o.ry||0;S.add(g);ANIMS.push(g);fb(g);place(n,{par:g,swap:1,h:o.h,anim:o.anim,cb:o.cb});return g}
function petTap(e){const d=PETS[0];sfx.tap();if(!sf('kopek',0.45)){tone(430,0.09,'sawtooth',0.05,250);tone(450,0.1,'sawtooth',0.05,260,0.17)}const y0=d.position.y;tween(0.45,k=>d.position.y=y0+Math.sin(k*Math.PI)*0.25,()=>d.position.y=y0);
 if(tt>(G.dogT||0)){G.dogT=tt+90;const k=pick(['tas','kil','sogut','tuy','kum','boynuz']);G.inv[k]++;floatTxt(e.clientX,e.clientY,img(k)+'+1');toast('Paşa bir şey getirdi: '+MATS[k].ad,1600);refresh()}else toast('Hav hav! Paşa oynamak istiyor',1200)}
function ZONES(){
 /* ---- Çiftlik ---- */
 fence(FX-3.7,-4.6,FX+3.7,-4.6);fence(FX-3.7,-4.6,FX-3.7,5.8);fence(FX+3.7,-4.6,FX+3.7,5.8);
 const CX=[-1.85,0,1.85],ZR=[-1.5,1.0,3.5],H2=Math.PI/2;
 const pen=(x,z,gc)=>{const w=1.62,d=1.3;add(B(w,0.02,d),M(gc||'#c8ad72'),x,0.011,z).castShadow=false;const P=M('#8a6a44'),Rl=M('#9a7a52');[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1]].forEach(q=>add(B(0.07,0.36,0.07),P,x+q[0]*w/2,0.18,z+q[1]*d/2));
  [0.13,0.29].forEach(y=>{[-1,1].forEach(s=>{add(B(w,0.035,0.03),Rl,x,y,z+s*d/2);add(B(0.03,0.035,d),Rl,x+s*w/2,y,z)})})};
 // arka sıra: ahır, silo, araba
 {const g=new THREE.Group();g.position.set(FX,0,-3.4);S.add(g);put(g,B(2.6,1.3,1.2),M('#a8432f'),0,0.65,0);const r=put(g,new THREE.CylinderGeometry(0.01,1.55,0.8,4,1),M('#5a3a2a'),0,1.7,0);r.rotation.y=Math.PI/4;r.scale.z=0.55;put(g,B(0.7,0.9,0.05),M('#f0e6d0'),0,0.45,0.61);place('farm',{par:g,swap:1,w:3.4})}
 for(let i=0;i<9;i++)pine(FX-5+i*1.25,-5.9-(i%2)*0.7,1.1+(i%3)*0.2);
 [[-1.8,-2.6],[-2.25,-2.45],[1.85,-2.6]].forEach((q,i)=>{const h=add(Cy(0.26,0.26,0.46,10),M('#d8b45a'),FX+q[0],0.26,q[1]);h.rotation.z=Math.PI/2;h.rotation.y=i*0.6});
 place('silo',{x:FX-2.9,z:-3.5,h:2.6});place('wagon',{x:FX+2.8,z:-3.4,w:1.3,ry:-1.2});
 // 1. sıra: inek · koyun · domuz
 {const x=FX+CX[0],z=ZR[0];pen(x,z);animal('cow2',{x:x-0.05,z:z-0.1,h:0.78,ry:H2,anim:'eat'},g=>quad(g,'#f2efe8','#3a2f28',1,1));for(let i=0;i<2;i++)cl('sut',mkSut(),x+0.45+i*0.25,0,z+0.42,0.2,60);patch('İnek',x,z+0.2)}
 {const x=FX+CX[1],z=ZR[0];pen(x,z,'#b9c27a');sheep(x-0.45,z-0.1,1);sheep(x+0.45,z-0.15,-1);patch('Koyun',x,z+0.2)}
 {const x=FX+CX[2],z=ZR[0];pen(x,z,'#8a6a44');add(Cy(0.55,0.5,0.02,12),M('#6a4a2e'),x-0.3,0.025,z-0.1).castShadow=false;
  animal('pig',{x:x-0.3,z:z-0.1,h:0.42,ry:0.6},g=>{put(g,new THREE.SphereGeometry(0.2,10,8),M('#e8a8a0'),0,0.22,0).scale.set(1,0.85,1.4);put(g,Cy(0.06,0.06,0.04,8),M('#d08880'),0,0.24,0.3).rotation.x=Math.PI/2});
  {const j=new THREE.Group();put(j,Cy(0.06,0.07,0.1,10),M('#e8dcc0',0.4),0,0.05,0);put(j,Cy(0.065,0.065,0.015,10),M('#8a5a3a'),0,0.105,0);[0,1].forEach(i=>{const k=j.clone();cl('yag',k,x+0.45+i*0.3,0,z+0.35,0.15,300)})}patch('Domuz',x,z+0.2)}
 // 2. sıra: tavuk · at · keçi
 {const x=FX+CX[0],z=ZR[1];pen(x,z);{const g=new THREE.Group();g.position.set(x-0.5,0,z-0.3);S.add(g);put(g,B(0.7,0.5,0.55),M('#b58a55'),0,0.35,0);[0.25,-0.25].forEach(q=>put(g,B(0.08,0.12,0.08),M('#6b4a2b'),0,0.06,q));const r=put(g,B(0.82,0.06,0.42),M('#7a4a30'),0,0.68,-0.14);r.rotation.x=0.5;const r2=put(g,B(0.82,0.06,0.42),M('#7a4a30'),0,0.68,0.14);r2.rotation.x=-0.5;put(g,B(0.2,0.2,0.02),M('#2a1c10'),0,0.38,0.28)}
  [[0.25,-0.3,0.4],[0.6,0.0,-1],[0.15,0.15,2.2]].forEach(q=>{const g=animal('hen',{x:x+q[0],z:z+q[1],h:0.3,ry:q[2]},g=>{put(g,new THREE.SphereGeometry(0.1,8,6),M('#f3eee4'),0,0.13,0).scale.set(1,0.9,1.25);put(g,new THREE.SphereGeometry(0.055,8,6),M('#f3eee4'),0,0.24,0.08);put(g,new THREE.ConeGeometry(0.018,0.05,4),M('#e0a030'),0,0.24,0.15).rotation.x=Math.PI/2;put(g,B(0.02,0.04,0.05),M('#c0392b'),0,0.3,0.08)});BOB.push({o:g,sp:2.2+q[0],ph:q[1]*3,r0:q[2]})});
  for(let i=0;i<3;i++){const t=mkTuy();t.scale.setScalar(1.3);cl('tuy',t,x-0.55+i*0.45,0,z+0.45-(i%2)*0.08,0.18,35)}patch('Tavuk',x,z+0.2)}
 {const x=FX+CX[1],z=ZR[1];pen(x,z,'#b9c27a');animal('horse',{x:x-0.05,z:z-0.1,h:0.95,ry:H2,anim:'idle'},g=>quad(g,'#8a5a36','#3b2a1e',1.15));
  cl('atkili',(()=>{const k=mkKil();k.scale.setScalar(1.6);return k})(),x+0.65,0.02,z+0.4,0.2,70);patch('At',x,z+0.2)}
 {const x=FX+CX[2],z=ZR[1];pen(x,z);const gt=animal('goat',{x:x-0.3,z:z-0.1,h:0.75,ry:0.9},g=>quad(g,'#e8e2d4','#6a5a4a',0.65,1));BOB.push({o:gt,sp:0.6,ph:1,r0:0.9});for(let i=0;i<2;i++)cl('sut',mkSut(),x+0.4+i*0.32,0,z+0.4,0.2,60);patch('Keçi',x,z+0.2)}
 // 3. sıra: tavşan · ipek böceği · Paşa
 {const x=FX+CX[0],z=ZR[2];pen(x,z,'#b9c27a');const hu=new THREE.Group();hu.position.set(x-0.45,0,z-0.35);S.add(hu);put(hu,B(0.8,0.4,0.5),M('#9a6a3a'),0,0.3,0);put(hu,B(0.9,0.05,0.6),M('#6b4528'),0,0.52,0);put(hu,B(0.6,0.25,0.02),M('#c8c8c0'),0,0.32,0.26);
  [-1,1].forEach((k,i)=>{const r=animal('rabbit',{x:x+0.3+i*0.35,z:z-0.15+i*0.25,h:0.26,ry:k*0.7},g=>{put(g,new THREE.SphereGeometry(0.09,8,6),M('#efe8dc'),0,0.09,0).scale.set(1,0.9,1.3);[-0.03,0.03].forEach(q=>put(g,B(0.02,0.1,0.03),M('#efe8dc'),q,0.2,0.08))});BOB.push({o:r,sp:3+i,ph:i*2,r0:k*0.7})});
  for(let i=0;i<2;i++){const w=MATS.yun.mk();w.scale.setScalar(1.1);cl('yun',w,x-0.55+i*0.4,0,z+0.4,0.18,50)}patch('Tavşan',x,z+0.2)}
 {const x=FX+CX[1],z=ZR[2];pen(x,z,'#9cbf6a');const tg=new THREE.Group();tg.position.set(x-0.35,0,z-0.25);S.add(tg);put(tg,Cy(0.07,0.1,0.7,7),M('#6b4a2e'),0,0.35,0);[[0,0.85,0,0.38],[0.22,0.7,0.1,0.26],[-0.2,0.72,-0.08,0.27]].forEach(q=>put(tg,new THREE.IcosahedronGeometry(q[3],0),M('#4f7a3a'),q[0],q[1],q[2]));{const old=tg.children.slice(0,4);glb('m_mulberry',()=>{old.forEach(o=>o.visible=false);place('m_mulberry',{par:tg,h:0.95,ry:0.4})})}
  for(let i=0;i<6;i++)put(tg,new THREE.SphereGeometry(0.03,6,5),M('#3a1e3a'),Math.cos(i)*0.28,0.6+Math.sin(i*2)*0.12,Math.sin(i)*0.28);put(tg,B(0.6,0.06,0.3),M('#a0805a'),0.55,0.03,0.3);
  for(let i=0;i<3;i++){const g=new THREE.Group();[[0,0],[0.05,0.03],[-0.04,0.03]].forEach(q=>{const m=put(g,new THREE.SphereGeometry(0.035,8,6),M('#f6f0dc',1),q[0],0.08,q[1]);m.scale.set(1,0.8,1.6)});cl('koza',g,x+0.25+i*0.24,0,z+0.42,0.16,600)}patch('İpek böceği',x,z+0.2)}
 {const x=FX+CX[2],z=ZR[2];pen(x,z,'#b9c27a');const kh=new THREE.Group();kh.position.set(x-0.55,0,z-0.2);kh.rotation.y=H2;S.add(kh);put(kh,B(0.6,0.42,0.7),M('#9a6a3a'),0,0.21,0);const r1=put(kh,B(0.42,0.04,0.78),M('#7a3a28'),-0.15,0.5,0);r1.rotation.z=0.75;const r2=put(kh,B(0.42,0.04,0.78),M('#7a3a28'),0.15,0.5,0);r2.rotation.z=-0.75;put(kh,new THREE.CylinderGeometry(0.3,0.3,0.6,3),M('#9a6a3a'),0,0.42,0).rotation.set(Math.PI/2,0,Math.PI/2);put(kh,B(0.24,0.28,0.02),M('#2a1c10'),0,0.16,0.355);put(kh,B(0.2,0.05,0.02),M('#e8dcc0'),0,0.5,0.37);
  const d=animal('husky',{x:x+0.35,z:z,h:0.62,ry:-0.7,anim:'idle'},g=>quad(g,'#9aa0a8','#4a4f55',0.55));const hh=new THREE.Mesh(new THREE.SphereGeometry(0.4,6,5),HID);hh.position.y=0.3;d.add(hh);PETS.push(d);patch('Paşa',x,z+0.2)}
 /* ---- Orman ---- */
 const clr=(x,z,gc)=>{add(B(1.76,0.05,1.44),M('#7a5a3a'),x,0.025,z).castShadow=false;add(B(1.62,0.06,1.3),M(gc),x,0.03,z).castShadow=false};const OZ=[-1.6,1.0];
 [[-3.2,-4.6,1.4],[-2,-5.1,1.6],[-0.6,-5.4,1.3],[0.9,-5.2,1.5],[2.3,-5.0,1.4],[3.4,-4.3,1.2],[-3.6,-2.6,1.1],[3.6,-2.4,1.0],[-3.7,0.4,1.0],[3.7,0.6,1.1]].forEach((q,i)=>pine(FO+q[0],q[1],q[2],[4,undefined,5][i%3]));
 [[-4.3,-1.0,1.0,5],[4.3,-1.2,1.0,4],[-4.2,3.2,0.95,4],[4.2,3.4,1.0,5],[-1.4,-5.9,1.2,5],[1.6,-6.0,1.2,4]].forEach(q=>pine(FO+q[0],q[1],q[2],q[3]));
 place('hut',{x:FO-2.5,z:-3.4,w:2.0,ry:0.4});place('logs',{x:FO-1.2,z:-3.0,w:1.1,ry:1.4});place('m_mine',{x:FO+0.2,z:-3.5,h:1.25,ry:0.3});
 [[1.3,-3.6,0.55,'#8d8a84'],[2.0,-3.3,0.7,'#7d7a74'],[2.8,-3.6,0.6,'#85827c']].forEach(q=>{const r=add(new THREE.DodecahedronGeometry(q[2],0),M(q[3]),FO+q[0],q[2]*0.55,q[1]);r.rotation.set(q[0],q[1],0)});
 // 1. sıra: oduncu · taş ocağı · kum
 {const x=FO+CX[0],z=OZ[0];clr(x,z,'#a8865a');place('wb_grind',{x:x-0.55,z:z-0.35,h:0.7,ry:0});{add(Cy(0.2,0.23,0.28,10),M('#7a5230'),x+0.55,0.17,z-0.3);const ax=new THREE.Group();ax.position.set(x+0.55,0.31,z-0.3);S.add(ax);place('axe',{par:ax,h:0.5,rz:0.4})}
  for(let i=0;i<3;i++){const g=new THREE.Group();const l=put(g,Cy(0.09,0.1,0.55,8),M('#6b4528'),0,0.1,0);l.rotation.z=Math.PI/2;place('woodlog',{par:g,swap:1,w:0.55,ry:i*0.3});cl('kutuk',g,x-0.6+i*0.6,0.03,z+0.4,0.3,60)}patch('Oduncu kulübesi',x,z+0.2)}
 {const x=FO+CX[1],z=OZ[0];clr(x,z,'#a8a49a');[[-0.55,-0.35,0.36,'#8d8a84'],[0.1,-0.4,0.42,'#7d7a74'],[0.65,-0.3,0.32,'#9a968c']].forEach(q=>{const r=add(new THREE.DodecahedronGeometry(q[2],0),M(q[3]),x+q[0],q[2]*0.55,z+q[1]);r.rotation.set(q[0]*3,q[1]*3,0)});
  for(let i=0;i<3;i++)cl('tas',mkTas(),x-0.5+i*0.5,0.03,z+0.4,0.17,45);patch('Taş ocağı',x,z+0.2)}
 {const x=FO+CX[2],z=OZ[0];clr(x,z,'#d8c48c');add(new THREE.ConeGeometry(0.6,0.38,10),M('#e2cf9a'),x-0.3,0.22,z-0.2);for(let i=0;i<2;i++){const k=mkKum();k.scale.setScalar(1.3);cl('kum',k,x+0.35+i*0.38,0.03,z+0.35,0.18,40)}patch('Kum',x,z+0.2)}
 // 2. sıra: kil çukuru · gölet+söğüt · geyik
 {const x=FO+CX[0],z=OZ[1];clr(x,z,'#9a7050');add(Cy(0.6,0.5,0.04,12),M('#7a4a2c'),x,0.05,z-0.15).castShadow=false;add(Cy(0.48,0.48,0.01,12),M('#9a5a34'),x,0.075,z-0.15).castShadow=false;
  for(let i=0;i<3;i++){const k=mkCamur();k.scale.setScalar(1.25);cl('kil',k,x-0.4+i*0.4,0.06,z+0.4,0.17,45)}patch('Kil çukuru',x,z+0.2)}
 {const x=FO+CX[1],z=OZ[1];clr(x,z,'#8ab060');add(Cy(0.42,0.42,0.02,18),M('#4f86ad',0.1),x-0.1,0.066,z-0.15).castShadow=false;place('m_pondP',{x:x-0.1,z:z-0.15,w:1.05,y:0.05});RIP.push({x:x-0.1,z:z-0.15,r:0.32,y:0.08});
  {const tx=x+0.5,tz=z-0.38,WG=new THREE.Group();WG.position.set(tx,0,tz);S.add(WG);const add=(g,m,ax,ay,az)=>put(WG,g,m,ax-tx,ay,az-tz);add(Cy(0.1,0.14,1.1,7),M('#6a5236'),tx,0.6,tz);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=0.28+(i%3)*0.1;const b=add(new THREE.ConeGeometry(0.09,0.75,4),M(i%2?'#7fa04a':'#6c9040'),tx+Math.cos(a)*r,1.0,tz+Math.sin(a)*r);b.rotation.x=Math.PI;b.rotation.z=Math.cos(a)*0.2}add(new THREE.IcosahedronGeometry(0.45,0),M('#7a9a48'),tx,1.42,tz);place('m_willow',{par:WG,swap:1,h:1.55,ry:0.6})}
  for(let i=0;i<3;i++){const g=cl('sogut',mkSogut(),x-0.45+i*0.42,0.06,z+0.45,0.18,40);place('m_branch',{par:g,swap:1,w:0.32,rx:Math.PI/2,ry:i*0.8+0.3})}patch('Söğüt',x,z+0.2)}
 {const x=FO+CX[2],z=OZ[1];clr(x,z,'#9cbf6a');animal('deer',{x:x-0.1,z:z-0.12,h:0.88,ry:H2,anim:'eat'},g=>quad(g,'#a86a3a','#5a3a22',0.9,1));
  {const b=mkBoynuz();b.scale.setScalar(1.5);cl('boynuz',b,x+0.6,0.03,z+0.4,0.22,120)}patch('Geyik',x,z+0.2)}
 // 3. sıra: kömür ocağı · ahududu · ceviz korusu
 {const x=FO+CX[0],z=3.6;clr(x,z,'#6a5a4a');const mo=add(new THREE.SphereGeometry(0.42,10,6,0,Math.PI*2,0,Math.PI/2),M('#5a4636'),x-0.2,0.05,z-0.15);mo.scale.y=0.8;add(Cy(0.06,0.08,0.18,8),M('#3a3430'),x-0.2,0.42,z-0.15);
  SMOKE.push(V(x-0.2,0.55,z-0.15));for(let i=0;i<3;i++){const k=new THREE.Group();[[0,0],[0.06,0.03],[-0.05,0.04]].forEach(q=>put(k,new THREE.DodecahedronGeometry(0.035),M('#1c1a18',0.9),q[0],0.03,q[1]));cl('kurum',k,x-0.45+i*0.4,0.06,z+0.42,0.18,120);place('m_coal',{par:k,swap:1,w:0.13})}patch('Kömür ocağı',x,z+0.2)}
 {const x=FO+CX[1],z=3.6;clr(x,z,'#7a9a50');place('m_pondJ',{x,z:z-0.02,w:1.22,y:0.035});RIP.push({x:x-0.02,z:z-0.07,r:0.26,y:0.075});
  for(let i=0;i<3;i++){const f=new THREE.Group();f.position.set(x,0.062,z-0.07);S.add(f);const b=put(f,new THREE.SphereGeometry(0.05,8,6),M('#8a9aa8',0.4),0,0,0);b.scale.set(0.5,0.35,1.4);place('m_fish',{par:f,swap:1,w:0.13});FISH.push({g:f,cx:x-0.03,cz:z-0.08,r:0.08+i*0.06,sp:0.6+i*0.25,ph:i*2.1})}
  [[-0.42,0.48],[0.05,0.53],[0.45,0.47]].forEach((q,i)=>{const k=new THREE.Group();k.rotation.y=i*1.3+0.3;cl('balik',k,x+q[0],0.105,z+q[1],0.16,90);place('m_bucket',{par:k,h:0.13});place('m_fish',{par:k,h:0.13,rx:-1.2,x:-0.012,y:0.05,z:0.01});place('m_fish',{par:k,h:0.11,rx:-1.35,rz:0.4,x:0.02,y:0.055,z:-0.015,ry:2.2})});patch('Balık gölü',x,z+0.2)}
 {const x=FO+CX[2],z=3.6;clr(x,z,'#d8c48c');const tg=new THREE.Group();tg.position.set(x-0.3,0,z-0.25);S.add(tg);let px=0,py=0;for(let k=0;k<9;k++){const seg=put(tg,Cy(0.07-k*0.004,0.08-k*0.004,0.17,7),M(k%2?'#8a6a44':'#7a5a38'),px,py+0.085,0);seg.rotation.z=-0.04*k;px+=Math.sin(0.04*k)*0.17;py+=0.165}
  for(let k=0;k<8;k++){const a=k/8*Math.PI*2,lf=new THREE.Group();lf.position.set(px,py+0.02,0);lf.rotation.y=a;tg.add(lf);for(let m=0;m<5;m++){const b=put(lf,B(0.12,0.012,0.09),M(m%2?'#4f8a3a':'#5f9a44'),0.07+m*0.1,-m*m*0.012,0);b.rotation.z=-0.12*m}}
  [[0.06,0.06],[-0.06,0.05],[0,-0.07]].forEach(q=>put(tg,new THREE.SphereGeometry(0.055,8,6),M('#6b4a2b',0.8),px+q[0],py-0.05,q[1]));place('m_palm',{par:tg,swap:1,h:2.3,ry:0.4});
  for(let i=0;i<2;i++){const k=MATS.hceviz.mk();k.scale.setScalar(1.2);cl('hceviz',k,x+0.05+i*0.3,0.06,z+0.42,0.17,90);place('m_coco',{par:k,swap:1,w:0.2,ry:i*2})}{const k=MATS.palmyag.mk();cl('palmyag',k,x+0.65,0.06,z+0.3,0.17,150)}patch('Hindistan cevizi',x,z+0.2)}
 [[-3.3,2.4,1.0],[3.3,2.5,1.1],[-3.3,4.6,0.9],[3.3,4.7,1.0],[0,5.2,1.3]].forEach((q,i)=>place('m_flw',{x:FO+q[0],z:q[1],w:q[2],ry:i*1.3}));[[-3.4,-3.9],[-2.2,-4.4],[1.4,-4.6],[3.2,-3.8],[-3.6,1.2],[3.6,1.4],[-1.2,4.9],[1.5,5.0],[2.6,4.5]].forEach((q,i)=>place('m_cone',{x:FO+q[0],z:q[1],h:0.12,ry:i*1.9}));
 // kedi (dükkân) — dükkânda gezinir
 add(B(1.75,0.05,0.3),M('#6b4528'),1.19,1.305,-3.6);{const g=new THREE.Group();g.position.set(1.4,1.33,-3.55);g.rotation.y=-0.7;S.add(g);const b=put(g,new THREE.SphereGeometry(0.14,8,6),M('#d08a3a'),0,0.1,0);b.scale.set(1,0.7,1.4);put(g,new THREE.SphereGeometry(0.08,8,6),M('#d08a3a'),0,0.12,0.18);place('cat',{par:g,swap:1,h:0.32});CAT={g,q:[],w:4,k:0,surf:'s'}}
}

GRD=add(B(48,0.1,34),M('#86a852'),OB,-0.05,-5);GRD.castShadow=false;
[[-2.6,1.6,1.6],[2.2,-2.4,2],[0.6,3.4,1.5],[-1,-4,1.8]].forEach(c=>add(Cy(c[2],c[2],0.012,9),M('#92b45a'),OB+c[0],0.004,c[1]).castShadow=false);
function fence(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/0.8);for(let i=0;i<=n;i++)add(B(0.08,0.62,0.08),M('#8a6a44'),x0+(x1-x0)*i/n,0.31,z0+(z1-z0)*i/n);
[0.22,0.47].forEach(y=>{const r=add(B(L,0.06,0.04),M('#9a7a52'),(x0+x1)/2,y,(z0+z1)/2);r.rotation.y=Math.atan2(-(z1-z0),x1-x0)})}
fence(OB-3.7,-4.6,OB+3.7,-4.6);fence(OB-3.7,-4.6,OB-3.7,7.4);fence(OB+3.7,-4.6,OB+3.7,7.4);
const TPAL=['#3f6a34','#4f7a3a','#5d8a3c','#2f5a36','#6b8a34','#7a9a3a','#8a7a30','#9a6a2a'];
function pine(x,z,k,v){const g=new THREE.Group();g.position.set(x,0,z);S.add(g);const hs=Math.abs(Math.sin(x*12.9898+z*78.233)*43758.5453)%1;if(v==null)v=hs<0.42?0:hs<0.6?1:hs<0.82?2:3;const lc=TPAL[Math.floor(hs*997)%TPAL.length],ry=(x*7+z*3)%6;
 const tint=w=>w.traverse(o=>{if(o.isMesh){o.material=o.material.clone();if(/Leaves|mat9/.test(o.material.name))o.material.color.set(lc)}});
 if(v===0){put(g,Cy(0.1*k,0.14*k,0.7*k,6),M('#5a3b22'),0,0.35*k,0);['#3f5f30','#4a6c36','#587a3e'].forEach((c,i)=>{const t=put(g,new THREE.ConeGeometry((0.75-i*0.17)*k,0.9*k,7),M(c),0,(0.95+i*0.5)*k,0);t.rotation.y=i});place('m_pine2',{par:g,swap:1,h:(2.3+hs*0.8)*k,ry,cb:w=>{if(hs>0.2)tint(w)}})}
 else if(v===1){put(g,Cy(0.1*k,0.14*k,0.7*k,6),M('#5a3b22'),0,0.35*k,0);put(g,new THREE.ConeGeometry(0.7*k,1.8*k,7),M(lc),0,1.4*k,0);place('pine',{par:g,swap:1,h:(1.9+hs*0.6)*k,ry})}
 else if(v===2){put(g,Cy(0.1*k,0.15*k,0.9*k,6),M('#6b4a2e'),0,0.45*k,0);put(g,new THREE.IcosahedronGeometry(0.75*k,0),M(lc),0,1.4*k,0);place('m_mulberry',{par:g,swap:1,h:(1.8+hs*0.7)*k,ry,cb:w=>tint(w)})}
 else if(v===4){glb('birch',gg=>{const ns=[];gg.scene.traverse(o=>{if(/^BirchTree_\d+$/.test(o.name))ns.push(o)});if(!ns.length)return;const src=ns[Math.floor(hs*977)%ns.length],t=src.clone(),w=new THREE.Group();t.position.set(0,0,0);w.add(t);w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w),sz=bb.getSize(V(0,0,0));t.scale.multiplyScalar((2.6+hs*0.9)*k/sz.y);w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);t.position.set(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2);w.rotation.y=ry;g.add(w)})}
 else if(v===5)place('twisted',{par:g,h:(2.4+hs*0.8)*k,ry});
 else{const tr=put(g,Cy(0.07*k,0.11*k,1.1*k,6),M(hs>0.9?'#e8e2d4':'#6b4a2e'),0,0.55*k,0);[[0,1.45,0,0.55],[0.3,1.15,0.15,0.4],[-0.28,1.2,-0.1,0.42]].forEach((q,i)=>{const b=put(g,new THREE.IcosahedronGeometry(q[3]*k,0),M(TPAL[(Math.floor(hs*31)+i)%TPAL.length]),q[0]*k,q[1]*k,q[2]*k);b.rotation.y=i})}}
for(let i=0;i<13;i++)pine(OB-6.6+i*1.1,-5.6-(i%3)*0.8,1.1+(i%4)*0.25);
for(let i=0;i<6;i++){pine(OB-4.7-(i%2)*0.9,-4+i*1.5,1+(i%3)*0.2);pine(OB+4.7+(i%2)*0.9,-4+i*1.5,1+((i+1)%3)*0.2)}
[[OB-6,-15,7],[OB+5,-16,8]].forEach(h=>add(new THREE.SphereGeometry(h[2],10,6),M('#9cc06a'),h[0],-3,h[1]).castShadow=false);
for(let i=0;i<46;i++){const t=add(new THREE.ConeGeometry(0.05,0.16,4),M(i%2?'#6f9440':'#7ea24a'),OB-3.4+Math.random()*6.8,0.08,-4.3+Math.random()*8);t.castShadow=false}
[[-3.2,-2.3],[3.1,-0.2],[-3.3,1.9],[2.9,3.2],[-1.6,3.5],[1.7,2.1],[-3,-4.1]].forEach((q,i)=>add(new THREE.DodecahedronGeometry(0.1+(i%3)*0.04),M('#9a968c'),OB+q[0],0.05,q[1]));
const bed=(x,z,w,d)=>{add(B(w+0.14,0.07,d+0.14),M('#8a6a44'),x,0.035,z);add(B(w,0.09,d),M('#6b4a30'),x,0.045,z)};
const COLL=[];
function coll(mat,obj,x,y,z,hr){obj.position.set(x,y,z);obj.add(new THREE.Mesh(new THREE.SphereGeometry(hr||0.2,6,5),HID));obj.userData.coll={mat,alive:true,t:0,base:obj.scale.clone()};S.add(obj);COLL.push(obj);return obj}
const PATCHES=[],ANIMS=[];const patch=(ad,x,z,h)=>{const o=label('bahce',V(x,0.02,z+0.5),ad,true);o.el.classList.add('sm');o.ad=ad;o.cx=x;o.cz=z;PATCHES.push(o);return o};
const FX=OB-11,FO=OB+11,PETS=[],BOB=[],SMOKE=[],FISH=[],RIP=[];let CAT=null;const CATP={f:[[-2.1,-2.6],[-2.2,-1.6],[0.3,-2.9],[1.2,-2.5],[2.2,-2.9],[2.0,-1.9],[0.9,-3.0],[1.6,0.4]],c:[[-0.9,1.5],[0.2,1.7],[1.0,1.5],[-0.4,1.85],[0.7,1.9]],s:[[0.55,-3.55],[1.2,-3.55],[1.85,-3.55]]},CATJ={c:[1.35,0.75],s:[1.45,-3.05]};
let cfT=0,smT=0;function collFx(dt){if(view!=='bahce')return;FISH.forEach(f=>{const a=tt*f.sp+f.ph;f.g.position.x=f.cx+Math.cos(a)*f.r;f.g.position.z=f.cz+Math.sin(a)*f.r*0.7;f.g.position.y=0.062+Math.sin(tt*3+f.ph)*0.006;f.g.rotation.y=Math.atan2(-Math.sin(a),0.7*Math.cos(a));if(Math.random()<0.004){puff(V(f.g.position.x,0.1,f.g.position.z),2,'#d8eef8')}});RIP.forEach(r=>{if(!r.m){r.m=[0,1].map(i=>{const m=new THREE.Mesh(new THREE.RingGeometry(0.9,1,24),new THREE.MeshBasicMaterial({color:'#e8f6ff',transparent:true,opacity:0.5,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(r.x,r.y,r.z);S.add(m);return m})}r.m.forEach((m,i)=>{const k=((tt*0.35+i*0.5)%1);m.scale.setScalar(0.05+k*r.r);m.material.opacity=0.45*(1-k)})});cfT-=dt;smT-=dt;if(smT<=0){smT=0.45;SMOKE.forEach(v=>{if(Math.abs(v.x-camCur.l.x)<6)puff(V(v.x+(Math.random()-0.5)*0.05,v.y,v.z),1,'#9a948c')})}if(cfT>0)return;cfT=0.3;const L=COLL.filter(o=>o.visible&&o.userData.coll.alive&&Math.abs(o.position.x-camCur.l.x)<5);if(!L.length)return;const o=pick(L);puff(V(o.position.x+(Math.random()-0.5)*0.12,o.position.y+0.12,o.position.z+(Math.random()-0.5)*0.12),1,Math.random()<0.5?'#fff6c8':'#ffe08a')}
function catHop(b,dur,done){const c=CAT,g=c.g,a=g.position.clone();c.busy=1;tween(dur,k=>{g.position.lerpVectors(a,b,k);g.position.y+=Math.sin(k*Math.PI)*0.35},()=>{c.busy=0;done()})}
function catTick(dt){const c=CAT;if(!c)return;const g=c.g,HY={f:0,c:Y,s:1.33};
 if(c.surf==='c'&&(G.phase==='craft'||G.phase==='result')&&!c.busy){g.position.set(CATJ.c[0],0,CATJ.c[1]);c.surf='f';c.q=[];c.w=2}
 if(view!=='home'||c.busy)return;if(c.w>0){c.w-=dt;return}
 if(!c.q.length){const r=Math.random(),ts=G.phase==='craft'||G.phase==='result'?(r<0.6?'f':'s'):(r<0.35?'f':r<0.72?'c':'s'),tp=pick(CATP[ts]);
  if(ts===c.surf)c.q=[{t:'w',x:tp[0],z:tp[1]}];else{if(c.surf!=='f')c.q.push({t:'h',x:CATJ[c.surf][0],z:CATJ[c.surf][1],s:'f'});if(ts==='f')c.q.push({t:'w',x:tp[0],z:tp[1]});else c.q.push({t:'w',x:CATJ[ts][0],z:CATJ[ts][1]},{t:'h',x:tp[0],z:tp[1],s:ts})}}
 const a=c.q[0];if(a.t==='h'){c.q.shift();g.rotation.y=Math.atan2(a.x-g.position.x,a.z-g.position.z);catHop(V(a.x,HY[a.s],a.z),0.65,()=>{c.surf=a.s;g.position.y=HY[a.s];c.w=c.q.length?0.3:(a.s==='f'?2:5)+Math.random()*6});return}
 const dx=a.x-g.position.x,dz=a.z-g.position.z,d=Math.hypot(dx,dz),by=HY[c.surf];
 if(d<0.04){c.q.shift();g.position.y=by;c.w=c.q.length?0.2:(c.surf==='f'?2:4)+Math.random()*6;return}
 const st=Math.min(d,dt*0.5);g.position.x+=dx/d*st;g.position.z+=dz/d*st;let dr=Math.atan2(dx,dz)-g.rotation.y;dr=Math.atan2(Math.sin(dr),Math.cos(dr));g.rotation.y+=dr*Math.min(1,dt*6);c.k+=dt*10;g.position.y=by+Math.abs(Math.sin(c.k))*0.018}function cl(m,o,x,y,z,hr,rt){coll(m,o,x,y,z,hr).userData.coll.rt=rt;return o}
const RA=-3.4,RB=-1.3,RC=0.8,RD=2.7,XL=OB-1.9,XM=OB,XR=OB+1.9;
pine(XL,RA,1.5,0);[[-0.3,0.06,0.42],[0.02,0.06,0.5],[0.32,0.06,0.4]].forEach((p,i)=>{const d=mesh(new THREE.SphereGeometry(0.06,8,6),M('#e0a030',0.2));d.scale.y=1.3;skin(coll('recine',d,XL+p[0],p[1],RA+p[2],0.16),'m_cone',{h:0.13,ry:i*1.7})});patch('Çam ağacı',XL,RA,1.05);
add(Cy(0.13,0.18,1.3,7),M('#5a3b22'),XM,0.65,RA);add(new THREE.IcosahedronGeometry(0.75,0),M('#5f8a3a'),XM,1.8,RA);add(new THREE.IcosahedronGeometry(0.45,0),M('#6c9a44'),XM+0.5,1.5,RA+0.2);
for(let i=0;i<4;i++)skin(coll('ceviz',mesh(new THREE.DodecahedronGeometry(0.065),M('#6b4a2b')),XM-0.36+i*0.24,0.06,RA+0.42+(i%2)*0.14),'m_walnut',{w:0.14,ry:i});patch('Ceviz ağacı',XM,RA,1.05);
[[-0.25,-0.18],[0.25,-0.18],[-0.25,0.18],[0.25,0.18]].forEach(p=>add(B(0.06,0.3,0.06),M('#5a3519'),XR+p[0],0.15,RA+p[1]));
['#e0c070','#d4b25e','#e0c070'].forEach((c,i)=>add(B(0.56,0.22,0.48),M(c),XR,0.41+i*0.23,RA));add(B(0.68,0.07,0.6),M('#8a5530'),XR,1.02,RA);add(B(0.18,0.03,0.02),M('#2a1c10'),XR,0.36,RA+0.245);
[-0.2,0.2].forEach(dx=>coll('balmumu',mesh(Cy(0.1,0.1,0.05,6),M('#e8b84a',0.5)),XR+dx,0.03,RA+0.5));{const j=new THREE.Group();put(j,Cy(0.07,0.07,0.12,12),M('#e09a2a',0.25),0,0.06,0);put(j,Cy(0.075,0.075,0.02,12),M('#c0392b',0.8),0,0.125,0);coll('bal',j,XR+0.42,0,RA+0.15)}patch('Arı kovanı',XR,RA,1.2);
bed(XL,RB,1.35,0.85);[-0.33,0.33].forEach(dx=>{add(new THREE.IcosahedronGeometry(0.3,0),M('#4f7a3a'),XL+dx,0.36,RB-0.05);for(let i=0;i<3;i++){const a=0.4+i*1.15;coll('pamuk',mesh(new THREE.IcosahedronGeometry(0.085,0),M('#f6f3ea')),XL+dx+Math.cos(a)*0.24,0.46+(i%2)*0.14,RB+Math.sin(a)*0.24)}});patch('Pamuk',XL,RB);
bed(XM,RB,1.35,0.85);{const b=add(new THREE.IcosahedronGeometry(0.34,0),M('#3f6a34'),XM,0.38,RB-0.08);b.scale.set(1.6,1,1)}
[-0.42,-0.14,0.14,0.42].forEach((dx,i)=>skin(coll('bogurtlen',mesh(new THREE.DodecahedronGeometry(0.075),M('#5e3a6e',0.4)),XM+dx,0.4+(i%2)*0.14,RB+0.22),'m_rasp',{h:0.13}));patch('Böğürtlen',XM,RB);
function sheep(x,z,f){const g=new THREE.Group();g.position.set(x,0,z);S.add(g);ANIMS.push(g);[[-0.1,-0.13],[0.1,-0.13],[-0.1,0.13],[0.1,0.13]].forEach(p=>put(g,Cy(0.03,0.03,0.22,5),M('#3a2f28'),p[0],0.11,p[1]));
put(g,B(0.24,0.2,0.42),M('#e6ddcc'),0,0.32,0);put(g,new THREE.SphereGeometry(0.1,8,6),M('#3a2f28'),f*0.04,0.44,0.29);[-1,1].forEach(s=>put(g,B(0.07,0.03,0.04),M('#3a2f28'),f*0.04+s*0.11,0.49,0.27));
const w=mesh(new THREE.IcosahedronGeometry(0.27,1),M('#f4efe4',1));w.scale.set(1,0.85,1.25);coll('yun',w,x,0.37,z,0.3);
place('sheep',{par:g,swap:1,h:0.6,ry:f>0?0.3:-2.6,cb:()=>{const c=w.userData.coll;c.base.set(0.34,0.29,0.41);w.scale.copy(c.base);w.position.y=0.69}})}
bed(XR,RB,1.35,0.85);for(let i=0;i<4;i++){const l=mkLav();l.scale.setScalar(1.25);cl('lavanta',l,XR-0.45+i*0.3,0.09,RB+(i%2)*0.2-0.1,0.18,35)}patch('Lavanta',XR,RB);
window.__zd=1;ZONES();
bed(XL,RC,1.35,0.8);for(let i=0;i<3;i++){const g=new THREE.Group();put(g,Cy(0.012,0.012,0.3,4),M('#3f5a2c'),0,0.15,0);for(let j=0;j<4;j++){const l=put(g,new THREE.SphereGeometry(0.08,6,4),M('#3d6680'),Math.cos(j*1.6)*0.07,0.18+j*0.04,Math.sin(j*1.6)*0.07);l.scale.set(1,0.35,0.6)}coll('civit',g,XL-0.4+i*0.4,0.09,RC+(i%2)*0.16-0.05);place('m_purp',{par:g,swap:1,h:0.34,ry:i*1.7})}patch('Çivit',XL,RC);
bed(XM,RC,1.35,0.8);for(let i=0;i<4;i++){const g=new THREE.Group();put(g,Cy(0.012,0.012,0.26,4),M('#4f7a3a'),0,0.13,0);const f=put(g,Cy(0.08,0.08,0.02,8),M('#f2c230'),0,0.27,0);f.rotation.x=0.5;put(g,new THREE.SphereGeometry(0.03,6,5),M('#8a4a1a'),0,0.285,0.014);coll('papatya',g,XM-0.42+i*0.28,0.09,RC+(i%2)*0.18-0.06);place('m_fsingle',{par:g,swap:1,h:0.32,ry:i*1.3})}patch('Sarı çiçek',XM,RC);
bed(XR,RC,1.35,0.8);for(let i=0;i<3;i++){const g=new THREE.Group();put(g,new THREE.ConeGeometry(0.05,0.22,5),M('#b23a2a'),0,0.06,0).rotation.z=Math.PI;for(let j=0;j<3;j++){const l=put(g,new THREE.ConeGeometry(0.05,0.25,4),M('#4f7a3a'),(j-1)*0.05,0.3,0);l.rotation.z=(j-1)*0.4}coll('kokboya',g,XR-0.4+i*0.4,0.09,RC+(i%2)*0.16-0.05);place('m_rose',{par:g,swap:1,h:0.3,ry:i*2.1})}patch('Kök boya',XR,RC);
for(let i=0;i<3;i++){const l=mesh(Cy(0.1,0.11,0.6,8),M('#6b4528'));l.rotation.z=Math.PI/2;coll('kutuk',l,XM-0.3+i*0.05,0.1+(i===2?0.18:0),RD+(i===2?0:(i-0.5)*0.22),0.26)}
add(Cy(0.2,0.23,0.3,9),M('#7a5230'),XM+0.65,0.15,RD);{const a=add(B(0.04,0.4,0.04),M('#5a3519'),XM+0.65,0.48,RD);a.rotation.z=0.5;add(B(0.14,0.1,0.03),M('#9a9aa0',0.4),XM+0.56,0.36,RD)}patch('Odun yığını',XM,RD,0.6);
{const tg=new THREE.Group();tg.position.set(OB+3.0,0,1.55);tg.rotation.y=Math.PI;S.add(tg);place('m_mower',{par:tg,h:0.9});place('tractor',{par:tg,w:1.05,cb:w=>{w.visible=false;w.traverse(o=>{if(o.isMesh&&o.material){if(o.material.map){o.material=o.material.clone();o.material.color.set('#dcb4a2')}else{const h={};o.material.color.getHSL(h);if(h.s>0.5&&(h.h<0.06||h.h>0.94)){o.material=o.material.clone();o.material.color.set('#b5533c')}}}})}});TRACT=label('bahce',V(OB+3.0,0.02,2.15),'',true);TRACT.tg=tg;TRACT.el.classList.add('sm','lock');TRACT.el.innerHTML='🔒 Çiftçi<small>Ticaret menüsünden al · otomatik hasat</small>'}place('flowers',{x:OB-3.1,z:-0.7,w:0.9,ry:2});place('flower_petal',{x:OB+0.95,z:3.8,w:0.3});place('flower_petal',{x:OB-0.95,z:3.8,w:0.3,ry:1.5});
const RE=4.6;
function cropMesh(hex){const g=new THREE.Group();for(let i=0;i<4;i++){const x=-0.45+i*0.3,z=(i%2)*0.16-0.08;put(g,new THREE.ConeGeometry(0.05,0.26,5),M('#4f7a3a'),x,0.13,z);put(g,new THREE.DodecahedronGeometry(0.06),M(hex),x,0.29,z)}return g}
/* ---- Yeni Tarla: tapusu alınınca açılan, çift verimli büyük tarlalar ---- */
const TZ=15.5,LAND={cost:600,t:2};
{const G2=add(B(26,0.1,16),M('#86a852'),OB,-0.051,17);G2.castShadow=false;
 add(B(8.6,0.02,6.4),M('#9a7a4a'),OB,0.004,TZ).castShadow=false;
 fence(OB-4.5,TZ-3.4,OB+4.5,TZ-3.4);fence(OB-4.5,TZ-3.4,OB-4.5,TZ+3.6);fence(OB+4.5,TZ-3.4,OB+4.5,TZ+3.6);
 for(let i=0;i<8;i++){pine(OB-6+(i%2)*0.8,TZ-3+i*0.9,1+(i%3)*0.2);pine(OB+6-(i%2)*0.8,TZ-3+i*0.9,1+((i+1)%3)*0.2)}
 for(let i=0;i<10;i++)pine(OB-5.5+i*1.25,TZ-4.6-(i%2)*0.6,1.1+(i%3)*0.2);
 /* korkuluk */{const g=new THREE.Group();g.position.set(OB+3.6,0,TZ+0.05);S.add(g);put(g,B(0.06,1.2,0.06),M('#7a5230'),0,0.6,0);put(g,B(0.7,0.05,0.05),M('#7a5230'),0,0.95,0);put(g,B(0.34,0.42,0.16),M('#b5533c'),0,0.9,0);put(g,new THREE.SphereGeometry(0.13,8,6),M('#e2cf9a'),0,1.24,0);const h=put(g,new THREE.ConeGeometry(0.22,0.18,8),M('#c9a24a'),0,1.38,0);h.scale.y=0.8}
 /* kuyu */{const g=new THREE.Group();g.position.set(OB-3.7,0,TZ+0.05);S.add(g);put(g,Cy(0.36,0.38,0.42,10),M('#9a968c'),0,0.21,0);put(g,Cy(0.3,0.3,0.02,10),M('#3f6f8a',0.1),0,0.4,0);[-1,1].forEach(s=>put(g,B(0.05,0.8,0.05),M('#6b4528'),s*0.32,0.6,0));const r=put(g,new THREE.ConeGeometry(0.5,0.32,4),M('#8a3a2a'),0,1.12,0);r.rotation.y=Math.PI/4}
 /* saman balyaları */[[-3.6,2.6],[-3.1,2.9],[3.5,2.7]].forEach((q,i)=>{const h=add(Cy(0.26,0.26,0.46,10),M('#d8b45a'),OB+q[0],0.26,TZ+q[1]);h.rotation.z=Math.PI/2;h.rotation.y=i*0.7})}
const DEED=new THREE.Group();DEED.position.set(OB,0,TZ+0.1);S.add(DEED);put(DEED,B(0.08,1.1,0.08),M('#6b4528'),-0.5,0.55,0);put(DEED,B(0.08,1.1,0.08),M('#6b4528'),0.5,0.55,0);put(DEED,B(1.3,0.6,0.06),M('#e6d5b0'),0,0.95,0.02);put(DEED,B(1.1,0.12,0.07),M('#b5533c'),0,1.12,0.03);
const deedL=label('bahce',V(OB,1.0,TZ+0.2),'',false);deedL.el.classList.add('stl');deedL.el.onclick=()=>landSheet();
function landSync(){const on=!!G.land;DEED.visible=!on;deedL.off=on;if(!on)deedL.el.innerHTML=`🏷️ Satılık arazi<small>${LAND.cost} altın</small>`;PL.forEach(o=>{if(o.zone){o.g.visible=on;o.lbl.off=!on}});const zb=document.querySelector('#zones [data-z="2"]');if(zb)zb.textContent=on?'Tarla':'🔒 Tarla'}
function landSheet(){if(G.land||fOff('tarla'))return;const lk=G.tier<LAND.t&&!G.owner;openSheet('plot',`<h3>🌾 Yeni Tarla</h3><p>Bostanın arkasındaki araziyi satın al. Burada 6 büyük tarla açılır, her biri <b>iki kat ürün</b> verir. Çiftçi bu tarlalara da bakar.</p><div style="text-align:center;margin:12px">${lk?`<p><b>${LAND.t}. kademede</b> açılır.</p>`:`<button class="btn g" id="buyL" ${G.gold<LAND.cost?'disabled':''}>Tapuyu al · ${LAND.cost} altın</button>`}</div>`+closeBtn);wire();
 const b=$('buyL');if(b)b.onclick=()=>{if(G.gold<LAND.cost)return;G.gold-=LAND.cost;G.land=1;sfx.cash();sfx.fan();landSync();save();refresh();closeSheet();toast('🌾 Yeni Tarla senin! Tarlaları tek tek açabilirsin.',2200)}}
const PL=[[XL,RD,0],[XR,RD,80],[XL,RE,150],[XM,RE,240],[XR,RE,360],[OB-2.3,TZ-1.4,200,1.45,1],[OB,TZ-1.4,280,1.45,1],[OB+2.3,TZ-1.4,360,1.45,1],[OB-2.3,TZ+1.5,450,1.45,1],[OB,TZ+1.5,550,1.45,1],[OB+2.3,TZ+1.5,700,1.45,1],[OB-0.95,6.55,0,1,0,20],[OB+0.95,6.55,0,1,0,20]].map(q=>{const g=new THREE.Group();g.position.set(q[0],0,q[1]);g.scale.setScalar(q[3]||1);S.add(g);
const lockG=new THREE.Group();put(lockG,B(1.35,0.02,0.8),M('#779a4c'),0,0.012,0).castShadow=false;put(lockG,B(0.05,0.42,0.05),M('#8a6a44'),0,0.21,0);put(lockG,B(0.46,0.24,0.04),M('#e6d5b0'),0,0.46,0);g.add(lockG);
const bedG=new THREE.Group();put(bedG,B(1.49,0.07,0.94),M('#8a6a44'),0,0.035,0);put(bedG,B(1.35,0.09,0.8),M('#6b4a30'),0,0.045,0);for(let k=0;k<4;k++)put(bedG,B(1.25,0.02,0.05),M('#5a3c26'),0,0.095,-0.27+k*0.18);g.add(bedG);
const crop=new THREE.Group();crop.position.y=0.09;g.add(crop);const h=new THREE.Mesh(B(1.5,0.5,0.95),HID);h.position.y=0.25;g.add(h);
const o={g,lockG,bedG,crop,cost:q[2],gem:q[5]||0,own:!q[2]&&!q[5],seed:null,end:0,dur:1,m:q[4]?2:1,zone:q[4]||0};g.userData.plot=o;o.lbl=label('bahce',V(q[0],0.02,q[1]+0.5*(q[3]||1)),'',true);o.lbl.el.classList.add('stl','sm');o.lbl.el.onclick=()=>plotTap(o);return o});
function plotSync(o){o.lockG.visible=!o.own;o.bedG.visible=o.own;o.crop.clear();if(o.seed){o.crop.add(cropMesh(CROPS[o.seed].hex));if(!o.w)o.crop.scale.setScalar(0.12)}}
function burst(c,hex,n,mode){for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(mode==='w'?0.028:0.035,5,4),new THREE.MeshStandardMaterial({color:hex,roughness:0.3,transparent:mode==='w',opacity:0.85}));
const x=c.x+(Math.random()-0.5)*1.1,z=c.z+(Math.random()-0.5)*0.6,y0=mode==='up'?0.2:0.9+Math.random()*0.4,d=0.45+Math.random()*0.35,dl=Math.random()*0.25;m.position.set(x,y0,z);m.visible=false;S.add(m);
setTimeout(()=>{m.visible=true;tween(d,k=>{m.position.y=mode==='up'?y0+k*0.9:y0-(y0-0.12)*k*k;if(mode==='up'){m.scale.setScalar(1-k*0.7)}},()=>{S.remove(m);m.geometry.dispose();m.material.dispose()})},dl*1000)}}
function plotTick(){PL.forEach((o,pi)=>{let t,rd=false;const hl=hzLabel('P'+pi);if(hl)t=hl;else if(!o.own)t=o.gem&&TEMEL?'':o.gem?`Özel tarla<small>${o.gem} 💎</small>`:`Arazi<small>${o.cost} altın</small>`;else if(!o.seed)t='Boş tarla<small>Tohum ek</small>';else if(!o.w)t=`${MATS[CROPS[o.seed].out].ad}<small>Sula!</small>`;else{const r=o.end-NOW(),c=CROPS[o.seed];rd=r<=0;o.crop.scale.setScalar(rd?1:0.2+0.8*(1-r/o.dur));t=`${MATS[c.out].ad}<small>${rd?'Hasat et!':Math.ceil(r)+' sn'}</small>`}
if(t!==o.lbl.last){o.lbl.el.innerHTML=t;o.lbl.last=t;o.lbl.el.classList.toggle('rdy',rd);o.lbl.el.classList.toggle('wat',!!(o.own&&o.seed&&!o.w))}})}
function plotTap(o){if(switching||G.phase==='craft'||G.phase==='result')return;if(hzSheet('P'+PL.indexOf(o)))return;
if(o.zone&&!G.land){landSheet();return}if(!o.own&&o.gem){if(TEMEL)return;openSheet('plot',`<h3>💎 Özel tarla</h3><p>Bostana fazladan bir tarla aç. Elmasın: <b>${G.elmas||0}</b></p><div style="text-align:center;margin:10px"><button class="btn g" id="buyP" ${(G.elmas||0)<o.gem?'disabled':''}>${o.gem} 💎 ile aç</button></div>`+closeBtn);wire();$('buyP').onclick=()=>{if((G.elmas||0)<o.gem)return;G.elmas-=o.gem;o.own=true;G.st.plots++;plotSync(o);sfx.fan&&sfx.fan();hud();save();closeSheet()};return}if(!o.own){openSheet('plot',`<h3>Arazi satın al</h3><p>Bu tarlaya tohum ekip kendi malzemeni yetiştirebilirsin. Altın: <b>${G.gold}</b></p><div style="text-align:center;margin:10px"><button class="btn g" id="buyP" ${G.gold<o.cost?'disabled':''}>${o.cost} altına satın al</button></div>`+closeBtn);wire();
$('buyP').onclick=()=>{if(G.gold<o.cost)return;G.gold-=o.cost;o.own=true;G.st.plots++;plotSync(o);sfx.coin();save();closeSheet()};return}
if(!o.seed){const ks=Object.keys(CROPS).filter(k=>G.inv[k]>0);openSheet('plot','<h3>Tohum ek</h3>'+(ks.length?ks.map(k=>{const c=CROPS[k];return `<div class="row"><img class="ic" src="${ICON[k]}" alt=""><div class="n">${MATS[k].ad}<small>${c.s} sn · ${c.n} ${MATS[c.out].ad.toLowerCase()} verir · Elinde: ${G.inv[k]}</small></div><button class="btn" data-sd="${k}">Ek</button></div>`}).join(''):'<p>Tohumun yok. Pazardaki Tohumcu sekmesinden alabilirsin.</p>')+closeBtn);wire();
ui.sheet.querySelectorAll('[data-sd]').forEach(b=>b.onclick=()=>{const k=b.dataset.sd;if(G.inv[k]<1)return;G.inv[k]--;o.seed=k;o.w=false;o.dur=CROPS[k].s;o.end=0;plotSync(o);sfx.plant();sfx.seed();burst(o.g.position,CROPS[k].hex,9,'s');burst(o.g.position,'#6b4a30',7,'up');closeSheet();toast('Şimdi tarlayı sula',1300)});return}
if(!o.w){o.w=true;o.end=NOW()+o.dur;sf('sula',0.4)||sfx.water();burst(o.g.position,'#7fc4e8',16,'w');plotTick();save();return}
if(o.end>NOW()){toast(`${fmtT(o.end-NOW())} sonra hasat`,1000);return}
const c=CROPS[o.seed],cn=c.n*(o.m||1);G.inv[c.out]+=cn;G.st.harv++;G.st.coll+=cn;burst(o.g.position,c.hex,8*(o.m||1),'up');setTimeout(()=>gemRoll(GEM_P.topla*2,'Hasatta elmas çıktı!'),900);o.seed=null;o.w=false;plotSync(o);sfx.pick();toast(`+${cn} ${MATS[c.out].ad}${o.m>1?' · çift verim':''}`,1200);refresh()}
PL.forEach(plotSync);
function label(v,pos,txt,below){const el=document.createElement('div');el.className='lbl hide'+(below?' below':'');if(txt)el.textContent=txt;$('labels').appendChild(el);const o={el,pos,v,last:'',below,hid:true};LBL.push(o);return o}

/* ---------- el aletleri ---------- */
const TOOL=new THREE.Group();TOOL.visible=false;TOOL.userData={t:null,down:false,last:0,mv:0,lp:null};S.add(TOOL);const TL={};
function tl(n,fn){const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);fn(inner,g);g.visible=false;TOOL.add(g);TL[n]=g;return g}
const steel=M('#c8ccd0',0.25);
tl('sc',(i,g)=>{i.position.set(0,0.02,0.11);i.rotation.x=-0.3;[1,-1].forEach(sg=>{const bl=new THREE.Group();put(bl,B(0.014,0.004,0.13),steel,0,0,-0.065);const h=put(bl,new THREE.TorusGeometry(0.026,0.008,5,14),M('#b5533c'),sg*0.02,0,0.05);h.rotation.x=Math.PI/2;i.add(bl);g.userData[sg>0?'a':'b']=bl});put(i,Cy(0.008,0.008,0.012,8),M('#4a4a50'),0,0.004,0)});
function brushT(n,tip){tl(n,(i,g)=>{i.rotation.x=0.55;const t=put(i,new THREE.ConeGeometry(0.016,0.05,8),M(tip,0.9),0,0.025,0);t.rotation.x=Math.PI;g.userData.tip=t;put(i,Cy(0.013,0.013,0.035,8),M('#b8bcc0',0.35),0,0.065,0);put(i,Cy(0.009,0.012,0.2,8),M('#a0703c'),0,0.18,0)})}
brushT('br','#6e3d1f');brushT('gl','#efe6c8');
/* fırçaların gerçek modeli yüklenince el aletini değiştir: uç aşağıda, sap yukarıda */
tl('kz',(i)=>{i.rotation.x=-0.4;put(i,B(0.1,0.004,0.06),M('#dfe2e8',0.3),0,0.004,0);put(i,B(0.022,0.02,0.11),M('#c86a3a'),0,0.012,0.1)});
setTimeout(()=>glb('m_grater',()=>{}),0);setTimeout(()=>[['kz','m_slicer',0.3,Math.PI/2,0.12],['sp','m_spoon',0.24,Math.PI,0.1],['tw','m_trowel',0.25,Math.PI/2,0.11],['mx','m_mix',0.36,Math.PI,0.15,1.05]].forEach(([n,m,L,ry,dz,rx])=>glb(m,()=>{try{const w=fitM(m,{w:L});if(!w)return;w.rotation.y=ry;const o=new THREE.Group();o.add(w);w.position.z=-dz;o.traverse(x=>{if(x.isMesh)x.castShadow=true});const i=TL[n].children[0];i.children.slice().forEach(c=>i.remove(c));i.rotation.set(rx||0.28,0,0);i.add(o)}catch(e){}})),0);
tl('sp',(i)=>{i.rotation.x=-0.5;const b=put(i,new THREE.SphereGeometry(0.022,10,6),M('#8a8f96',0.3),0,0.01,0);b.scale.set(0.8,0.35,1.2);put(i,B(0.01,0.006,0.12),M('#8a8f96',0.3),0,0.016,0.08)});
setTimeout(()=>[['br','m_brushP',0.24],['gl','m_glue',0.2],].forEach(([n,m,L,rx,rz])=>glb(m,g=>{try{const i=TL[n].children[0];let o=g.scene.clone(true);if(n==='kz'||n==='sp'){i.rotation.x=-1.15}if(n==='gl'||rx||rz){const w=new THREE.Group();o.rotation.x=n==='gl'?Math.PI:(rx||0);o.rotation.z=rz||0;w.add(o);o.updateMatrixWorld(true);o=w}const bb=new THREE.Box3().setFromObject(o),h=bb.max.y-bb.min.y;o.scale.setScalar(L/h);o.position.y=-bb.min.y*L/h;
 let tip=null;o.traverse(x=>{if(x.isMesh){x.castShadow=true;x.material=x.material.clone();const nm=x.material.name;if(n==='br'&&nm==='039BE5')tip=x;if(n==='gl'&&/cap/i.test(x.name))tip=x}});
 i.children.slice().forEach(c=>i.remove(c));i.add(o);if(tip)TL[n].userData.tip=tip}catch(e){}})),0);
tl('sw',(i)=>{i.rotation.x=-0.25;i.position.set(0,0.03,0.08);const b=put(i,B(0.05,0.003,0.2),steel,0,0,-0.06);for(let j=0;j<10;j++)put(i,B(0.008,0.003,0.008),steel,-0.027,0,-0.15+j*0.019).rotation.y=0.78;put(i,B(0.04,0.05,0.08),M('#8a3a20'),0,0.012,0.08)});
tl('ax',(i)=>{i.rotation.x=0.75;put(i,Cy(0.008,0.009,0.24,8),M('#6b4528'),0,0.14,0.03).rotation.x=0.15;put(i,B(0.012,0.06,0.07),steel,0,0.03,0)});
tl('gc',(i)=>{i.rotation.x=-0.3;i.position.set(0,0.012,0);put(i,B(0.012,0.004,0.06),M('#d8dde0',0.2),0,0,-0.03);put(i,Cy(0.009,0.011,0.12,8),M('#2f6b8a',0.5),0,0,0.08).rotation.x=Math.PI/2});
tl('blk',(i)=>{put(i,B(0.15,0.045,0.095),M('#c9955a'),0,0.035,0);put(i,B(0.15,0.012,0.095),M('#8a8478',1),0,0.006,0)});
tl('kn',(i)=>{i.rotation.x=-0.5;const b=put(i,new THREE.CylinderGeometry(0.055,0.055,0.006,16,1,false,-Math.PI/2,Math.PI),steel,0,0.004,0.0);put(i,B(0.024,0.022,0.12),M('#5a3519'),0,0.012,0.11)});
tl('tw',(i)=>{i.rotation.x=-0.5;put(i,B(0.05,0.004,0.07),M('#8a8f96',0.3),0,0.004,0);put(i,B(0.022,0.02,0.1),M('#5a3519'),0,0.012,0.1)});
tl('mx',(i)=>{i.rotation.x=-0.75;const b=put(i,new THREE.SphereGeometry(0.022,10,6),M('#8a8f96',0.3),0,0.01,0);b.scale.set(0.8,0.35,1.2);put(i,B(0.01,0.006,0.14),M('#8a8f96',0.3),0,0.016,0.09)});
tl('cl',(i)=>{const c=put(i,new THREE.SphereGeometry(0.07,10,6),M('#efe2c4',1),0,0.022,0);c.scale.set(1.15,0.38,0.9);const c2=put(i,new THREE.SphereGeometry(0.04,8,6),M('#e2d2ae',1),0.03,0.04,0.02);c2.scale.set(1,0.6,1)});
tl('nd',(i)=>{i.rotation.x=0.45;put(i,Cy(0.0035,0.002,0.16,6),steel,0,0.08,0);const th=put(i,Cy(0.002,0.002,0.12,4),M('#b5533c'),0.015,0.12,0.02);th.rotation.z=0.5});
tl('pn',(i)=>{i.rotation.x=0.35;put(i,Cy(0.014,0.01,0.12,10),steel,0,0.06,0);put(i,Cy(0.026,0.026,0.05,10),M('#5a3519'),0,0.145,0)});
function toolSet(t){if(TOOL.userData.t===t)return;TOOL.userData.t=t;for(const k in TL)TL[k].visible=k===t;TOOL.rotation.set(0,0,0)}
function toolAt(p,t,y){toolSet(t);const U=TOOL.userData;TOOL.visible=true;U.down=true;U.last=tt;const yy=y!=null?y:(K?K.top:Y)+0.004;
if(U.lp){const dx=p.x-U.lp.x,dz=p.z-U.lp.z,d=Math.hypot(dx,dz);if(d>0.003){U.mv=tt;U.dist=(U.dist||0)+d;if(t==='sw'){const inn=TL.sw.children[0];inn.rotation.x+=((-0.25-clamp(dz*10,-0.09,0.09))-inn.rotation.x)*0.35}if(t==='sc'||t==='kn'||t==='tw'||t==='sw'||t==='gc'){const tg=Math.atan2(-dx,-dz);let a=tg-TOOL.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));TOOL.rotation.y+=a*0.35}}}
U.lp=p.clone();TOOL.position.set(p.x,yy,p.z);if(t==='ax'){const a=TL.ax.children[0];a.rotation.x=0.75-Math.abs(Math.sin(tt*16))*0.55;if(tt-(U.ch||0)>0.22){U.ch=tt;noise(0.05,0.06,700,0.6,0,250)}}}
function toolUp(){TOOL.userData.down=false;TOOL.userData.lp=null}
function stab(pos,k){const t={dik:'nd',yapistir:'gl',delik:'pn'}[k];if(!t)return;toolSet(t);TOOL.visible=true;const U=TOOL.userData;U.down=false;U.last=tt+0.3;TOOL.rotation.set(0,0,0);
TOOL.position.set(pos.x,pos.y,pos.z);tween(0.22,k2=>TOOL.position.y=pos.y+0.004+Math.abs(1-2*k2)*0.12)}
function toolTick(){const U=TOOL.userData;if(!TOOL.visible)return;if(G.phase!=='craft'||(!U.down&&tt-U.last>0.7)){TOOL.visible=false;return}
if(U.t==='sc'){const tg=tt-U.mv<0.15?0.04+0.26*Math.abs(Math.cos((U.dist||0)*48)):0.26,A=TL.sc.userData.a,a=A.rotation.y+(tg-A.rotation.y)*0.45;A.rotation.y=a;TL.sc.userData.b.rotation.y=-a;TL.sc.rotation.z=(0.26-a)*0.18}
else if((U.t==='blk'||U.t==='cl'||U.t==='br')&&tt-U.mv<0.15)TOOL.rotation.y=Math.sin(tt*22)*0.18}

/* ---------- pazar ---------- */
function figure(x,z,col){const g=new THREE.Group();put(g,B(0.44,0.45,0.28),M('#3a2f28'),0,0.22,0);put(g,Cy(0.25,0.32,0.95,8),M(col),0,0.92,0);put(g,new THREE.SphereGeometry(0.22,10,8),M('#e0b088'),0,1.62,0);put(g,Cy(0.24,0.27,0.1,8),M('#8a3a28'),0,1.82,0);g.position.set(x,0,z);S.add(g);return g}
add(B(18,0.1,18),M('#c4ad82'),OP,-0.05,-1).castShadow=false;add(B(90,0.1,90),M('#a8916a'),OP,-0.07,-1).castShadow=false;
const LBT={},PCZ=-1.0;let HOUSE=null,HCOL=null;
/* meydan: yan sıra evler, çeşme, fenerler, ağaçlar */
{const HC=['#e8d8b8','#d9b89a','#e6cfa8','#c9d6c0','#e2c9a4','#d4b896'];
 const house=(x,z,ry,c,h,w)=>{const g=new THREE.Group();put(g,B(w,h,1.6),M(c),0,h/2,0);const r=put(g,new THREE.ConeGeometry(Math.max(w,1.6)*0.78,0.9,4),M('#b5533c'),0,h+0.45,0);r.rotation.y=Math.PI/4;r.scale.set(w/1.6>1?w/1.9:1,1,1);
  put(g,B(0.5,0.95,0.05),M('#6e4122'),-w*0.18,0.47,0.81);put(g,B(0.45,0.45,0.05),glow('#ffe6a8'),w*0.2,h*0.62,0.81).castShadow=false;
  const aw=put(g,B(w*0.8,0.05,0.6),M(['#b5533c','#2f6b5a','#e2b24a'][Math.abs(Math.round(x+z))%3]),0,1.25,1.05);aw.rotation.x=0.35;g.position.set(x,0,z);g.rotation.y=ry;S.add(g)};
 HOUSE=house;HCOL=HC;
 [-5.6,-3.2,-0.8,1.6,4.0].forEach((z,i)=>{house(OP-7.2,z,Math.PI/2,HC[i%6],2.4+(i%3)*0.5,2.2);house(OP+7.2,z,-Math.PI/2,HC[(i+3)%6],2.6+((i+1)%3)*0.4,2.2)});
 [-8.2,-6.8].forEach((x,i)=>house(OP+x+ (i?0:0),-7.4,0,HC[i+4],2.2,1.6));[6.8,8.2].forEach((x,i)=>house(OP+x,-7.4,0,HC[i+1],2.5,1.6));
 /* çeşme */
 {const g=new THREE.Group(),st=M('#d8cdb6'),dk=M('#b9ab90');put(g,Cy(1.0,1.05,0.35,16),st,0,0.175,0);const w=put(g,Cy(0.9,0.9,0.05,16),M('#5fa3b8',0.15),0,0.33,0);w.castShadow=false;
  put(g,Cy(0.16,0.2,0.9,10),dk,0,0.6,0);put(g,Cy(0.42,0.18,0.14,14),st,0,1.08,0);const w2=put(g,Cy(0.36,0.36,0.03,14),M('#6fb3c8',0.15),0,1.15,0);w2.castShadow=false;put(g,new THREE.SphereGeometry(0.1,8,6),dk,0,1.25,0);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;put(g,B(0.12,0.12,0.12),dk,Math.cos(a)*1.0,0.4,Math.sin(a)*1.0)}g.position.set(OP,0,PCZ);S.add(g)}
 /* banklar */
 const bench=(x,z,ry)=>{const g=new THREE.Group();put(g,B(1.1,0.06,0.34),M('#8a5530'),0,0.42,0);put(g,B(1.1,0.3,0.05),M('#7a4a2a'),0,0.62,-0.16);[-0.45,0.45].forEach(q=>put(g,B(0.06,0.42,0.3),M('#3a2a20'),q,0.21,0));g.position.set(x,0,z);g.rotation.y=ry;S.add(g)};
 bench(OP-5.0,1.9,Math.PI/2);bench(OP+5.0,-3.6,-Math.PI/2);
 /* ağaçlar ve saksılar */
 [[-5.4,-1.8],[5.4,-1.8],[-5.4,3.0],[5.4,3.0],[-4.6,-6.0],[4.6,-6.0]].forEach(([x,z])=>plant(OP+x,0,z,1.6));
 /* fenerler, sokak lambaları, kulübe, bisiklet, araba */
 [0.25,0.75,1.25,1.75].forEach(k=>{const a=k*Math.PI;place('post_lantern',{x:OP+Math.sin(a)*1.75,z:PCZ+Math.cos(a)*1.75,h:1.5,ry:a})});
 [[-4.8,-5.6],[4.8,-5.6],[-4.8,3.6],[4.8,3.6]].forEach(([x,z])=>place('street_light',{x:OP+x,z,h:2.8,ry:x<0?Math.PI/2:-Math.PI/2}));
 place('shack',{x:OP-5.2,z:-0.6,h:1.35,ry:Math.PI/2});place('bike',{x:OP+5.0,z:-1.4,h:0.7,ry:-1.2});place('car',{x:OP+5.4,z:2.6,h:0.55,ry:-0.3});
}
for(let i=0;i<42;i++){const x=-3.6+(i%6)*1.4+(Math.floor(i/6)%2)*0.5,z=-3.4+Math.floor(i/6)*1.5;if(Math.hypot(x,z+1)<2.9)continue;add(B(0.55+(i%3)*0.15,0.012,0.42),M(i%2?'#b59f74':'#d1bc92'),OP+x,0.004,z).castShadow=false}
[[-3.5,'#e8d8b8',2.6],[-1.1,'#d9b89a',3.2],[1.3,'#e6cfa8',2.7],[3.6,'#c9d6c0',3]].forEach(([x,c,h])=>{add(B(2.2,h,1.6),M(c),OP+x,h/2,-7.4);const r=add(new THREE.ConeGeometry(1.75,0.9,4),M('#b5533c'),OP+x,h+0.45,-7.4);r.rotation.y=Math.PI/4;
add(B(0.5,0.95,0.05),M('#6e4122'),OP+x-0.4,0.47,-6.58);add(B(0.5,0.5,0.05),glow('#ffe6a8'),OP+x+0.45,h*0.62,-6.58).castShadow=false});
function stall(x,z,c1,tab,keys){const g=new THREE.Group();put(g,B(1.7,0.75,0.8),M('#8a5530'),0,0.375,0);put(g,B(1.8,0.06,0.9),M('#a8693a'),0,0.78,0);
[[-0.82,-0.4],[0.82,-0.4],[-0.82,0.4],[0.82,0.4]].forEach(q=>put(g,B(0.07,2.0,0.07),M('#5a3519'),q[0],1.0,q[1]));
for(let i=0;i<8;i++){const a=put(g,B(0.235,0.04,1.3),M(i%2?'#f0e2c4':c1),-0.82+i*0.235,2.05,0.1);a.rotation.x=0.22}
const gd=[];keys.forEach((k,i)=>{const o=MATS[k].mk();o.scale.setScalar(1.5);o.position.set(-0.6+i*0.4,0.81,0.05);g.add(o);gd.push(o)});
const h=new THREE.Mesh(B(2,2.2,1.5),HID);h.position.y=1.1;g.add(h);g.position.set(OP+x,0,z);g.userData.tab=tab;S.add(g);return g}
const STALLS=[stall(-1.2,-2.1,'#b5533c','pazar',['hamderi','deri','iplik','toka']),stall(1.2,-2.1,'#2f6b5a','tohum',['tohum_pamuk','tohum_civit','tohum_kokboya','tohum_papatya'])];
{const g=new THREE.Group();put(g,B(1.7,0.12,0.95),M('#8a5530'),0,0.58,0);[-0.45,0.45].forEach(z=>put(g,B(1.7,0.3,0.05),M('#7a4a2a'),0,0.78,z));put(g,B(0.05,0.3,0.95),M('#7a4a2a'),0.83,0.78,0);
[[-0.5,-0.52],[0.5,-0.52],[-0.5,0.52],[0.5,0.52]].forEach(q=>{put(g,new THREE.TorusGeometry(0.33,0.05,6,16),M('#5a3519'),q[0],0.38,q[1]);const sp=put(g,B(0.6,0.04,0.03),M('#5a3519'),q[0],0.38,q[1]);const sp2=put(g,B(0.04,0.6,0.03),M('#5a3519'),q[0],0.38,q[1])});
const hd=put(g,B(1.1,0.06,0.06),M('#5a3519'),-1.35,0.5,0);hd.rotation.z=-0.15;
[[-0.45,'#9b6a3a'],[0.1,'#8b5a2b'],[0.55,'#a8743e']].forEach((q,i)=>put(g,B(0.42,0.38,0.42),M(q[1]),q[0],0.84,(i%2)*0.2-0.1));const sk=put(g,new THREE.SphereGeometry(0.22,8,6),M('#cdbb94'),-0.15,1.2,0);sk.scale.y=0.8;
const h=new THREE.Mesh(B(2.4,1.8,1.5),HID);h.position.y=0.9;g.add(h);g.position.set(OP-1.3,0,0.25);g.userData.tab='ted';S.add(g);STALLS.push(g)}
[[0,'#3f6fa8'],[1,'#4f7a3a']].forEach(([i,c])=>{const f=figure(0,0,c);S.remove(f);f.scale.setScalar(0.8);f.position.set(0,0,-0.7);STALLS[i].add(f)});
const GL=label('pazar',V(OP-1.25,0.05,3.15),null,true);LBT.gift=GL;GL.el.classList.add('stl');GL.el.onclick=()=>marketTab('gift');
{const g=new THREE.Group();put(g,B(0.7,0.4,0.5),M('#8a5530'),0,0.2,0);put(g,B(0.74,0.16,0.54),M('#a8693a'),0,0.48,0);[-0.22,0.22].forEach(x=>put(g,B(0.08,0.6,0.56),M('#d9a23a',0.4),x,0.3,0));put(g,B(0.1,0.13,0.04),M('#e8c05a',0.3),0,0.38,0.27);
const h=new THREE.Mesh(B(1,1,0.9),HID);h.position.y=0.4;g.add(h);g.position.set(OP-1.25,0,2.8);g.userData.tab='gift';S.add(g);STALLS.push(g);place('chest',{par:g,swap:1,h:0.62})}
/* ---------- dekorcu (dükkân özelleştirme) ---------- */
const DECO={
 tez:{ad:'Tezgâh',o:[{id:'ceviz',ad:'Ceviz',c:['#8a5530','#a8693a'],f:0},{id:'mese',ad:'Açık meşe',c:['#b58a5a','#d4ad78'],f:150},{id:'abanoz',ad:'Abanoz',c:['#3a2a20','#5a4232'],f:220},{id:'yesil',ad:'Yeşil boyalı',c:['#2f6b5a','#c8a060'],f:180},{id:'cini',ad:'Çini kaplama',c:['#8a5530','#e6ddc8'],f:260},{id:'altin',ad:'Altın varaklı',c:['#6a3a1a','#e2b84a'],g:25},{id:'sedef',ad:'Sedef kakmalı',c:['#3a2418','#e8e2d8'],g:30}]},
 raf:{ad:'Depo rafları',o:[{id:'dogal',ad:'Doğal',c:['#8a5a34','#5a3519'],f:0},{id:'mese',ad:'Açık meşe',c:['#c09060','#8a6a40'],f:150},{id:'koyu',ad:'Koyu ceviz',c:['#5a3a22','#3a2414'],f:150},{id:'yesil',ad:'Yeşil boyalı',c:['#3f6f5a','#2f4f40'],f:180},{id:'altin',ad:'Altın yaldızlı',c:['#8a5a2a','#d8a83a'],g:20}]},
 cer:{ad:'Pencere ve kapı',o:[{id:'koyu',ad:'Koyu ahşap',c:['#5a3519',null],f:0},{id:'acik',ad:'Açık ahşap',c:['#a07040','#c8a070'],f:120},{id:'mavi',ad:'Mavi boya',c:['#2c4f7a','#3f6fa8'],f:160},{id:'kirmizi',ad:'Kırmızı boya',c:['#8a2a22','#a3302a'],f:160},{id:'turkuaz',ad:'Turkuaz çini',c:['#1f6f72','#3fb0a8'],g:15}]},
 kapi:{ad:'Kapı',o:[{id:'std',ad:'Ahşap kapı',m:'door',c:['#9a5a2a'],f:0},{id:'mese',ad:'Çivili meşe kapı',b:{hag:0.05},m:'dr_straight',leaf:1,c:['#8a5a2a','#b08040'],f:450},{id:'nane',ad:'Camlı nane kapı',b:{hag:0.08},m:'dr_front',leaf:1,flip:1,c:['#5a8a7a','#a8c8b8'],f:650}]},
 zem:{ad:'Zemin',o:[{id:'tahta',ad:'Ahşap tahta',c:['#7a4a2a','#6c4024'],f:0},{id:'tas',ad:'Taş döşeme',b:{rep:0.08},m:'fl_stone',c:['#8a8a90','#6a6a70'],f:750},{id:'cini',ad:'Damalı çini',b:{rep:0.12},m:'fl_pink',c:['#f0a0b8','#202020'],f:950}]},
 hal:{ad:'Halı',o:[{id:'yuvarlak',ad:'Yuvarlak halı',m:'round_rug',c:['#b86a40'],f:0},{id:'cerceve',ad:'Çerçeveli halı',b:{rep:0.05},m:'rg_jarlan',c:['#9ab0b8','#e8e4dc'],f:250},{id:'kilim',ad:'Renkli kilim',b:{rep:0.07},m:'rg_akim',c:['#c84a6a','#e8c040'],f:350}]},
 ekm:{ad:'Bekleme köşesi',o:[{id:'yok',ad:'Yok',c:['#d8ccb4'],f:0},{id:'sandalye',ad:'Ahşap sandalye',m:'km_chair',c:['#c89060'],f:250,pat:0.1},{id:'salincak',ad:'Sallanan sandalye',m:'km_cabin',c:['#d8a070'],f:600,pat:0.18},{id:'koltuk',ad:'Rahat koltuk',m:'km_couch',c:['#7a9aa8'],g:12,pat:0.3}]},
 mat:{ad:'Kesim matı',o:[{id:'yesil',ad:'Yeşil mat',c:['#3d5a3a','#577a52'],f:0},{id:'mavi',ad:'Mavi mat',b:{cut:0.01},c:['#2f4a6a','#5a7a9a'],f:120},{id:'gri',ad:'Gri mat',b:{cut:0.01},c:['#4a4c50','#74787e'],f:120},{id:'bordo',ad:'Bordo mat',b:{cut:0.01},c:['#6a2a2a','#9a5048'],f:150},{id:'deri',ad:'Deri altlık',b:{cut:0.02},c:['#6a4428','#9a7048'],f:220},{id:'gece',ad:'Gece siyahı, altın çizgili',b:{cut:0.03},c:['#242424','#c8a64a'],g:8},{id:'kece',ad:'Yumuşak keçe altlık',b:{cut:0.03},m:'mt_mouse',c:['#3a3e44','#3a3e44'],f:300},{id:'hasir',ad:'Çerçeveli hasır altlık',b:{cut:0.03},m:'mt_doorPoly',c:['#d8c8a0','#8a6a40'],f:380}]},
 vit:{ad:'Vitrin rafları',o:[{id:'std',ad:'Duvar rafları',c:['#6e4122','#8a5a34'],f:0},{id:'kitap',ad:'Basamaklı kitaplık',b:{vit:0.12},m:'km_books',c:['#8a4a2a'],f:550},{id:'raf',ad:'Modern dikey raf',b:{vit:0.08},m:'km_vshelf',c:['#2a2a2a'],f:450}]},
 mzk:{ad:'Müzik kutusu',o:[{id:'teyp',ad:'Teyp',m:'mz_boom',c:['#c8d0d4','#303840'],f:0},{id:'radyo',ad:'Radyo',b:{tip:0.05},m:'mz_radio',c:['#303030','#c83030'],f:450},{id:'gramo',ad:'Gramofon',b:{tip:0.1},m:'mz_gramo',c:['#c8a040','#6a4a2a'],f:950}]},
 cer2:{ad:'Duvar süsü',o:[{id:'yok',ad:'Yok',c:['#d8ccb4'],f:0},{id:'cerceve',ad:'Resim çerçevesi',c:['#bd5410','#38bdd4'],f:90}]},
 tav:{ad:'Tavan lambası',o:[{id:'sarkit',ad:'Sarkıt lamba',c:['#3b2616','#ffdd99'],f:0},{id:'fener',ad:'Asma fener',b:{cust:0.06},m:'lamp_lantern',c:['#8a8f96','#f2c66a'],f:650},{id:'metal',ad:'Metal tavan lambası',b:{cust:0.1},m:'lamp_ceil',c:['#d8d4cc','#f4f0e6'],f:900}]},
 mlm:{ad:'Masa lambası',o:[{id:'klasik',ad:'Gri masa lambası',m:'light_desk',c:['#6a6a6a','#e8e0c8'],f:0},{id:'mimar',ad:'Lacivert mimar lambası',b:{q:0.02},m:'lamp_desk2',c:['#1f3a6a','#d8d8d8'],f:550},{id:'abajur',ad:'Krem abajur',b:{q:0.03},m:'lamp_round',c:['#f2ead0','#a8c0c4'],f:800}]},
 duv:{ad:'Duvar',o:[{id:'toprak',ad:'Toprak sıva',c:['#9a6a42'],f:0},{id:'krem',ad:'Krem badana',c:['#d8c4a0'],f:120},{id:'gok',ad:'Gök mavisi',c:['#7a9ab0'],f:160},{id:'nar',ad:'Nar kırmızısı',c:['#9a4a3a'],f:160},{id:'lavanta',ad:'Lavanta',c:['#9a88b8'],g:10},{id:'zumrut',ad:'Zümrüt yeşili',c:['#3f7a5a'],g:12}]}};
function decoSel(k){if(typeof PV!=='undefined'&&PV&&PV.k===k)return PV.o;const id=G.deco&&G.deco.sel[k];return DECO[k].o.find(o=>o.id===id)||DECO[k].o[0]}
let ES1=null,ES2=null,ESL=null;
/* dekor artıları: her seçili dekorun b alanı toplanır */
function dB(k){let v=0;try{Object.keys(DECO).forEach(c=>{const o=decoSel(c);if(o&&o.b&&o.b[k])v+=o.b[k]})}catch(e){}return v}
function decoBonTxt(b){const T={cust:'müşteriler %N daha sık gelir',q:'üretim kalitesi +%N',hag:'pazarlıkta %N daha yüksek fiyat',rep:'teslimatta %N şansla +1 itibar',tip:'4★ ve üstünde %N bahşiş',vit:'vitrin ürünleri %N daha çok ilgi görür',cut:'kesim adımları +%N'};return Object.entries(b).map(([k,v])=>T[k].replace('N',Math.round(v*100))).join(' · ')}
/* tavan lambası: dokununca aç/kapa (ışık hafifçe azalır, ampul söner) */
var LAMPON=true;const LMC=new Map();
function lampLook(){const on=LAMPON;const dim=(m)=>{if(!LMC.has(m))LMC.set(m,m.color.clone());const c0=LMC.get(m);m.color.copy(c0);if(!on)m.color.multiplyScalar(0.35)};
 try{dim(bulbL.material)}catch(e){}if(ESL)['tav.fener','tav.metal'].forEach(k=>{const g=ESL[k];if(g)g.traverse(o=>{if(!o.isMesh)return;[].concat(o.material).forEach(m=>{const c0=LMC.get(m)||m.color;const hsl={};c0.getHSL(hsl);if(hsl.l>0.55||/Light|lamp|glass/i.test(m.name||''))dim(m)})})});
 if(lamp.visible)lamp.intensity=1.4*(on?1:0.72)}
function lampToggle(){LAMPON=!LAMPON;if(G.deco)G.deco.lamp=LAMPON?1:0;lampLook();sf('click',0.5)||sfx.tap();save()}
{let lp=null;canvas.addEventListener('pointerdown',e=>{lp=(view==='home'&&!UF&&G.phase!=='craft'&&!switching)?{x:e.clientX,y:e.clientY,t:performance.now()}:null});
 canvas.addEventListener('pointerup',e=>{if(!lp||Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>8||performance.now()-lp.t>450){lp=null;return}lp=null;setRay(e);const tv=decoSel('tav').id,G0=tv==='sarkit'?CL0:ESL&&ESL['tav.'+tv];if(G0&&ray.intersectObject(G0,true)[0])lampToggle()})}
function decoPat(){try{return decoSel('ekm').pat||0}catch(e){return 0}}const DKIC={};
function decoIcon(o){if(!o.m)return null;if(DKIC[o.m])return DKIC[o.m];if(!GLC[o.m]){glb(o.m,()=>{if(modalMode==='deko')openDeco()});return null}try{DKIC[o.m]=snap(o.leaf?leafOf(o.m):GLC[o.m].scene.clone(true))}catch(e){}return DKIC[o.m]||null}
function decoExtra(){if(!ES1){ES1=new THREE.Group();ES1.visible=false;S.add(ES1);place('drafting_table',{par:ES1,x:2.25,z:-0.7,w:1.05,ry:-Math.PI/2});ES2=new THREE.Group();ES2.visible=false;S.add(ES2);place('picture_frame',{par:ES2,x:2.35,y:1.75,z:-3.66,h:0.42,ry:-Math.PI/2})}ES1.visible=false;ES2.visible=decoSel('cer2').id==='cerceve';
 if(!ESL){ESL={};const mk=(k,n,o)=>{const g=new THREE.Group();g.visible=false;S.add(g);place(n,Object.assign({par:g},o));ESL[k]=g};
  const fl=(k,n,sz)=>{const g=new THREE.Group();ESL[k]=g;g.visible=false;glb(n,()=>{try{const t=fitM(n,{w:sz});const bb=new THREE.Box3().setFromObject(t),dy=0.027-bb.max.y;const G2=new THREE.Group();for(let i=0;i*sz<6-1e-3;i++)for(let j=0;j*sz<9-1e-3;j++){const c=t.clone();c.position.set(-3+sz/2+i*sz,dy,-4.5+sz/2+j*sz);G2.add(c)}G2.traverse(x=>{if(x.isMesh){x.castShadow=false;x.receiveShadow=true}});S.add(G2);try{mergeStatic({scene:G2})}catch(e){}S.remove(G2);g.add(G2);S.add(g);decoExtra()}catch(e){}})};
  mk('ekm.sandalye','km_chair',{x:2.02,z:-0.55,h:0.95,ry:-Math.PI/2});mk('ekm.salincak','km_cabin',{x:1.82,z:-0.55,h:1.0,ry:Math.PI/2});mk('ekm.koltuk','km_couch',{x:2.05,z:-0.55,h:0.85,ry:-Math.PI/2});
  const mm=(k,n,rot)=>{const g=new THREE.Group();g.visible=false;S.add(g);ESL[k]=g;glb(n,()=>{try{const s=GLC[n].scene.clone(true),w=new THREE.Group();s.rotation.y=rot||0;w.add(s);w.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(w),z=bb.getSize(V(0,0,0));w.scale.set(1.36/z.x,0.008/z.y,1.0/z.z);w.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(w);w.position.set(-(bb.min.x+bb.max.x)/2,Y-0.005-bb.min.y,1.66-(bb.min.z+bb.max.z)/2);w.traverse(x=>{if(x.isMesh){x.castShadow=false;x.receiveShadow=true}});g.add(w)}catch(e){}})};
  mm('mat.kece','mt_mouse',Math.PI/2);mm('mat.hasir','mt_doorPoly',Math.PI/2);
  fl('zem.tas','fl_stone',1.0);fl('zem.cini','fl_pink',0.75);
  mk('hal.cerceve','rg_jarlan',{x:-1.45,y:0.03,z:-2.55,w:1.7,ry:Math.PI/2});mk('hal.kilim','rg_akim',{x:-1.45,y:0.03,z:-2.55,w:1.8});
  [-2.25,-1.3,-0.35].forEach((z,j)=>{mk('vit.kitap#'+j,'km_books',{x:2.79,z,h:2.2,ry:-Math.PI/2});mk('vit.kitap#L'+j,'km_books',{x:-2.79,z,h:2.2,ry:Math.PI/2});mk('vit.raf#L'+j,'km_vshelf',{x:-2.82,z,h:2.4,ry:-Math.PI/2,cb:w=>w.traverse(x=>{if(x.isMesh)[].concat(x.material).forEach(m=>m.color.set('#3a3430'))})});mk('vit.raf#'+j,'km_vshelf',{x:2.82,z,h:2.4,ry:Math.PI/2,cb:w=>w.traverse(x=>{if(x.isMesh)[].concat(x.material).forEach(m=>m.color.set('#3a3430'))})})});
  mk('mzk.teyp','mz_boom',{x:-1.0,y:1.085,z:1.08,h:0.2,ry:Math.PI+0.35});mk('mzk.radyo','mz_radio',{x:-1.0,y:1.085,z:1.08,h:0.24,ry:0.35});mk('mzk.gramo','mz_gramo',{x:-1.0,y:1.085,z:1.08,h:0.42,ry:0.35});
  mk('tav.fener','lamp_lantern',{x:0,y:2.5,z:0.6,h:0.75});mk('tav.metal','lamp_ceil',{x:0,y:2.3,z:0.6,h:0.95});
  mk('mlm.mimar','lamp_desk2',{x:1.02,y:1.085,z:1.08,h:0.36,ry:-0.9,cb:w=>w.traverse(x=>{if(x.isMesh)[].concat(x.material).forEach(m=>{if(/Metal/.test(m.name))m.color.set('#2f5a9a')})})});mk('mlm.abajur','lamp_round',{x:1.02,y:1.085,z:1.08,h:0.36,ry:-2.4})}
 const SEL={};['tav','mlm','zem','hal','ekm','mzk','vit','mat'].forEach(k=>SEL[k]=decoSel(k).id);CL0.visible=SEL.tav==='sarkit';DL0.visible=SEL.mlm==='klasik';FLPK.forEach(m=>m.visible=SEL.zem==='tahta');MATG.visible=!decoSel('mat').m;RG0.visible=SEL.hal==='yuvarlak';
 Object.entries(ESL).forEach(([k,g])=>{const [a,b]=k.split('#')[0].split('.');g.visible=SEL[a]===b});doorApply();vitLayout(SEL.vit);LAMPON=!(G.deco&&G.deco.lamp===0);lampLook()}
/* vitrin raf düzeni: ürün yerleri seçilen rafa göre */
var VSC=1.05;let VLAY=null;function vitLayout(id){if(VLAY===id)return;VLAY=id;VSC=id==='std'?1.05:0.72;VBD.forEach(b=>b.visible=id==='std');VBDL.forEach(b=>b.visible=id==='std');if(typeof SHO0!=='undefined')SHO0.visible=id==='std';const Z=[-2.25,-1.3,-0.35],LV={std:null,kitap:[0.91,1.34,1.77],raf:[0.725,1.385,2.057]}[id];
 VSL.forEach((p,i)=>{const k=Math.floor(i/3),j=i%3;if(!LV)p.set(2.7,0.93+k*0.7,-2.3+j*0.85);else p.set(id==='kitap'?2.79:2.82,LV[k]+0.01,Z[j])});
 LSI.forEach(([g,k,j])=>{g.scale.setScalar(id==='std'?0.85:0.62);if(!LV)g.position.set(-2.7,0.93+k*0.7,-2.3+j*0.85);else g.position.set(id==='kitap'?-2.79:-2.82,LV[k]+0.01,Z[j])});try{VL.forEach((l,i)=>l.pos.set(VSL[i].x,VSL[i].y-0.03,VSL[i].z));vitrinSync()}catch(e){}}
function leafOf(n){const s=GLC[n].scene.clone(true),rm=[];s.traverse(x=>{if(x.isMesh&&[].concat(x.material).some(m=>/Stone|carpet/i.test(m.name||'')))rm.push(x)});rm.forEach(x=>x.parent&&x.parent.remove(x));return s}
const DOORW=1.24;function doorApply(){if(!DOORH)return;const o=decoSel('kapi');if(DOORH.userData.kd===o.id)return;if(!DOORH.userData.d0)DOORH.userData.d0=DOORH.children[0];
 if(o.leaf&&!GLC[o.m]){glb(o.m,()=>doorApply());return}DOORH.children.slice().forEach(c=>DOORH.remove(c));
 if(!o.leaf)DOORH.add(DOORH.userData.d0);else{const d=leafOf(o.m);d.rotation.set(0,0,0);d.position.set(0,0,0);d.scale.set(1,1,1);if(o.flip)d.rotation.y=Math.PI;const w=new THREE.Group();w.add(d);let b=fitModel(w,2.3);const bw=b.max.x-b.min.x;w.scale.x*=DOORW/bw;b=new THREE.Box3().setFromObject(w);w.position.set(-b.min.x,-b.min.y,-(b.min.z+b.max.z)/2);w.traverse(x=>{if(x.isMesh)x.castShadow=true});DOORH.add(w)}DOORH.userData.kd=o.id}
function decoApply(){try{decoExtra()}catch(e){}const t=decoSel('tez'),r=decoSel('raf'),c=decoSel('cer'),d=decoSel('duv');CTB.color.set(t.c[0]);CTT.color.set(t.c[1]);RFA.color.set(r.c[0]);RFB.color.set(r.c[1]);beam.color.set(c.c[0]);{const mt=decoSel('mat');MATB.color.set(mt.c[0]);MATL.color.set(mt.c[1])}wallM.color.set(d.c[0]);
if(DOORH&&!decoSel('kapi').leaf){DOORH.traverse(o=>{if(o.isMesh){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(!m.userData.c0)m.userData.c0=m.color.clone();m.color.copy(m.userData.c0);if(c.c[1])m.color.lerp(new THREE.Color(c.c[1]),0.75)})}});DOORH.userData.dk=c.id}}
function openDeco(){if(!G.deco)G.deco={own:{},sel:{}};let h=BKH+'Dekorcu</h3><p>Dükkânını kendine göre düzenle. Aldığın görünümler senin olur, istediğin an geri dönebilirsin. Denemek için renklere dokun.</p>';
 Object.entries(DECO).forEach(([k,cat])=>{h+=`<div class="grp">${cat.ad}</div>`;cat.o.forEach(o=>{const own=(!o.f&&!o.g)||G.deco.own[k+'.'+o.id],sel=decoSel(k).id===o.id;
  h+=`<div class="row"><div class="ic"${sel?'':` data-pv="${k}.${o.id}"`} style="display:flex;gap:2px;align-items:center;justify-content:center;${sel?'':'cursor:pointer'}">${(()=>{const di=decoIcon(o);return di?`<img src="${di}" alt="" style="width:100%;height:100%">`:o.c.filter(Boolean).map(x=>`<i style="display:block;width:16px;height:30px;border-radius:5px;background:${x};border:1.5px solid var(--ln)"></i>`).join('')})()}</div><div class="n">${o.ad}<small>${own?'Senin':o.g?'<b class="gemc">'+o.g+' 💎</b> · özel':o.f+' altın'}${o.pat?' · müşteriler %'+Math.round(o.pat*100)+' daha sabırlı':''}${o.b?' · '+decoBonTxt(o.b):''}</small></div>${sel?'<b>Seçili</b>':`<button class="btn ${own?'l':'g'}" data-dk="${k}.${o.id}">${own?'Seç':'Satın al'}</button>`}</div>`})});
 h+=skRows();openSheet('deko',h+closeBtn);skWire();ui.sheet.querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.pv.split('.');pvStart(k,id)});wire();$('mBack').onclick=()=>{sfx.tap();mTab='hub';renderMarket()};ui.sheet.querySelectorAll('[data-dk]').forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.dk.split('.'),o=DECO[k].o.find(x=>x.id===id),own=(!o.f&&!o.g)||G.deco.own[k+'.'+id];
  if(!own&&o.g){if((G.elmas||0)<o.g){toast(`${o.g} 💎 gerekli`,1300);return}if(!armBuy('d'+k+id,`${o.ad} alınsın mı? ${o.g} 💎`))return;G.elmas-=o.g;G.deco.own[k+'.'+id]=1;buyArm=null;sfx.fan&&sfx.fan();hud()}
  else if(!own){if(G.gold<o.f){toast(`${o.f} altın gerekli`,1300);return}if(!armBuy('d'+k+id,`${o.ad} alınsın mı? ${o.f} altın`))return;G.gold-=o.f;G.deco.own[k+'.'+id]=1;buyArm=null;sfx.coin()}else sfx.tap();
  G.deco.sel[k]=id;decoApply();save();refresh();openDeco();toast(k==='raf'?'Depo rafları değişti':k==='tez'?'Tezgâh yenilendi':'Dükkân yenilendi',1200)})}
{const g=new THREE.Group();put(g,B(1.4,0.75,0.7),M('#7a4a2a'),0,0.375,0);put(g,B(1.5,0.06,0.8),M('#a8693a'),0,0.78,0);[[-0.68,-0.35],[0.68,-0.35]].forEach(q=>put(g,B(0.06,1.9,0.06),M('#5a3519'),q[0],0.95,q[1]));
 for(let i=0;i<6;i++){const a=put(g,B(0.25,0.04,1.0),M(i%2?'#f0e2c4':'#3f6fa8'),-0.62+i*0.25,1.9,0.0);a.rotation.x=0.25}
 [['#8a5530',-0.45],['#2f6b5a',0],['#9a4a3a',0.45]].forEach(([c,x])=>put(g,B(0.3,0.2,0.25),M(c),x,0.91,0));
 const h=new THREE.Mesh(B(1.8,2,1.3),HID);h.position.y=1;g.add(h);g.position.set(OP+1.3,0,2.7);g.userData.tab='deko';S.add(g);STALLS.push(g);place('stand2',{par:g,swap:1,w:1.45});
 const l=label('pazar',V(OP+1.3,0.05,3.25),null,true);l.el.innerHTML='Dekorcu<small>Dükkân görünümü</small>';LBT.deko=l;l.el.classList.add('stl');l.el.onclick=()=>marketTab('deko')}
const today=()=>new Date().toDateString();
function giftTick(){const [t,av]=chLabel();if(t!==GL.last){GL.el.innerHTML=t;GL.last=t;GL.el.classList.toggle('rdy',av)}}
function claimDaily(){const td=today();if(G.daily===td){toast('Bugünkü hediyeni aldın<br>Yarın yine gel!',1600);return}
const y=new Date(Date.now()-864e5).toDateString();G.streak=G.daily===y?Math.min(7,(G.streak||0)+1):1;G.daily=td;const gold=20+G.streak*10,ks=['hamderi','pamuk','kaucuk','kurum','ceviz','yun','recine','tohum_pamuk','tohum_papatya'],got={};
for(let i=0;i<3;i++){const k=pick(ks);got[k]=(got[k]||0)+1;G.inv[k]++}G.gold+=gold;const gem=G.streak>=7?2:Math.random()<0.2?1:0;if(G.streak>=7)chK().z++;if(gem){G.elmas=(G.elmas||0)+gem;hud();sGem()}else sfx.fan();save();refresh();
openSheet('gift',`${BKH}Günlük hediye</h3><p>${G.streak}. gün · Her gün gelirsen ödül büyür (en çok 7 gün)</p><div class="row"><div class="n"><b>+${gold} altın</b></div></div>${gem?`<div class="row"><div class="n"><b>+${gem} 💎 elmas</b><small>${G.streak>=7?'7 gün üst üste geldin! Zümrüt sandık anahtarı da senin':'Şanslı günündesin'}</small></div></div>`:''}`+Object.entries(got).map(([k,n])=>`<div class="row"><img class="ic" src="${ICON[k]}" alt=""><div class="n">${MATS[k].ad}</div><b>+${n}</b></div>`).join('')+closeBtn);wire();$('mBack').onclick=()=>{sfx.tap();openChests()}}
/* ---------- arka sıra: Takas, Bit pazarı, Mezat dükkânları ---------- */
const ZB=-5.1;[['takas','stalls',-1.35,'Takas','Mal karşılığı mal',{w:2.3,ry:0,ly:1.7}],['bit','m_eskici',1.35,'Bit pazarı','2. el · tamir',{w:1.5,z:5.35}],['mezat','building',1.35,'Mezat','Açık artırma',{w:2.0,ly:2.3}]].forEach(([tab,m,x,ad,sub,o])=>{
 const g=new THREE.Group();const zz=o.z?ZB+o.z:ZB;delete o.z;g.position.set(OP+x,0,zz);S.add(g);const h=new THREE.Mesh(B(1.8,2.4,1.5),HID);h.position.y=1.2;g.add(h);g.userData.tab=tab;STALLS.push(g);
 put(g,B(1.6,0.9,0.9),M('#8a5530'),0,0.45,0);place(m,Object.assign({par:g,swap:1},o));
 const ly=o.ly;delete o.ly;const l=label('pazar',ly?V(OP+x,ly,zz):V(OP+x,0.05,zz+0.6),null,!ly);l.el.innerHTML=`${ad}<small>${sub}</small>`;LBT[tab]=l;l.el.classList.add('stl');l.el.onclick=()=>marketTab(tab)});
function marketTab(t){if(G.phase==='craft'||G.phase==='result'||switching)return;if(t==='gift'){openChests();return}if(t==='deko'){if(fOff('dekor'))return;openDeco();return}if(fOff(t))return;mTab=t;renderMarket()}
[[-1.2,-2.1,'Pazar tezgâhı','Günlük mallar','pazar',0.5],[1.2,-2.1,'Tohumcu','Tohumlar','tohum',0.5],[-1.3,0.25,'Tedarikçi','Toplu sipariş','ted',0.6]].forEach(q=>{const l=label('pazar',V(OP+q[0],0.05,q[1]+q[5]),null,true);l.el.innerHTML=`${q[2]}<small>${q[3]}</small>`;LBT[q[4]]=l;l.el.classList.add('stl');l.el.onclick=()=>marketTab(q[4])});

/* aktif dükkânlar çeşmenin etrafında daire */
{const RA={mezat:1,bit:0.75,tohum:0.5,deko:0.25,gift:0,ted:-0.25,pazar:-0.5,takas:-0.75},RX=3.7,RZ=3.3;
 STALLS.forEach(g=>{const t=g.userData.tab;if(RA[t]==null)return;const a=RA[t]*Math.PI,x=OP+Math.sin(a)*RX,z=PCZ+Math.cos(a)*RZ;g.position.set(x,0,z);g.rotation.y=a+Math.PI;
  const l=LBT[t];if(l){const up=l.pos.y>0.5;l.pos.set(x,up?l.pos.y:0.05,up?z:z+0.85)}})
 const ring=add(new THREE.RingGeometry(1.25,2.55,40),M('#d8c6a0'),OP,0.02,PCZ);ring.rotation.x=-Math.PI/2;ring.castShadow=false;
 [[-5.9,-4.6,0],[5.9,-4.6,0],[-5.9,0.8,0],[5.9,0.8,0]].forEach(([x,z,r])=>place('hedge',{x:OP+x,z,w:1.6,ry:Math.PI/2}));
 [[-6.0,-2.0],[6.0,-1.9],[-6.0,3.2],[6.0,3.0],[-3.2,-6.2],[3.3,-6.2],[-2.3,3.5],[2.4,3.4]].forEach(([x,z],i)=>place('bush',{x:OP+x,z,w:0.75+(i%3)*0.15,ry:i*1.7}));
 /* güney kenarı: alçak taş duvar, çitler, ağaçlar, evler (sahne bütünlüğü) */
 [[-4.6,3.2],[4.6,3.2]].forEach(([x,w])=>{add(B(w,0.42,0.32),M('#cbb994'),OP+x,0.21,5.3);add(B(w+0.06,0.06,0.38),M('#b9a57c'),OP+x,0.45,5.3)});
 [-5.6,-3.6,3.6,5.6].forEach((x,i)=>place('hedge',{x:OP+x,z:5.9,w:1.7,ry:Math.PI/2}));
 [[-6.6,6.2],[6.6,6.4],[-1.7,6.4],[1.7,6.3]].forEach(([x,z],i)=>plant(OP+x,0,z,1.5));
 [-6.2,-3.8,-1.4,1.4,3.8,6.2].forEach((x,i)=>HOUSE(OP+x,8.6,Math.PI,HCOL[(i+2)%6],2.3+(i%3)*0.4,2.2));
}
/* ---------- depo ---------- */
for(let i=0;i<10;i++)add(B(0.66,0.05,9),M(i%2?'#6a4428':'#5e3b22'),OD-3+i*0.66,0,0);
add(B(40,0.05,40),M('#4a3424'),OD,-0.04,0).castShadow=false;
add(B(6.6,7.6,0.15),M('#7a5636'),OD,3.8,-3.25);add(B(0.15,7.6,9),M('#6e4a30'),OD-3.2,3.8,0);add(B(0.15,7.6,9),M('#6e4a30'),OD+3.2,3.8,0);add(B(6.5,0.22,0.3),M('#4e321e'),OD,4.4,-3.1);[-2.4,2.4].forEach(x=>add(B(0.2,0.2,6.2),M('#4e321e'),OD+x,4.5,-0.1));
const GORD=['Ham madde','İşlenmiş','Yardımcı','Tohum'],DEP=[],DROW=[2.95,2.35,1.75,1.15,0.55],DCX=[-1.12,-0.56,0,0.56,1.12];
const RFA=M('#8a5a34'),RFB=M('#5a3519');const RFM=[];[3.45,2.83,2.21,1.59,0.97,0.35].forEach(y=>RFM.push(add(B(4.0,0.06,0.55),RFA,OD,y-0.03,-2.9)));[-2.0,2.0].forEach(x=>RFM.push(add(B(0.1,3.9,0.55),RFB,OD+x,1.95,-2.9)));
RFM.forEach(m=>m.visible=false);DROW.forEach(y=>place('wall_shelf',{x:OD,y:y-0.3,z:-2.88,w:5.9,cb:w=>{w.rotation.y=Math.PI/2;w.scale.x=0.27;w.scale.y=0.5;w.position.y=y-0.5*0.456*5.9/2.3;w.traverse(o=>{if(o.isMesh)o.material=/Top/.test(o.material.name)?RFA:RFB})}}));
place('lounge_chair',{x:OD-2.45,z:-0.45,h:0.75,ry:-2.0});place('box_a',{x:OD+2.5,z:0.2,h:0.5,ry:0.4});place('box_a',{x:OD+2.75,z:-0.35,h:0.4,ry:-0.3});place('trash_can',{x:OD+2.6,z:-1.55,h:0.55});
Object.keys(MATS).sort((a,b)=>GORD.indexOf(MATS[a].g)-GORD.indexOf(MATS[b].g)).forEach((k,i)=>{const [x,y]=slotXY(i%40),o=MATS[k].mk();o.scale.setScalar(1.4);o.position.set(x,y,-2.9);o.visible=false;S.add(o);
const l=label('depo',V(x,y+0.02,-2.62),'',true);l.el.classList.add('dn');l.off=true;const hb=new THREE.Mesh(new THREE.SphereGeometry(0.19,6,5),HID);hb.position.y=0.08;o.add(hb);const dd={k,o,l,n:-1};DEP.push(dd)});
place('round_rug',{x:OD,y:0.03,z:0.4,w:2.4});place('wall_art',{x:-0.12,y:1.3,z:-3.9,h:0.95,ry:Math.PI});const DHIT=new THREE.Mesh(B(6.2,3.0,0.7),HID);DHIT.position.set(OD,1.75,-2.9);S.add(DHIT);

/* ---------- depo/vitrin kapasite ve düzen ---------- */
const CAPS={d:{ad:'Malzeme deposu',v:[100,150,250,400,650],c:[150,300,600,2000]},s:{ad:'Depo ürün rafı',v:[2,4,6,10],c:[100,250,1200]},v:{ad:'Vitrin',v:[3,6,9,12],c:[150,300,1500]}};
function capLv(k){if(!G.cap)G.cap={d:0,s:0,v:0};return G.cap[k]||0}
const OWNER_H='4be73331840233a38bc7128e8f5f66203778469ca1f25f3d2a46de116ba045fc';const capOf=k=>G.owner?99999:CAPS[k].v[capLv(k)],invTotal=()=>Object.values(G.inv).reduce((a,b)=>a+(b>0?b:0),0);
function depoFull(n){if(invTotal()+(n||1)>capOf('d')){toast(`Depo dolu (${invTotal()}/${capOf('d')})<br>Depoda genişlet ya da malzeme kullan`,1900);sfx.bad&&sfx.bad();return true}return false}
const vitCap=()=>capOf('v'),stoCap=()=>capOf('s');
function capUp(k){const L=capLv(k),c=CAPS[k].c[L];if(c==null||G.gold<c)return;G.gold-=c;G.cap[k]=L+1;sfx.coin();sfx.fan();toast(`${CAPS[k].ad}: ${capOf(k)}`,1300);save();refresh();vitrinSync();storeSync();openDepo()}
function toStore(it){if((G.store||[]).length>=stoCap()){toast('Depo ürün rafı dolu',1300);return false}G.store=G.store||[];G.stock=G.stock.filter(x=>x!==it);G.store.push(it);vitrinSync();storeSync();save();refresh();return true}
function toVit(it){if(it&&it.worn){toast('Önce tamir et',1300);return false}if(G.stock.length>=vitCap()){toast('Vitrin dolu',1300);return false}G.store=G.store.filter(x=>x!==it);G.stock.push(it);vitrinSync();storeSync();save();refresh();return true}
const DSTO=new THREE.Group();S.add(DSTO);
function storeSync(){DSTO.clear();(G.store||[]).slice(0,10).forEach((it,i)=>{const p=pr(it),m=p.build(it.col?paintOf(it.col).hex:p.sheet,it.style,{cila:true});m.g.scale.setScalar(0.6);const [sx]=slotXY(i);m.g.position.set(sx,DROW[4]+0.01,-2.85);m.g.rotation.y=0.4;m.g.userData.sid=it.id;DSTO.add(m.g)})}
let DRG=null,DRGJ=false;const DPL=new THREE.Plane(new THREE.Vector3(0,0,1),2.75),DPT=new THREE.Vector3();
function slotXY(i){const c=i%10;return [OD+(c-4.5)*0.57,DROW[Math.floor(i/10)]]}
function depoTap(){if(DRGJ){DRGJ=false;return}
 const hs=ray.intersectObjects(DSTO.children,true)[0];if(hs){let o=hs.object;while(o&&o.userData.sid==null)o=o.parent;const it=o&&(G.store||[]).find(x=>x.id===o.userData.sid);if(it)storeItem(it);return}
 if(ray.intersectObject(DHIT)[0])openDepo()}
function storeItem(it){openSheet('item',`<h3>${pr(it).ad}</h3><p>${desc(it)} · ${'★'.repeat(it.stars)} · Depoda</p><div class="pk"><button class="btn g" id="tvB">Vitrine koy</button></div>`+closeBtn);wire();$('tvB').onclick=()=>{if(toVit(it)){closeSheet();toast('Vitrine kondu',1100)}}}
addEventListener('pointerdown',e=>{if(view!=='depo'||switching||e.target!==canvas||G.phase==='craft')return;setRay(e);const vis=DEP.filter(d=>d.o.visible).map(d=>d.o),h=ray.intersectObjects(vis,true)[0];if(!h)return;let o=h.object;while(o&&!vis.includes(o))o=o.parent;const d=DEP.find(x=>x.o===o);if(!d)return;
 e.stopImmediatePropagation();DRG={d,id:e.pointerId,x0:e.clientX,y0:e.clientY,mv:false};DRGJ=true;d.l.el.classList.add('rdy');sfx.tap()},true);
addEventListener('pointermove',e=>{if(!DRG||e.pointerId!==DRG.id)return;e.stopImmediatePropagation();if(Math.hypot(e.clientX-DRG.x0,e.clientY-DRG.y0)>6)DRG.mv=true;setRay(e);if(ray.ray.intersectPlane(DPL,DPT)){const o=DRG.d.o;o.position.set(clamp(DPT.x,OD-1.9,OD+1.9),clamp(DPT.y-0.1,0.3,3.5),-2.72);DRG.d.l.pos.set(o.position.x,o.position.y+0.02,-2.5)}},true);
function dragEnd(e){if(!DRG||(e&&e.pointerId!==DRG.id))return;e&&e.stopImmediatePropagation();const d=DRG.d;d.l.el.classList.remove('rdy');const mv=DRG.mv;DRG=null;setTimeout(()=>DRGJ=false,50);
 if(!mv){toast('Malzemeyi tutup istediğin rafa sürükle',1400);depoSync(true);return}
 const px=d.o.position.x,py=d.o.position.y;let bi=0,bd=1e9;for(let i=0;i<40;i++){const [x,y]=slotXY(i),dd=Math.hypot(x-px,(y-py)*1.2);if(dd<bd){bd=dd;bi=i}}
 const SL=G.dSlot||(G.dSlot={}),old=SL[d.k],other=Object.keys(SL).find(k=>SL[k]===bi&&k!==d.k);if(other!=null)SL[other]=old;SL[d.k]=bi;sfx.drop();depoSync(true);save()}
addEventListener('pointerup',dragEnd,true);addEventListener('pointercancel',dragEnd,true);
function depoSync(force){let ch=!!force;DEP.forEach(d=>{const n=G.inv[d.k];if(n!==d.n){d.n=n;ch=true;d.l.el.innerHTML=`${MATS[d.k].ad} <b>${n}</b>`}});if(!ch)return;if(!G.dSlot)G.dSlot={};const SL=G.dSlot,used={};DEP.forEach(d=>{if(d.n>0&&SL[d.k]!=null&&!used[SL[d.k]]&&SL[d.k]<40)used[SL[d.k]]=d.k;else if(!(d.n>0))delete SL[d.k];else delete SL[d.k]});DEP.forEach(d=>{if(d.n>0&&SL[d.k]==null){for(let i=0;i<40;i++)if(!used[i]){used[i]=d.k;SL[d.k]=i;break}}});let j=0;DEP.forEach(d=>{const on=d.n>0&&SL[d.k]!=null;j=on?SL[d.k]:0;d.o.visible=on;d.l.off=!on;if(on){const [x,y]=slotXY(j);d.o.position.set(x,y,-2.9);d.l.pos.set(x,y+0.02,-2.62);j++}})}

/* ---------- alet görünümleri (Dekorcu'dan alınır, kraftta kullanılır) ---------- */
/* m: model, rx/ry/rz: modeli standart aletin duruşuna çevirir, tint: malzeme adına göre renk, b.q: kalite artısı, b.d: dayanıklılık çarpanı */
const SKD={
 makas:{ad:'Makas',e:'✂️',std:'scissors2',o:[
  {id:'std',ad:'Kırmızı saplı makas',m:'scissors2'},
  {id:'yesil',ad:'Yeşil saplı makas',m:'scissors2',tint:{Handle:'#2f7a55'},f:90,b:{d:1.15}},
  {id:'lac',ad:'Lacivert saplı makas',m:'sk_sc1',f:150,b:{q:0.03,d:1.2}},
  {id:'terzi',ad:'İnce terzi makası',m:'sk_sc2',rx:-Math.PI/2,g:12,b:{q:0.06,d:1.5}}]},
 testere:{ad:'Testere',e:'🪚',std:'saw2',o:[
  {id:'std',ad:'Mavi saplı testere',m:'saw2'},
  {id:'usta',ad:'Usta testeresi',m:'sk_saw1',rz:Math.PI/2,f:240,b:{q:0.04,d:1.3}},
  {id:'kizil',ad:'Kızıl saplı usta testeresi',m:'sk_saw1',rz:Math.PI/2,tint:{'795548':'#9a3020'},g:14,b:{q:0.06,d:1.6}}]},
 bicak:{ad:'Bıçak',e:'🔪',std:null,o:[
  {id:'std',ad:'Yarım ay bıçağı'},
  {id:'av',ad:'Av bıçağı',m:'sk_kn2',rx:-Math.PI/2,f:200,b:{q:0.04,d:1.2}},
  {id:'sus',ad:'Altın kabzalı bıçak',m:'sk_kn1',rx:-Math.PI/2,g:15,b:{q:0.07,d:1.5}}]},
 cekic:{ad:'Çekiç',e:'🔨',std:'m_hammer',o:[
  {id:'std',ad:'Pençeli çekiç',m:'m_hammer'},
  {id:'ceviz',ad:'Ceviz saplı çekiç',m:'m_hammer',tint:{F44336:'#7a4a2a'},f:80,b:{q:0.02}},
  {id:'tok',ad:'Tokmak',m:'sk_hm2',f:160,b:{q:0.04}},
  {id:'cift',ad:'Çift başlı çekiç',m:'sk_hm1',rx:-Math.PI/2,g:18,b:{q:0.07}}]},
 balta:{ad:'Balta',e:'🪓',std:'axe',o:[
  {id:'std',ad:'Odun baltası',m:'axe'},
  {id:'tas',ad:'Kızıl saplı balta',m:'sk_ax2',f:180,b:{q:0.04}},
  {id:'cift',ad:'Çift ağızlı balta',m:'sk_ax1',g:20,b:{q:0.07}}]}};
function skSel(cat){const id=G.deco&&G.deco.sel&&G.deco.sel['sk_'+cat],c=SKD[cat];return c.o.find(o=>o.id===id)||c.o[0]}
function skOwn(cat,o){return (!o.f&&!o.g)||!!(G.deco&&G.deco.own['sk.'+cat+'.'+o.id])}
function skBon(o){const b=o.b||{},t=[];if(b.q)t.push(`+%${Math.round(b.q*100)} kalite`);if(b.d)t.push(`%${Math.round((b.d-1)*100)} daha geç körelir`);return t.join(' · ')}
/* seçili görünümün modelini standart aletin duruşunda hazırlar; yüklenmemişse yükleyip sonra yeniden uygular */
function skBuild(cat,o){if(!o.m)return null;const nm='_sk_'+cat+'_'+o.id;if(GLC[nm])return nm;const g=GLC[o.m];if(!g){glb(o.m,()=>skApply());return null}
 const s=g.scene.clone(true),w=new THREE.Group();s.rotation.set(o.rx||0,o.ry||0,o.rz||0);w.add(s);
 if(o.tint)s.traverse(x=>{if(!x.isMesh)return;const ms=[].concat(x.material).map(m=>{for(const k in o.tint)if(m.name&&m.name.includes(k)){m=m.clone();m.color.set(o.tint[k])}return m});x.material=ms.length===1?ms[0]:ms});
 w.updateMatrixWorld(true);GLC[nm]={scene:w};return nm}
function skA(cat,std){const o=skSel(cat);if(!o.m||(o.m===std&&!o.tint&&!o.rx&&!o.rz))return std;return skBuild(cat,o)||std}
function skSwap(key,nm,opt,pos,keepRot){const i=TL[key]&&TL[key].children[0];if(!i)return;i.children.slice().forEach(c=>{if(c.userData.sk)i.remove(c)});
 if(!nm){i.children.forEach(c=>c.visible=!c.userData.glb);return}const w=fitM(nm,opt);if(!w)return;w.userData.sk=1;w.position.set(pos[0],pos[1],pos[2]);w.traverse(x=>{if(x.isMesh)x.castShadow=true});i.children.forEach(c=>c.visible=false);i.add(w)}
function skApply(){try{
 skSwap('sw',skA('testere','saw2'),{w:0.3},[0,-0.004,-0.04]);
 skSwap('ax',skA('balta','axe'),{rz:Math.PI,h:0.36},[0,-0.005,0]);
 {const n=skA('makas','scissors2');if(GLC[n]){skSwap('sc',n,{rx:-Math.PI/2,w:0.22},[0,0,0.1]);const i=TL.sc.children[0];i.position.set(0,0.012,0);i.rotation.x=-0.25}else glb('scissors2',()=>skApply())}
 {const o=skSel('bicak');skSwap('kn',o.m?skBuild('bicak',o):null,{w:0.2},[0,0,0.09])}
 skA('cekic','m_hammer');skA('balta','axe');if(typeof K!=='undefined'&&K&&G.phase!=='craft')K.axR=null}catch(e){}}
setTimeout(skApply,2500);
/* kraftta hangi aletin kullanıldığı ve görünümün artısı */
function skCatNow(){const s=K&&K.st;if(!s)return null;if(s.t==='trace')return {sc:'makas',sw:'testere',kn:'bicak',ax:'balta'}[cutKind()]||null;if(s.t==='hammer')return 'cekic';if(s.t==='rub'&&(s.k==='incelt'||s.k==='oy'))return 'bicak';return null}
function skQ(s){try{const c=skCatNow();if(!c||!(s>0))return s;const o=skSel(c);return o.b&&o.b.q?Math.min(1,s+o.b.q):s}catch(e){return s}}
function skSaveWear(id){const o=SKD[id]&&skSel(id);return !!(o&&o.b&&o.b.d&&Math.random()<1-1/o.b.d)}
/* ikonlar: küçük ikon satırda, büyük ikon önizlemede */
const SKIC={};
function skIcon(cat,o,big){const k=cat+'.'+o.id+(big?'.b':'');if(SKIC[k])return SKIC[k];let ob=null;if(!o.m){const i=TL[{bicak:'kn'}[cat]]&&TL[{bicak:'kn'}[cat]].children[0];if(!i)return null;ob=new THREE.Group();i.children.forEach(c=>{if(c.userData.sk)return;const k=c.clone(true);k.visible=true;ob.add(k)});ob.rotation.x=-0.35}else{const nm=skBuild(cat,o);if(!nm)return null;ob=GLC[nm].scene.clone(true)}
 try{if(big){IR.setSize(256,256)}SKIC[k]=snap(ob);if(big)IR.setSize(96,96)}catch(e){IR.setSize(96,96)}return SKIC[k]}
function skRows(){let h=`<div class="grp">Alet görünümleri</div><p class="chint" style="margin:0 0 4px">Aldığın alet kraftta elinde olur. Özel aletler daha temiz iş çıkarır ya da daha geç körelir. Görmek için resmine dokun.</p>`;let miss=false;
 Object.entries(SKD).forEach(([cat,c])=>{h+=`<div class="grp" style="opacity:.75;font-size:13px">${c.e} ${c.ad}</div>`;const sel=skSel(cat);
  c.o.forEach(o=>{const own=skOwn(cat,o),ic=skIcon(cat,o);if(o.m&&!ic)miss=true;const bon=skBon(o);
   h+=`<div class="row"><div class="ic" data-skp="${cat}.${o.id}" style="display:grid;place-items:center;cursor:pointer;font-size:24px">${ic?`<img src="${ic}" alt="" style="width:100%;height:100%">`:c.e}</div><div class="n">${o.ad}<small>${own?'Senin':o.g?'<b class="gemc">'+o.g+' 💎</b> · özel':o.f+' altın'}${bon?' · '+bon:''}</small></div>${sel.id===o.id?'<b>Seçili</b>':`<button class="btn ${own?'l':'g'}" data-sk="${cat}.${o.id}">${own?'Seç':'Satın al'}</button>`}</div>`})});
 if(miss)setTimeout(()=>{if(modalMode==='deko')openDeco()},900);return h}
function skBuy(cat,id){const o=SKD[cat].o.find(x=>x.id===id);if(!o)return false;const own=skOwn(cat,o),key='sk.'+cat+'.'+id;
 if(!own&&o.g){if((G.elmas||0)<o.g){toast(`${o.g} 💎 gerekli`,1300);return false}if(!armBuy('s'+key,`${o.ad} alınsın mı? ${o.g} 💎`))return false;G.elmas-=o.g;G.deco.own[key]=1;buyArm=null;sfx.fan&&sfx.fan();hud()}
 else if(!own){if(G.gold<o.f){toast(`${o.f} altın gerekli`,1300);return false}if(!armBuy('s'+key,`${o.ad} alınsın mı? ${o.f} altın`))return false;G.gold-=o.f;G.deco.own[key]=1;buyArm=null;sfx.coin()}else sfx.tap();
 G.deco.sel['sk_'+cat]=id;skApply();save();refresh();toast(`${SKD[cat].e} ${o.ad} artık elinde`,1300);return true}
function skWire(){ui.sheet.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const [c,id]=b.dataset.sk.split('.');if(skBuy(c,id))openDeco()});
 ui.sheet.querySelectorAll('[data-skp]').forEach(b=>b.onclick=()=>{const [c,id]=b.dataset.skp.split('.');skPreview(c,id)})}
function skPreview(cat,id){const c=SKD[cat],o=c.o.find(x=>x.id===id);if(!o)return;sfx.tap();const own=skOwn(cat,o),sel=skSel(cat).id===id,ic=skIcon(cat,o,true),bon=skBon(o);
 let h=`<h3 class="bkh"><button class="bkb" id="skBk" aria-label="Geri">‹</button>${o.ad}</h3><div style="display:grid;place-items:center;margin:6px 0 10px;background:#fbf6ea;border:2px solid var(--ln);border-radius:16px;min-height:200px">${ic?`<img src="${ic}" alt="" style="width:220px;height:220px">`:`<div style="font-size:80px">${c.e}</div>`}</div>`;
 h+=`<p style="margin:0 0 6px">${c.ad} · ${own?'Senin':o.g?'<b class="gemc">'+o.g+' 💎</b>':o.f+' altın'}</p><p class="chint" style="margin:0 0 10px">${bon||'Standart alet, ek artısı yok.'}</p>`;
 h+=`<div style="display:flex;gap:8px;justify-content:center">${sel?'<b>Seçili</b>':`<button class="btn ${own?'l':'g'}" id="skGo">${own?'Seç':'Satın al'}</button>`}<button class="btn l" id="skX">Geri</button></div>`;
 openSheet('skpv',h);const back=()=>{sfx.tap();openDeco()};$('skBk').onclick=back;$('skX').onclick=back;const g=$('skGo');if(g)g.onclick=()=>{if(skBuy(cat,id))openDeco()}}
/* dekor önizleme: satın almadan dükkânda dene */
var PV=null,PVok=false;
function pvStart(k,id){const o=DECO[k].o.find(x=>x.id===id);if(!o)return;sfx.tap();PV={k,o};decoApply();closeSheet();const v=k==='raf'?'depo':'home';PVok=true;go(v);PVok=false;
 let b=$('pvB');if(!b){b=document.createElement('div');b.id='pvB';(ui.act&&ui.act.parentNode||document.body).appendChild(b)}
 const own=(!o.f&&!o.g)||G.deco.own[k+'.'+id];
 b.innerHTML=`<div class="pvT"><b>${o.ad}</b><small>${DECO[k].ad} · önizleme</small></div><button class="btn l" id="pvN">Vazgeç</button><button class="btn g" id="pvY">${own?'Seç':o.g?o.g+' 💎 Al':o.f+' altın Al'}</button>`;show(b,true);
 $('pvN').onclick=()=>{pvEnd();pvBack()};$('pvY').onclick=()=>{pvEnd();pvBack(k+'.'+id)}}
function pvEnd(){if(!PV)return;PV=null;try{decoApply()}catch(e){}const b=$('pvB');if(b)show(b,false)}
function pvBack(dk){PVok=true;go('pazar');PVok=false;setTimeout(()=>{if(G.phase==='craft')return;openDeco();if(dk){const b=ui.sheet.querySelector(`[data-dk="${dk}"]`);if(b){b.scrollIntoView({block:'center'});b.click()}}},view==='pazar'?50:750)}

/* ---------- sandıklar: günlük hediyeye ek, altın/elmas/anahtarla açılan sandıklar ---------- */
const CH_COM=['hamderi','pamuk','kutuk','kokboya','civit','ceviz','kaucuk','kurum','yun','recine','papatya','keten','tas','kil','kum','sogut','lavanta','tuy','sut','bakir','demir','koza','bal','balmumu','pirinc','boynuz','atkili','tohum_pamuk','tohum_papatya','tohum_keten','tohum_civit','tohum_kokboya'];
const CH_RARE=['celik','ipek','kece','cam','boya_mor','boya_sari'];
const GEMV=25; /* değer hesabında 1 elmas = 25 altın */
/* com:[adet,min,max] · rare:[şans(1=garanti),adet,max] · gem:[şans,min,max] · gold:[min,max] · ex: özel ödül şansı */
const CHS=[
 {id:'t',ad:'Tahta sandık',m:'ch_2',f:120,d:'4 malzeme · nadir malzeme şansı',com:[4,1,3],rare:[0.25,1,1],gem:[0.05,1,1],gold:[20,40],rep:[0,1]},
 {id:'z',ad:'Zümrüt sandık',m:'ch_1',g:8,d:'4 malzeme, 2 nadir · yüksek elmas şansı · itibar',com:[4,2,4],rare:[1,2,2],gem:[0.6,2,4],gold:[80,150],rep:[2,4],pity:3},
 {id:'k',ad:'Kızıl usta sandığı',m:'ch_3',g:20,d:'5 malzeme, 4 nadir · 6–12 💎 · bol altın ve itibar · özel ödül şansı',com:[5,3,6],rare:[1,4,4],gem:[1,6,12],gold:[300,600],rep:[6,12],ex:0.15}];
/* işe yarayan malzemeler: açık sipariş ve açılmış ürünlerin istedikleri */
function chUseful(){const s=new Set();try{if(G.order&&G.order.p)Object.keys(G.order.p.need).forEach(k=>s.add(k));PRODS.filter(p=>G.unl&&G.unl.includes(p.id)).forEach(p=>Object.keys(p.need).forEach(k=>s.add(k)))}catch(e){}return [...s].filter(k=>MATS[k]&&!CH_RARE.includes(k))}
/* sandıkta çıkabilecek özel ödüller: elmasla alınan alet görünümleri ve dekorlar */
function chExPool(){const a=[];try{Object.entries(SKD).forEach(([c,d])=>d.o.forEach(o=>{if(o.g&&!skOwn(c,o))a.push({t:'sk',c,o})}));Object.entries(DECO).forEach(([k,d])=>d.o.forEach(o=>{if(o.g&&!(G.deco&&G.deco.own[k+'.'+o.id]))a.push({t:'dk',c:k,o})}))}catch(e){}return a}
function chAvg(l){l=l.filter(k=>MATS[k]);return l.reduce((s,k)=>s+mktPrice(k),0)/Math.max(1,l.length)}
function chEV(c){const ac=chAvg(CH_COM),ar=chAvg(CH_RARE),m=(a,b)=>(a+b)/2;let v=c.com[0]*m(c.com[1],c.com[2])*ac+(c.rare[0]>=1?c.rare[1]:c.rare[0])*m(1,c.rare[2])*ar+m(c.gold[0],c.gold[1])+c.gem[0]*m(c.gem[1],c.gem[2])*GEMV+(c.ex||0)*15*GEMV;return Math.floor(v*0.95/10)*10}
function chOdds(c){const t=[];t.push(`${c.com[0]} sıradan malzeme (${c.com[1]}–${c.com[2]} adet, yarısı işine yarayanlardan)`);t.push(c.rare[0]>=1?`${c.rare[1]} nadir malzeme (1–${c.rare[2]} adet)`:`%${Math.round(c.rare[0]*100)} şansla 1 nadir malzeme`);if(c.gold[1])t.push(`${c.gold[0]}–${c.gold[1]} altın`);if(c.rep&&c.rep[1])t.push(c.rep[0]?`${c.rep[0]}–${c.rep[1]} itibar`:`bazen +${c.rep[1]} itibar`);t.push(c.gem[0]>=1?`${c.gem[1]}–${c.gem[2]} 💎 garanti`:`%${Math.round(c.gem[0]*100)} şansla ${c.gem[1]}${c.gem[2]>c.gem[1]?'–'+c.gem[2]:''} 💎`+(c.pity?` · ${c.pity - 1} kez çıkmazsa ${c.pity}.'de en az 2 💎`:''));if(c.ex)t.push(`%${Math.round(c.ex*100)} şansla özel alet görünümü ya da dekor (hepsi sendeyse 10 💎)`);return t}
const CHIC={};
const SVG_GOLD='<svg viewBox="0 0 16 16" style="width:44px;height:44px"><circle cx="8" cy="8" r="7" fill="#e8a915" stroke="#7a5408" stroke-width="1.5"/><circle cx="8" cy="8" r="3.5" fill="none" stroke="#7a5408" stroke-width="1.2"/></svg>';
const SVG_REP='<svg viewBox="0 0 16 16" style="width:44px;height:44px"><path d="M8 1l2.1 4.4 4.8.6-3.5 3.3.9 4.7L8 11.7 3.7 14l.9-4.7L1.1 6l4.8-.6z" fill="#ffcf3a" stroke="#7a5408" stroke-width="1"/></svg>';
const SVG_GEM='<svg viewBox="0 0 16 16" style="width:44px;height:44px"><path d="M4.5 2h7L15 6l-7 8.5L1 6z" fill="#6fd0e8" stroke="#1f5f78" stroke-width="1.2" stroke-linejoin="round"/><path d="M1 6h14M4.5 2L6 6l2 8.5M11.5 2L10 6l-2 8.5M8 2L6 6M8 2l2 4" fill="none" stroke="#1f5f78" stroke-width=".8"/></svg>';
function chIcon(c,big){const k=c.id+(big?'b':'');if(CHIC[k])return CHIC[k];if(!GLC[c.m]){glb(c.m,()=>{if(modalMode==='chest')openChests()});return null}
 try{if(big)IR.setSize(256,256);CHIC[k]=snap(GLC[c.m].scene.clone(true))}catch(e){}if(big)IR.setSize(96,96);return CHIC[k]||null}
function chK(){if(!G.chK||typeof G.chK!=='object')G.chK={t:0,z:0,k:0,p:0};if(G.chK.p==null)G.chK.p=0;return G.chK}
/* sipariş teslim edildikçe anahtar */
function chDeliv(){if(TEMEL)return;const n=G.st&&G.st.deliv||0;if(!n)return;const K2=chK();if(n%15===0){K2.z++;setTimeout(()=>toast('🗝️ Zümrüt sandık anahtarı kazandın!<br>Pazar › Sandıklar',2200),1800)}else if(n%4===0){K2.t++;setTimeout(()=>toast('🗝️ Tahta sandık anahtarı kazandın!<br>Pazar › Sandıklar',2000),1800)}}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function chRoll(c){const got={},add=(k,n)=>{if(!MATS[k])return;got[k]=(got[k]||0)+n};const com=CH_COM.filter(k=>MATS[k]),rare=CH_RARE.filter(k=>MATS[k]),use=chUseful();
 for(let i=0;i<c.com[0];i++)add(use.length&&i%2===0?pick(use):pick(com),rnd(c.com[1],c.com[2]));
 const [rp,rn,rq]=c.rare;if(rp>=1){for(let i=0;i<rn;i++)add(pick(rare),rnd(1,rq))}else if(Math.random()<rp)add(pick(rare),1);
 let gem=Math.random()<c.gem[0]?rnd(c.gem[1],c.gem[2]):0;const K2=chK();if(c.pity){if(gem)K2.p=0;else if(++K2.p>=c.pity){gem=Math.max(2,rnd(c.gem[1],c.gem[2]));K2.p=0}}
 const gold=c.gold[1]?rnd(c.gold[0],c.gold[1]):0,rep=c.rep?rnd(c.rep[0],c.rep[1]):0;let ex=null;if(c.ex&&Math.random()<c.ex){const pool=chExPool();if(pool.length){ex=pick(pool);if(!G.deco)G.deco={own:{},sel:{}};G.deco.own[(ex.t==='sk'?'sk.':'')+ex.c+'.'+ex.o.id]=1}else gem+=10}
 return {got,gem,gold,ex,rep}}
function chLabel(){const k=chK(),n=k.t+k.z+k.k;return G.daily!==today()?['Sandıklar<small>Günlük hediye hazır!</small>',true]:n?[`Sandıklar<small>🗝️ ${n} anahtar</small>`,true]:['Sandıklar<small>Malzeme · elmas</small>',false]}
function openChests(){const K2=chK(),av=G.daily!==today();let h=`<h3>Sandıklar</h3><p>İçinden malzeme, nadir malzeme ve elmas çıkar. Sipariş teslim ettikçe sandık anahtarı kazanırsın.</p>`;
 h+=`<div class="row"><div class="ic" style="display:grid;place-items:center;font-size:30px">${(()=>{const i=chIcon({id:'gift',m:'chest'});return i?`<img src="${i}" alt="" style="width:100%;height:100%">`:'🎁'})()}</div><div class="n">Günlük hediye<small>${av?'Hazır! '+((G.streak||0)+1)+'. gün':'Bugün aldın · yarın yine gel'}</small></div>${av?'<button class="btn g" id="chD">Topla</button>':'<b>✓</b>'}</div>`;
 CHS.forEach(c=>{const ic=chIcon(c),key=K2[c.id]||0;
  h+=`<div class="row chr"><div class="ic" style="display:grid;place-items:center;font-size:28px">${ic?`<img src="${ic}" alt="" style="width:100%;height:100%">`:'🧰'}</div><div class="n">${c.ad}<small>${c.d} · ort. değer ~${chEV(c)} altın${key?` · <b>🗝️ ${key}</b>`:''}${c.f&&!c.g?` · bugün ${chDay().n}/${CHLIM}`:''}</small></div><button class="btn ${key?'l':'g'}" data-ch="${c.id}" ${!key&&c.f&&!c.g&&chDay().n>=CHLIM?'disabled':''}>${key?'Anahtarla aç':c.g?`${c.g} 💎`:c.f+' altın'}</button></div>`});
 h+=`<details class="chod"><summary>Olasılıklar</summary>${CHS.map(c=>`<b>${c.ad}</b><ul>${chOdds(c).map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}<small>Değer hesabında 1 💎 = ${GEMV} altın alınır.</small></details>`;h+=`<p class="chint" style="margin-top:6px">Her 4 teslimatta tahta, her 15 teslimatta zümrüt sandık anahtarı. 7 gün üst üste gelirsen zümrüt anahtarı da hediye.</p>`;
 openSheet('chest',h+closeBtn);wire();const d=$('chD');if(d)d.onclick=()=>{sfx.tap();claimDaily()};
 ui.sheet.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>chOpen(b.dataset.ch))}
const CHLIM=10;function chDay(){const t=today();if(!G.chD||G.chD.d!==t)G.chD={d:t,n:0};return G.chD}
function chOpen(id){const c=CHS.find(x=>x.id===id),K2=chK();if(!c)return;
 if(K2[id]>0){K2[id]--;sfx.tap()}
 else if(c.g){if((G.elmas||0)<c.g){toast(`${c.g} 💎 gerekli`,1300);return}if(!armBuy('ch'+id,`${c.ad} açılsın mı? ${c.g} 💎`))return;G.elmas-=c.g;buyArm=null}
 else{if(chDay().n>=CHLIM){toast(`Bugün ${CHLIM} tahta sandık aldın<br>Yarın yine gel (anahtarla açmak serbest)`,2200);return}if(G.gold<c.f){toast(`${c.f} altın gerekli`,1300);return}if(!armBuy('ch'+id,`${c.ad} açılsın mı? ${c.f} altın`))return;G.gold-=c.f;chDay().n++;buyArm=null}
 const r=chRoll(c);G.st.chO=(G.st.chO||0)+1;Object.entries(r.got).forEach(([k,n])=>G.inv[k]=(G.inv[k]||0)+n);if(r.gem)G.elmas=(G.elmas||0)+r.gem;if(r.gold){G.gold+=r.gold;if(G.st)G.st.earned+=r.gold}if(r.rep){G.rep+=r.rep;try{if(typeof levelUp==='function')levelUp()}catch(e){}}save();hud();refresh();chReveal(c,r);if(r.gem)setTimeout(sGem,700)}
function chReveal(c,r){const ic=chIcon(c,true);const items=[];if(r.gem)items.push(`<div class="it r g"><div class="e">${SVG_GEM}</div><b>+${r.gem}</b><small>Elmas</small></div>`);if(r.gold)items.push(`<div class="it"><div class="e">${SVG_GOLD}</div><b>+${r.gold}</b><small>Altın</small></div>`);if(r.rep)items.push(`<div class="it"><div class="e">${SVG_REP}</div><b>+${r.rep}</b><small>İtibar</small></div>`);
 if(r.ex){const x=r.ex,ic=x.t==='sk'?skIcon(x.c,x.o):null;items.unshift(`<div class="it r x">${ic?`<img src="${ic}" alt="">`:`<div class="e">${x.t==='sk'?SKD[x.c].e:'🖼️'}</div>`}<b>Özel!</b><small>${x.o.ad}${x.t==='sk'?' · Dekorcu\'dan seç':' · dekor'}</small></div>`)}Object.entries(r.got).sort((a,b)=>CH_RARE.includes(b[0])-CH_RARE.includes(a[0])).forEach(([k,n])=>{const rr=CH_RARE.includes(k);items.push(`<div class="it${rr?' r':''}"><img src="${ICON[k]}" alt=""><b>+${n}</b><small>${MATS[k].ad}${rr?' · nadir':''}</small></div>`)});
 const K2=chK(),again=K2[c.id]>0?'Bir daha aç (🗝️)':c.g?`Bir daha aç · ${c.g} 💎`:`Bir daha aç · ${c.f} altın`;
 openSheet('chopen',`<h3 class="bkh"><button class="bkb" id="mBack" aria-label="Geri">‹</button>${c.ad}</h3><div class="chx" id="chX">${ic?`<img src="${ic}" alt="">`:'<div style="font-size:90px">🧰</div>'}<i class="burst"></i></div><div class="loot hide" id="chL">${items.map((x,i)=>x.replace('class="it','style="animation-delay:'+(i*0.12)+'s" class="it')).join('')}</div><div class="hide" id="chB"><div style="display:flex;gap:8px;justify-content:center;margin-top:12px"><button class="btn g" id="chA">${again}</button><button class="btn l" id="chC">Sandıklar</button></div></div>`);
 $('mBack').onclick=()=>{sfx.tap();openChests()};const x=$('chX');x.classList.add('shake');sfx.tap();
 setTimeout(()=>{if(!sf('sandik',0.8))sfx.fan();x.classList.add('open')},850);
 setTimeout(()=>{x.style.display='none';show($('chL'),true);show($('chB'),true);if(r.gem)setTimeout(()=>sfx.coin(),300)},1350);
 $('chA').onclick=()=>chOpen(c.id);$('chC').onclick=()=>{sfx.tap();openChests()}}

/* ---------- oyun durumu ---------- */
const G={gold:320,rep:0,elmas:0,n:1,inv:{},order:null,phase:'idle',step:null,tier:1,first:true,deliv:[],market:[],mktT:0,disc:1,haggled:false};
Object.assign(G,{st:{deliv:0,five:0,earned:0,coll:0,proc:0,harv:0,lost:0,plots:0,sold:0},cat:{},stock:[],sid:0,ach:{},unl:['cuzdan','kemer','ayakkabi'],shop:{ad:'Benim Dükkânım',logo:'star',col:'#a3302a'},snd:true,mus:true,open:true,stLv:{},started:false,day:1,tm:0,night:false,ds:null});
Object.keys(MATS).forEach(k=>G.inv[k]=0);
Object.assign(G.inv,{deri:1,iplik:1,boya_kahve:1,hamderi:1,pamuk:2,tutkal:1});
const TIERS={1:0,2:100,3:400,4:1200,5:3000,6:4500,7:6500,8:9000,9:12000,10:16000},TMAX=10;
const unlocked=p=>!p.ust&&(p.gem?!!(G.gemR&&G.gemR[p.id]):true)&&G.tier>=p.tier&&(!p.after||((G.cat[p.after[0]]||{n:0}).n>=p.after[1]))&&(!p.tools||p.tools.every(t=>G.eq&&G.eq[t]&&G.eq[t].own));
const ACH=[{id:'ilk',ad:'İlk satış',desc:'Bir sipariş teslim et',get:()=>G.st.deliv,goal:1,gold:20},{id:'bes',ad:'Usta işi',desc:'5 yıldızlı bir ürün yap',get:()=>G.st.five,goal:1,gold:30},
{id:'on',ad:'Mahallenin ustası',desc:'10 sipariş teslim et',get:()=>G.st.deliv,goal:10,gold:80},{id:'muk',ad:'Kusursuz el',desc:'5 kez 5 yıldız al',get:()=>G.st.five,goal:5,gold:100},
{id:'zen',ad:'Dolu kasa',desc:'Toplam 1000 altın kazan',get:()=>G.st.earned,goal:1000,gold:100},{id:'top',ad:'Toplayıcı',desc:'50 malzeme topla',get:()=>G.st.coll,goal:50,gold:50},
{id:'isl',ad:'Çalışkan atölye',desc:'Atölyede 20 üretim yap',get:()=>G.st.proc,goal:20,gold:60},{id:'cif',ad:'Çiftçi',desc:'10 hasat yap',get:()=>G.st.harv,goal:10,gold:60},
{id:'ara',ad:'Toprak sahibi',desc:'3 arazi satın al',get:()=>G.st.plots,goal:3,gold:80},{id:'kol',ad:'Tam koleksiyon',desc:'Tüm ürünleri başarıyla üret',get:()=>Object.keys(G.cat).length,goal:PRODS.length,gold:300},
{id:'vit',ad:'Vitrin satıcısı',desc:'Vitrinden 5 ürün sat',get:()=>G.st.sold,goal:5,gold:60},{id:'k3',ad:'Büyük usta',desc:'Kademe 3 ol',get:()=>G.tier,goal:3,gold:150},{id:'k4',ad:'Usta-i kâmil',desc:'Kademe 4 ol',get:()=>G.tier,goal:4,gold:400,gem:5},{id:'k5',ad:'Pîr',desc:'Kademe 5 ol',get:()=>G.tier,goal:5,gold:1000,gem:10},{id:'mq1',ad:'Usta işi',desc:'İlk usta işi ürününü çıkar',get:()=>G.st.mq||0,goal:1,gold:150},{id:'mq10',ad:'Ustalar ustası',desc:'10 usta işi ürün çıkar',get:()=>G.st.mq||0,goal:10,gold:600,gem:3},{id:'ux1',ad:'Sınavı geçtin',desc:'İlk usta sınavını geç',get:()=>G.st.ux||0,goal:1,gold:150},{id:'ux7',ad:'Usta adayı',desc:'7 usta sınavı geç',get:()=>G.st.ux||0,goal:7,gold:500,gem:3},{id:'ux30',ad:'Sınav ustası',desc:'30 usta sınavı geç',get:()=>G.st.ux||0,goal:30,gold:1500,gem:10},{id:'chs',ad:'Sandık avcısı',desc:'10 sandık aç',get:()=>G.st.chO||0,goal:10,gold:300},{id:'kvb',ad:'Kervan başı',desc:'5 kervan seferini tamamla',get:()=>G.st.kv||0,goal:5,gold:400},{id:'cb5',ad:'Seri eller',desc:'Bir kraftta x5 kombo yap',get:()=>G.st.cbMax||0,goal:5,gold:200},{id:'cb10',ad:'Kombo ustası',desc:'Bir kraftta x10 kombo yap',get:()=>G.st.cbMax||0,goal:10,gold:500,gem:3},{id:'dek',ad:'Dekorcu',desc:'10 dekor ya da görünüm sahibi ol',get:()=>Object.keys((G.deco&&G.deco.own)||{}).length,goal:10,gold:400},{id:'msl',ad:'Esnaf',desc:'Pazara 50 malzeme sat',get:()=>G.st.msold||0,goal:50,gold:150},{id:'rmy',ad:'Yolun yarısı',desc:'6 ara itibar ödülü al',get:()=>(G.rmC||[]).length,goal:6,gold:500},{id:'ust',ad:'Seçkin atölye',desc:'Üst katı aç',get:()=>G.ust&&G.ust.open?1:0,goal:1,gold:1000,gem:5},{id:'ckol',ad:'Koleksiyonerin gözdesi',desc:'5 koleksiyoner siparişi teslim et',get:()=>G.st.ckol||0,goal:5,gold:1500,gem:5},{id:'k10',ad:'Çarşı ağası',desc:'Kademe 10 ol',get:()=>G.tier,goal:10,gold:5000,gem:20},{id:'dk',ad:'Çarşının yıldızı',desc:'Dükkânı en üst seviyeye büyüt',get:()=>G.dk||0,goal:4,gold:500,gem:5},
{id:'yuz',ad:'Çarşının gözdesi',desc:'100 sipariş teslim et',get:()=>G.st.deliv,goal:100,gold:300,gem:5},{id:'zen2',ad:'Zengin tüccar',desc:'Toplam 10.000 altın kazan',get:()=>G.st.earned,goal:10000,gold:400,gem:5},
{id:'tam',ad:'Eskiyi yeni eyle',desc:'5 ürün tamir et',get:()=>G.st.fix||0,goal:5,gold:80},{id:'tam2',ad:'Tamir ustası',desc:'25 ürün tamir et',get:()=>G.st.fix||0,goal:25,gold:200,gem:3},
{id:'mez',ad:'Tokmak vuruldu',desc:'Mezatta 3 ürün sat',get:()=>G.st.mzs||0,goal:3,gold:100},{id:'tks',ad:'Takasçı',desc:'5 takas yap',get:()=>G.st.tks||0,goal:5,gold:80},
{id:'kol20',ad:'Koleksiyoncu',desc:'20 farklı ürün kartı topla',get:()=>Object.keys(G.cat).length,goal:20,gold:150},{id:'par',ad:'Parlak vitrin',desc:'5 ürün kartını parlat (5★)',get:()=>Object.values(G.cat).filter(c=>c&&c.best>=5).length,goal:5,gold:150,gem:3},
{id:'mud',ad:'Sadık müşteriler',desc:'3 müdavim edin',get:()=>(G.reg||[]).length,goal:3,gold:120},{id:'bah',ad:'Bereketli toprak',desc:'50 hasat yap',get:()=>G.st.harv,goal:50,gold:150},
{id:'yar',ad:'Ekip kuruldu',desc:'2 yardımcı çalıştır (çırak, çiftçi, çoban)',get:()=>['cirak','trak','coban'].filter(k=>G[k]).length,goal:2,gold:200},{id:'tar',ad:'Tapu sahibi',desc:'Yeni Tarla\'nın tapusunu al',get:()=>G.land?1:0,goal:1,gold:150}];
function checkAch(){if(TEMEL)return;ACH.forEach(a=>{if(!G.ach[a.id]&&a.get()>=a.goal){G.ach[a.id]=1;G.gold+=a.gold;if(a.gem)G.elmas=(G.elmas||0)+a.gem;hud();toast(`Başarım: ${a.ad}<br>+${a.gold} altın${a.gem?' · +'+a.gem+' 💎':''}`,2400);sAch()}})}
function checkUnl(){PRODS.filter(unlocked).forEach(p=>{if(!G.unl.includes(p.id)){G.unl.push(p.id);setTimeout(()=>{toast(`Yeni ürün açıldı: ${p.ad}`,2600);sfx.fan()},2300)}})}
const SKOF=n=>n==='1'?'kraft-save-v1':'kraft-save-v1-s'+n,SSLOT=(()=>{try{return localStorage.getItem('arasta-slot')||'1'}catch(e){return '1'}})(),SK=SKOF(SSLOT);
function slotInfo(n){try{const d=JSON.parse(localStorage.getItem(SKOF(n)));if(!d)return null;return {ad:(d.shop&&d.shop.ad)||'Dükkânım',day:d.day||1,gold:d.gold||0,tier:d.tier||1,cloud:d.cloud||null}}catch(e){return null}}
function goSlot(n){try{localStorage.setItem('arasta-slot',n)}catch(e){}save();save=()=>{};location.reload()}
function newSlot(){for(const n of ['1','2','3'])if(!slotInfo(n)&&n!==SSLOT){goSlot(n);return true}return false}
function exportSave(){save();try{return 'ARS1.'+btoa(unescape(encodeURIComponent(localStorage.getItem(SK))))}catch(e){return ''}}
function importSave(code){try{code=code.trim();if(!code.startsWith('ARS1.'))return false;const j=decodeURIComponent(escape(atob(code.slice(5))));JSON.parse(j);localStorage.setItem(SK,j);save=()=>{};location.reload();return true}catch(e){return false}}let saveN=0;
const NG={};function numGuard(){[['gold',G],['rep',G],['elmas',G]].forEach(([k,o])=>{if(o[k]===undefined&&k==='elmas'){o[k]=0;NG[k]=0}else if(Number.isFinite(o[k]))NG[k]=o[k];else{errRep('nan','Bozuk sayı: '+k+'='+o[k],new Error().stack);o[k]=NG[k]!=null?NG[k]:0}});if(G.st)for(const k in G.st){if(typeof G.st[k]==='number'||G.st[k]===null){if(Number.isFinite(G.st[k]))NG['st.'+k]=G.st[k];else G.st[k]=NG['st.'+k]!=null?NG['st.'+k]:0}}}
let save=function(){try{numGuard();localStorage.setItem(SK,JSON.stringify({ts:Date.now(),cloud:G.cloud||null,gold:G.gold,rep:G.rep,elmas:G.elmas||0,stk:G.stk||null,haz:G.haz||{},hzLast:G.hzLast!=null?G.hzLast:null,sigorta:G.sigorta||0,n:G.n,inv:G.inv,tier:G.tier,first:G.first,st:G.st,cat:G.cat,stLv:G.stLv,stock:G.stock,sid:G.sid,ach:G.ach,unl:G.unl,shop:G.shop,owner:G.owner||false,deco:G.deco,chK:G.chK||null,eq:G.eq,cap:G.cap,store:G.store,dOrd:G.dOrd,dSlot:G.dSlot,cirak:G.cirak||false,dq:G.dq||null,stSp:G.stSp||{},acct:G.acct||null,notif:G.notif||false,tut:G.tut||0,vol:G.vol!=null?G.vol:1,land:G.land||0,adm:G.adm||0,fx1:G.fx1||0,fx2:G.fx2||0,rev:G.rev||0,admMsg:G.admMsg||null,bp:G.bp||null,vv:G.vv||null,mz:G.mz||[],tks:G.tks||null,vib:G.vib!==false,hint:G.hint,ordH:G.ordH||[],rv:2,ust:G.ust||null,ustPz:G.ustPz||null,chD:G.chD||null,ux:G.ux||null,rmC:G.rmC||[],tC:G.tC||[],seenP:G.seenP||{},trak:G.trak||false,trakI:G.trakI||0,cirI:G.cirI||{},trakM:G.trakM||null,cirakM:G.cirakM||null,trakLast:G.trakLast!=null?G.trakLast:null,coban:G.coban||false,cobanM:G.cobanM||null,cobanLast:G.cobanLast!=null?G.cobanLast:null,gemR:G.gemR||{},cirakLast:G.cirakLast!=null?G.cirakLast:null,stLast:G.stLast||{},kervan:G.kervan||null,reg:G.reg||[],cup:G.cup||null,deliv:G.deliv,ext:G.ext,qs:qSer(),stJ:Object.fromEntries(ST.map(s=>[s.id,{jobs:s.jobs.map(j=>({ri:s.rec.indexOf(j.r),end:j.end})),ready:s.ready||null}])),collT:COLL.map(o=>{const c=o.userData.coll;return !c.alive&&isFinite(c.t)?c.t:0}),gu:G.gu,stB:G.stB,snd:G.snd,mus:G.mus,open:G.open,daily:G.daily,streak:G.streak,day:G.day,tm:G.tm,night:G.night,ds:G.ds,plots:PL.map(o=>({own:o.own,seed:o.seed,w:!!o.w,rem:o.seed&&o.w?Math.max(0,o.end-NOW()):0,end:o.seed&&o.w?o.end:0}))}))}catch(e){}};
{const s0=save;save=function(){s0();cloudPush()}}
const CL={u:'https://rytrhkpmsfskiyoujyyb.supabase.co/rest/v1/rpc/',k:'sb_publishable_I_rw47M8KquQV6XTLm2LYg_KEckXVj7'};
function rpc(fn,body,ka){if(NATIVE||TEMEL&&!/^arasta_(err|flags_get|report)$/.test(fn))return Promise.resolve(null);return fetch(CL.u+fn,{method:'POST',keepalive:!!ka,headers:{apikey:CL.k,'Content-Type':'application/json'},body:JSON.stringify(body)}).then(r=>r.ok?r.json():Promise.reject(r.status))}
let clT=0,clDirty=false;
function cloudPush(force,ka){if(!G.cloud)return Promise.resolve(false);clDirty=true;const now=Date.now();if(!force&&now-clT<20000)return Promise.resolve(false);clT=now;clDirty=false;let d;try{d=JSON.parse(localStorage.getItem(SK))}catch(e){return Promise.resolve(false)}d.dev=DEVID;if(ka)return rpc('arasta_put2',{p_code:G.cloud,p_data:d,p_rev:G.rev||0},ka).catch(()=>false);
 return rpc('arasta_adm',{p_code:G.cloud}).catch(()=>null).then(a=>{if(a&&a>(G.adm||0)){admPull(a);return false}return rpc('arasta_put2',{p_code:G.cloud,p_data:d,p_rev:G.rev||0}).then(r=>{if(r&&r.conflict){cloudNewer();return false}if(r&&r.ok){G.rev=r.rev;try{const x=JSON.parse(localStorage.getItem(SK));if(x){x.rev=r.rev;localStorage.setItem(SK,JSON.stringify(x))}}catch(e){}}return !!(r&&r.ok)})}).then(r=>{if(r)G.clOk=Date.now();return r}).catch(()=>{clDirty=true;return false})}
setInterval(()=>{if(clDirty)cloudPush(true)},25000);document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.cloud){try{localStorage.getItem(SK)&&cloudPush(true,true)}catch(e){}}});
function newCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint32Array(12));let c='';r.forEach(x=>c+=A[x%A.length]);return c}
const fmtCode=c=>c.replace(/(.{4})(?=.)/g,'$1-'),normCode=c=>(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
/* yönetici sunucuda kaydı geri yüklediyse ya da tazminat verdiyse, yerel kaydı sunucudakiyle değiştir */
const DEVID=(()=>{try{let d=localStorage.getItem('arasta-dev');if(!d){d='D'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem('arasta-dev',d)}return d}catch(e){return 'D'+Math.random().toString(36).slice(2,10)}})();
function reloadGo(go){try{if(go)sessionStorage.setItem('arasta-go','1')}catch(e){}location.reload()}
/* başka cihaz buluta daha yeni ilerleme yazdıysa onu al */
let clPulling=false;
function cloudNewer(){if(clPulling||!G.cloud)return;clPulling=true;rpc('arasta_get',{p_code:G.cloud}).then(d=>{if(!d){clPulling=false;return}d.cloud=G.cloud;localStorage.setItem(SK,JSON.stringify(d));save=()=>{};try{toast('Başka cihazdaki daha yeni ilerlemen yükleniyor…',2200)}catch(e){}setTimeout(()=>reloadGo(G.started),1500)}).catch(()=>{clPulling=false})}
function cloudCheck(){if(!G.cloud||clPulling)return;rpc('arasta_rev2',{p_code:G.cloud}).then(r=>{if(!r||typeof r.rev!=='number')return;if(r.rev<=(G.rev||0))return;if(r.dev===DEVID){G.rev=r.rev;return}cloudNewer()}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)cloudCheck()});
function admPull(a){rpc('arasta_get',{p_code:G.cloud}).then(d=>{if(!d)return;d.cloud=G.cloud;clPulling=true;d.adm=a;localStorage.setItem(SK,JSON.stringify(d));save=()=>{};try{toast('Dükkânın güncellendi, yeniden yükleniyor…',2000)}catch(e){}setTimeout(()=>reloadGo(G.started),1500)}).catch(()=>{})}
function cloudLoadInto(code){code=normCode(code);if(code.length!==12)return Promise.resolve('bad');return rpc('arasta_get',{p_code:code}).then(d=>{if(!d)return 'none';d.cloud=code;let tgt=SSLOT;const cur=slotInfo(SSLOT);let curCode=null;try{curCode=JSON.parse(localStorage.getItem(SK)).cloud}catch(e){}if(cur&&curCode!==code){tgt=['1','2','3'].find(n=>!slotInfo(n));if(!tgt)return 'full'}localStorage.setItem(SKOF(tgt),JSON.stringify(d));localStorage.setItem('arasta-slot',tgt);save=()=>{};reloadGo(true);return 'ok'}).catch(()=>'net')}
const STC={pres:80,cark:60,dokuma:90,ors:160,testere:240};
const GLK={'Ceviz ağacı':[1,20],'Böğürtlen':[1,30],'Kök boya':[1,35],'Lavanta':[1,40],'Arı kovanı':[2,95],'Koyun':[1,45],'Tavuk':[1,35],'Domuz':[1,30],'Paşa':[1,20],'İnek':[2,120],'Keçi':[2,95],'Tavşan':[2,80],'İpek böceği':[2,120],'At':[2,160],'Taş ocağı':[1,35],'Kil çukuru':[1,30],'Söğüt':[1,35],'Kum':[2,65],'Geyik':[3,200],'Oduncu kulübesi':[3,120],'Kömür ocağı':[2,70],'Balık gölü':[2,80],'Hindistan cevizi':[2,95]};
var TRACT;let buyArm=null,buyT=0;
function stOwned(s){return !STC[s.id]||!!(G.stB&&G.stB[s.id])}
function armBuy(key,txt){if(buyArm===key&&tt<buyT)return true;buyArm=key;buyT=tt+3;toast(txt+'<br>Onaylamak için tekrar dokun',2200);return false}
const GOUT={'Ceviz ağacı':['ceviz'],'Böğürtlen':['bogurtlen'],'Kök boya':['kokboya'],'Lavanta':['lavanta'],'Arı kovanı':['bal','balmumu'],'Koyun':['yun'],'Tavuk':['tuy'],'Domuz':['yag'],'İnek':['sut'],'Keçi':['sut'],'Tavşan':['yun'],'İpek böceği':['koza'],'At':['atkili'],'Taş ocağı':['tas'],'Kil çukuru':['kil'],'Söğüt':['sogut'],'Kum':['kum'],'Geyik':['boynuz'],'Oduncu kulübesi':['kutuk'],'Kömür ocağı':['kurum'],'Balık gölü':['balik'],'Hindistan cevizi':['hceviz']};
function usedBy(ks){const r=[];PRODS.forEach(p=>{if(Object.keys(p.need).some(k=>ks.includes(k))&&!r.includes(p.ad))r.push(p.ad)});ST.forEach(s=>s.rec.forEach(q=>{if(Object.keys(q.in).some(k=>ks.includes(k)))Object.keys(q.out).forEach(o=>PRODS.forEach(p=>{if(p.need[o]&&!r.includes(p.ad))r.push(p.ad)}))}));return r}
function unlockSheet(ad,cost,tier,body,onBuy){const lock=G.tier<tier,poor=G.gold<cost;openSheet('unlock',`<h3>🔒 ${esc(ad)}</h3>${body}<div class="pk" style="margin-top:10px">${lock?`<div class="no" style="padding:6px 0">${tier}. kademede açılır</div>`:`<button class="btn g" id="ulB" ${poor?'disabled':''}>${poor?cost+' altın gerekli':'Aç · '+cost+' altın'}</button>`}<button class="btn l" id="ulX">Vazgeç</button></div>`);const b=$('ulB');if(b)b.onclick=()=>{closeSheet();onBuy()};$('ulX').onclick=closeSheet}
const matL=ks=>ks.map(k=>MATS[k].ad).join(', ');
function buyStation(s){if(!s.__ok){const rs=s.rec.filter(r=>!r.tier||r.tier<=Math.max(G.tier,s.tier)).map(r=>`<div style="margin:3px 0">${Object.entries(r.in).map(([k,n])=>n+' '+MATS[k].ad).join(' + ')} → <b>${Object.entries(r.out).map(([k,n])=>n+' '+MATS[k].ad).join(', ')}</b></div>`).join('');const outs=[];s.rec.forEach(r=>Object.keys(r.out).forEach(k=>outs.includes(k)||outs.push(k)));const ub=usedBy(outs);
 unlockSheet(s.ad,STC[s.id],s.tier,`<div style="font-size:13px;opacity:.8;margin-bottom:6px">Bu tezgâhta üretilenler:</div>${rs}${ub.length?`<div style="font-size:12.5px;margin-top:8px;opacity:.85">Kullanıldığı ürünler: ${ub.slice(0,8).join(', ')}${ub.length>8?'…':''}</div>`:''}`,()=>{s.__ok=1;buyArm='st'+s.id;buyT=tt+3;buyStation(s);s.__ok=0});return}if(G.tier<s.tier){toast(`${s.ad} ${s.tier}. kademede açılır`,1500);return}const c=STC[s.id];if(G.gold<c){toast(`${s.ad} için ${c} altın gerekli`,1500);return}if(!armBuy('st'+s.id,`${s.ad} kurulsun mu? ${c} altın`))return;G.gold-=c;G.stB[s.id]=1;sfx.coin();sfx.fan();buyArm=null;toast(`${s.ad} kuruldu!`,1500);s.lbl.last='';save();refresh()}
function gOpen(ad){return !GLK[ad]||!!(G.gu&&G.gu[ad])}
function nearP(x,z){let b=null,bd=1e9;PATCHES.forEach(p=>{const d=Math.hypot(p.cx-x,p.cz-z);if(d<bd){bd=d;b=p}});return b}
function lockInit(){if(!G.gu){G.gu={};G.stB={};if(G.day>1||G.tier>1||G.st.deliv>0){Object.entries(GLK).forEach(([k,v])=>{if(v[0]<=G.tier)G.gu[k]=1});Object.keys(STC).forEach(id=>{const s=ST.find(x=>x.id===id);if(s&&s.tier<=G.tier)G.stB[id]=1})}}
 COLL.forEach(o=>{const c=o.userData.coll,x=o.position.x,z=o.position.z;c.src=c.mat==='atkili'?'At':c.mat==='boynuz'?'Geyik':c.mat==='kutuk'&&x>OB+5?'Oduncu kulübesi':nearP(x,z).ad});
 ANIMS.forEach(g=>{g.userData.src=nearP(g.position.x,g.position.z).ad});
 PATCHES.forEach(p=>{if(GLK[p.ad])p.el.onclick=()=>{if(hzSheet(p.ad))return;buyPatch(p)}});gSync()}
function gSync(){COLL.forEach(o=>{const c=o.userData.coll,op=gOpen(c.src);if(!op){c.alive=false;c.t=Infinity;o.visible=false}else if(c.t===Infinity){c.t=tt}});ANIMS.forEach(g=>{g.visible=gOpen(g.userData.src)});
 PATCHES.forEach(p=>{const L=GLK[p.ad];if(!L)return;const op=gOpen(p.ad),hl=hzLabel(p.ad);p.el.classList.toggle('stl',!op||!!hl);p.el.classList.toggle('hzl',!!hl);p.el.classList.toggle('lock',!op&&G.tier<L[0]);const t=hl?hl:op?p.ad:`🔒 ${p.ad}<small>${G.tier<L[0]?'Kademe '+L[0]:L[1]+' altın'}</small>`;if(t!==p.last){p.last=t;p.el.innerHTML=t}})}
function buyPatch(p){if(gOpen(p.ad)||switching)return;if(!p.__ok){const L0=GLK[p.ad],o=GOUT[p.ad]||[],ub=usedBy(o);unlockSheet(p.ad,L0[1],L0[0],`${o.length?`<div style="margin:4px 0">Buradan toplanır: <b>${matL(o)}</b></div>`:'<div style="margin:4px 0">Bahçene arkadaş: ara sıra sana malzeme getirir.</div>'}${ub.length?`<div style="font-size:12.5px;margin-top:6px;opacity:.85">Kullanıldığı ürünler: ${ub.slice(0,8).join(', ')}${ub.length>8?'…':''}</div>`:''}`,()=>{p.__ok=1;buyArm='g'+p.ad;buyT=tt+3;buyPatch(p);p.__ok=0});return}const L=GLK[p.ad];if(G.tier<L[0]){toast(`${p.ad} ${L[0]}. kademede açılır`,1500);return}if(G.gold<L[1]){toast(`${p.ad} için ${L[1]} altın gerekli`,1500);return}if(!armBuy('g'+p.ad,`${p.ad} açılsın mı? ${L[1]} altın`))return;G.gold-=L[1];G.gu[p.ad]=1;buyArm=null;sfx.coin();sfx.plant();toast(`${p.ad} açıldı!`,1500);gSync();save();refresh()}
/* ---------- ekipmanlar ---------- */
const EQ=[{id:'makas',ad:'Makas',e:'✂️',d:'Deri, kumaş ve iplik keser',m:'scissors2'},{id:'testere',ad:'El testeresi',e:'🪚',d:'Ahşap ve boynuz gibi sert malzemeyi keser',m:'saw2'},{id:'bicak',ad:'Kesim bıçağı',e:'🔪',d:'Kil, sabun ve mum keser; deriyi inceltir, oyar',m:'knife'},
 {id:'igne',ad:'İğne iplik',e:'🪡',d:'Dikiş ve delik açma'},{id:'tutkalf',ad:'Tutkal tüpü',e:'🧴',d:'Tutkal sürme ve yapıştırma',m:'m_glue'},{id:'zimpara',ad:'Zımpara takozu',e:'🧱',d:'Yüzey zımparası'},{id:'rende',ad:'Rende',e:'🪵',d:'Ahşap yüzeyi düzleştirir',m:'m_grater'},{id:'cila',ad:'Cila bezi',e:'🧽',d:'Cila, parlatma, şekillendirme'},
 {id:'firca',ad:'Boya fırçası',e:'🎨',d:'Tasarım boyaması',m:'m_brushP'},{id:'pres',ad:'El presi',e:'🗜️',d:'Pres, katlama, ütü, doldurma'},
 {id:'kompresor',ad:'Hava kompresörü',e:'💨',d:'Top ve şişme ürünleri şişirir',buy:[250,50]},{id:'havya',ad:'Havya ve pürmüz',e:'🔥',d:'Cam ve plastiği ısıtıp şekillendirir, lehimler',buy:[300,70],m:'solder'}];
const EQLV=['','Basit','Usta','Ustalık'],EQDUR=[0,20,35,50],EQREN=[0,15,30,50],EQUP=[0,0,[120,35],[280,95]],EQICON={};
function eqS(id){if(!G.eq)G.eq={};const e=EQ.find(x=>x.id===id);if(!G.eq[id])G.eq[id]=e.buy?{own:0,lv:1,dur:EQDUR[1]}:{own:1,lv:1,dur:EQDUR[1]};return G.eq[id]}
const eqOwn=id=>!!eqS(id).own,eqMul=id=>{const s=id&&G.eq&&G.eq[id];return s&&s.own?1+0.25*(s.lv-1):1};
function stepTool(s,p){if(s.tool)return s.tool;const k=s.k;if(s.t==='trace')return p.cut==='kn'?'bicak':p.hard?'testere':'makas';if(s.t==='rhythm')return k==='yapistir'?'tutkalf':'igne';if(s.t==='rub')return k==='zimpara'?'zimpara':(k==='incelt'||k==='oy')?'bicak':(k==='cila'||k==='parlat'||k==='sekil')?'cila':null;if(s.t==='hold')return 'pres';if(s.t==='plane')return 'rende';if(s.t==='design')return K&&K.p.need.boya?'firca':null;return null}
function eqUse(id){const s=eqS(id),e=EQ.find(x=>x.id===id);if(!s.own||G.owner)return;if(skSaveWear(id)){eqBadge();return}if(s.dur>0)s.dur--;if(s.dur<=0)toast(`${e.e} ${e.ad} köreldi!<br>Menü › Ekipmanlar'dan yenile`,2200);else if(s.dur<=5)toast(`${e.e} ${e.ad} yıpranıyor · ${s.dur} kullanım kaldı`,1500);eqBadge()}
function eqBadge(){const b=$('menuB');if(b)b.classList.toggle('warn',EQ.some(e=>{const s=G.eq&&G.eq[e.id];return s&&s.own&&s.dur<=5}))}
function eqScore(s){const id=K&&K.tool;if(!id||!G.eq||!G.eq[id]||!G.eq[id].own)return s;const st=G.eq[id];if(st.dur<=0)return s*0.6;return s>0?Math.min(1,s+0.06*(st.lv-1)):s}
const EQTL={igne:'nd',tutkalf:'gl',zimpara:'blk',cila:'cl',firca:'br'};
function eqProc(id){if(EQTL[id]&&TL[EQTL[id]]){const o=TL[EQTL[id]].clone();o.visible=true;o.position.set(0,0,0);o.rotation.set(0,0,0);o.traverse(x=>x.visible=true);if(id==='igne'||id==='tutkalf'||id==='firca')o.rotation.z=-0.7;return o}
 const g=new THREE.Group();if(id==='pres'){const st=M('#8a8f96',0.4);put(g,B(0.05,0.32,0.06),st,-0.12,0.16,0);put(g,B(0.24,0.05,0.06),st,0,0.31,0);put(g,B(0.24,0.05,0.06),st,0,0.025,0);put(g,Cy(0.012,0.012,0.3,8),M('#c8ccd0',0.2),0.06,0.2,0);put(g,B(0.12,0.025,0.025),M('#b5533c'),0.06,0.36,0)}
 else if(id==='kompresor'){put(g,Cy(0.11,0.11,0.34,16),M('#b5533c',0.5),0,0.12,0).rotation.z=Math.PI/2;put(g,B(0.08,0.1,0.08),M('#4a4a50'),0.04,0.27,0);put(g,Cy(0.035,0.035,0.02,12),M('#e9e2d0'),0.04,0.33,0.0);[-0.12,0.12].forEach(x=>put(g,Cy(0.035,0.035,0.03,10),M('#2a2a2a'),x,0.035,0.1).rotation.x=Math.PI/2)}
 else return null;return g}
function eqIcons(){EQ.forEach(e=>{if(EQICON[e.id])return;if(e.m)glb(e.m,g=>{try{const o=g.scene.clone();EQICON[e.id]=snap(o)}catch(x){}});else{try{const o=eqProc(e.id);if(o)EQICON[e.id]=snap(o)}catch(x){}}})}
function renderEq(){let h='<p style="font-size:12px;margin:0 0 6px;opacity:.8">Aletlerin her kullanımda yıpranır. Körelen alet kötü iş çıkarır, yenile. Geliştirilen alet daha temiz iş çıkarır.</p>';
 EQ.forEach(e=>{const s=eqS(e.id),mx=EQDUR[s.lv],up=EQUP[s.lv+1],sk=SKD[e.id]&&skSel(e.id),skI=sk&&sk!==SKD[e.id].o[0]?(()=>{try{return skIcon(e.id,sk)}catch(x){return null}})():null,ic=skI?`<img class="ic" src="${skI}" alt="" title="${esc(sk.ad||'')}">`:EQICON[e.id]?`<img class="ic" src="${EQICON[e.id]}" alt="">`:`<div class="ic" style="display:grid;place-items:center;font-size:24px">${e.e}</div>`;
  if(!s.own){h+=`<div class="row">${ic}<div class="n">${e.ad}<small>${e.d}</small><small>Gerekli: ${e.buy[0]} altın · itibar ${e.buy[1]}</small></div><button class="btn g" data-eb="${e.id}" ${G.gold<e.buy[0]||G.rep<e.buy[1]?'disabled':''}>Satın al</button></div>`;return}
  const pc=Math.max(0,s.dur/mx*100),col=s.dur<=0?'#b5533c':s.dur<=5?'#d9a23a':'var(--tl)';
  h+=`<div class="row" style="flex-wrap:wrap">${ic}<div class="n">${e.ad} <span style="font-size:11px;color:var(--tr)">${EQLV[s.lv]}${s.lv>1?' · +%'+(s.lv-1)*6+' kalite':''}</span><small>${e.d}</small><div class="bar"><i style="width:${pc}%;background:${col}"></i></div><small>${s.dur<=0?'Köreldi!':s.dur+'/'+mx+' kullanım'}</small></div>
  <div style="display:flex;flex-direction:column;gap:4px">${s.dur<mx?`<button class="btn ${s.dur<=5?'r':'l'}" data-er="${e.id}" ${G.gold<EQREN[s.lv]?'disabled':''}>Yenile · ${EQREN[s.lv]}</button>`:''}${up?`<button class="btn l" data-eu="${e.id}" ${G.gold<up[0]||G.rep<up[1]?'disabled':''}>${EQLV[s.lv+1]} · ${up[0]} altın${G.rep<up[1]?' · itibar '+up[1]:''}</button>`:''}</div></div>`});return h}
function wireEq(){ui.sheet.querySelectorAll('[data-er]').forEach(b=>b.onclick=()=>{const s=eqS(b.dataset.er),c=EQREN[s.lv];if(G.gold<c)return;G.gold-=c;s.dur=EQDUR[s.lv];sfx.coin();toast('Yenilendi',1000);eqBadge();save();refresh();renderMenu()});
 ui.sheet.querySelectorAll('[data-eu]').forEach(b=>b.onclick=()=>{const s=eqS(b.dataset.eu),u=EQUP[s.lv+1];if(!u||G.gold<u[0]||G.rep<u[1])return;G.gold-=u[0];s.lv++;s.dur=EQDUR[s.lv];sfx.coin();sfx.fan();toast(`${EQ.find(x=>x.id===b.dataset.eu).ad}: ${EQLV[s.lv]} seviye!`,1500);eqBadge();save();refresh();renderMenu()});
 ui.sheet.querySelectorAll('[data-eb]').forEach(b=>b.onclick=()=>{const e=EQ.find(x=>x.id===b.dataset.eb),s=eqS(e.id);if(G.gold<e.buy[0]||G.rep<e.buy[1])return;G.gold-=e.buy[0];s.own=1;s.dur=EQDUR[1];sfx.coin();sfx.fan();toast(`${e.ad} alındı! Yeni ürünlerin önü açıldı`,1800);save();refresh();renderMenu()})}

function load(){try{const d=JSON.parse(localStorage.getItem(SK));if(!d)return;G.qsL=Array.isArray(d.qs)&&d.qs.length?d.qs:null;G.qsT=d.ts||Date.now();['gold','rep','n','tier','first','snd','mus','open','daily','streak','day','tm','night','ds','cloud','gu','stB','deco','chK','eq','cap','store','dOrd','owner','dSlot','deliv','ext','cirak','trak','trakM','cirakM','trakLast','cirakLast','trakI','cirI','coban','cobanM','cobanLast','gemR','stLast','dq','tut','vol','fx1','adm','land','bp','vv','mz','tks','vib','stSp','acct','notif','kervan','reg','cup','elmas','stk','haz','hzLast','sigorta','fx2','admMsg','rev','hint','ordH','seenP','rmC','tC','chD','ux','ust','ustPz'].forEach(k=>{if(d[k]!=null)G[k]=d[k]});if(d.rv!==2)G.rep=Math.round((G.rep||0)*2.4);G.rv=2;setTimeout(()=>{try{levelUp()}catch(e){}},2500);{const aw=d.ts?(Date.now()-d.ts)/1000:0;let jobs=0;if(d.stJ)Object.values(d.stJ).forEach(q=>(q.jobs||[]).forEach(j=>{if(j.end<=NOW())jobs++}));let plots=0;(d.plots||[]).forEach(q=>{if(q.seed&&q.w&&q.end&&q.end<=NOW())plots++});const kv=d.kervan&&d.kervan.trip&&d.kervan.trip.end<=NOW()?d.kervan.trip.gold:0;let coll=0;(d.collT||[]).forEach(t=>{if(t&&t<=NOW())coll++});const dl=(d.deliv||[]).some(x=>x.end<=NOW());G.away={secs:aw,jobs,plots,kervan:kv,coll,deliv:dl}}if(d.stJ)ST.forEach(s=>{const q=d.stJ[s.id];if(!q)return;s.jobs=(q.jobs||[]).filter(j=>s.rec[j.ri]).map(j=>({r:s.rec[j.ri],end:j.end}));s.ready=q.ready||null});if(d.collT)setTimeout(()=>d.collT.forEach((t,i)=>{const o=COLL[i];if(!o||!t||t<=NOW())return;const c=o.userData.coll;if(!c.alive)return;c.alive=false;c.t=t;o.visible=false}),0);Object.assign(G.inv,d.inv);Object.assign(G.st,d.st);G.cat=d.cat||{};G.stLv=d.stLv||{};G.stock=(d.stock||[]).filter(it=>PRODS.some(p=>p.id===it.pid));G.sid=d.sid||0;G.ach=d.ach||{};G.unl=d.unl||G.unl;Object.assign(G.shop,d.shop);
(d.plots||[]).forEach((q,i)=>{const o=PL[i];if(!o)return;o.own=!!q.own||(!o.cost&&!o.gem);o.seed=CROPS[q.seed]?q.seed:null;o.w=!!q.w;if(o.seed){o.dur=CROPS[o.seed].s;o.end=q.end||(NOW()+(q.rem||0))}})}catch(e){}}
const tierOf=r=>{let t=1;for(let k=2;k<=TMAX;k++)if(r>=TIERS[k])t=k;return t};
const MARKET=[{k:'hamderi',f:18},{k:'deri',f:28},{k:'iplik',f:14},{k:'taban',f:16},{k:'toka',f:14},{k:'kaucuk',f:12},{k:'kurum',f:6},{k:'tutkal',f:5},
{k:'pirinc',f:18,t:2},{k:'bakir',f:22,t:2},{k:'koza',f:18,t:2},{k:'demir',f:26,t:3},{k:'kumas',f:30,t:2},{k:'kutuk',f:12,t:3},{k:'balmumu',f:8,t:3},{k:'cehri',f:7,t:2},{k:'palamut',f:7,t:2}];
const SUPPLY=[{items:{hamderi:5},f:70},{items:{kaucuk:5},f:50},{items:{pirinc:3},f:45,t:2},{items:{kutuk:5},f:45,t:3}];
const DELAY=40;
let tt=0;const NOW=()=>Date.now()/1000;
function restock(){G.market=MARKET.filter(m=>!m.t||G.tier>=m.t).map(m=>({k:m.k,f:Math.max(2,Math.round(m.f*(0.85+Math.random()*0.35))),st:1+Math.floor(Math.random()*5)}));G.mktT=tt+90;G.disc=1;G.haggled=false;mktNeed()}
/* siparişin eksik malzemesi başka yoldan bulunamıyorsa pazar tezgâhında her zaman olsun */
function mktMiss(){const o=G.order;if(!o||!o.p||o.buy)return [];return Object.entries(o.p.need).filter(([k,n])=>k!=='boya'&&(G.inv[k]||0)<n)}
/* bahçe/tarla ham maddelerinin değeri: toplama hızına göre (hızlı çıkan ucuz) */
const MV={kum:3,tas:4,sogut:4,kil:5,pamuk:4,lavanta:5,ceviz:5,bogurtlen:5,papatya:5,civit:5,kokboya:5,keten:6,recine:6,tuy:6,balik:8,hceviz:10,sut:12,yun:16,yag:16,palmyag:16,bal:20,atkili:25,boynuz:40};
function mktPrice(k){const m=MARKET.find(x=>x.k===k);if(m)return m.f;if(MV[k])return MV[k];if(CROPS[k])return CROPS[k].f;for(const s of ST)for(const r of s.rec)if(r.out[k]){let c=0;for(const [a,n] of Object.entries(r.in))c+=n*mktPrice(a);return Math.max(6,Math.round(c*1.3/(r.out[k]||1)))}return 20}
function mktNeed(){if(!G.market)return;mktMiss().forEach(([k,n])=>{const inM=MARKET.some(m=>m.k===k),e=G.market.find(x=>x.k===k);if(!inM&&typeof easyM==='function'&&easyM(k))return;const need=n-(G.inv[k]||0);if(e){if(e.st<need)e.st=need}else G.market.push({k,f:Math.max(2,Math.round(mktPrice(k))),st:Math.max(need,2),sp:1})})}
restock();

const ui={gold:$('gold'),rep:$('rep'),tier:$('tierP'),card:$('card'),tip:$('tip'),bub:$('bubble'),act:$('actions'),modal:$('modal'),sheet:$('sheet'),toast:$('toast'),fade:$('fade')};
const show=(el,on)=>el.classList.toggle('hide',!on);
let toastT=0;function toast(t,ms){ui.toast.innerHTML=t;ui.toast.classList.toggle('tcr',G.phase==='craft');show(ui.toast,true);clearTimeout(toastT);toastT=setTimeout(()=>show(ui.toast,false),ms||1600)}
function say(t){if(!t){show(ui.bub,false);return}ui.bub.innerHTML=t;show(ui.bub,view==='home')}
function tip(t){if(!t){show(ui.tip,false);return}ui.tip.innerHTML=t;show(ui.tip,true)}
function btn(label,cls,fn,dis){const b=document.createElement('button');b.className='btn '+(cls||'');b.innerHTML=label;if(fn)b.onclick=fn;if(dis)b.disabled=true;return b}
function actions(list){ui.act.innerHTML='';ui.act.classList.remove('ug');list.forEach(b=>ui.act.appendChild(b))}
const paintOf=id=>PAINTS.find(p=>p.id===id);
const anyPaint=()=>PAINTS.some(p=>G.inv['boya_'+p.id]>0);
function hasNeed(p){return Object.entries(p.need).every(([k,n])=>k==='boya'?anyPaint():G.inv[k]>=n)}
function hasAll(o){return Object.entries(o).every(([k,n])=>G.inv[k]>=n)}
function giveAll(o,s){Object.entries(o).forEach(([k,n])=>G.inv[k]+=n*(s||1))}
/* Elmas: nadir para birimi. p olasılıkla 1 elmas verir */
const GEM_P={topla:0.005,teslim:0.03,bes:0.06};
function gemRoll(p,msg){if(TEMEL)return false;if(Math.random()>=p*balM('gem')*(1+(typeof gemB==='function'?gemB():0)))return false;G.elmas=(G.elmas||0)+1;hud();sGem();toast(`💎 ${msg}<br>Elmasın: <b>${G.elmas}</b>`,2400);return true}
function hud(){try{repDot()}catch(e){}{const e=$('elmas');if(e)e.textContent=G.elmas||0}ui.gold.textContent=G.gold;ui.rep.textContent=G.rep;{const h=`<span class="tk">K${G.tier}</span><span class="tc">${clockTxt()}</span>${ic(WXI[wx]||'sun')}`;if(ui.tier._h!==h){ui.tier._h=h;ui.tier.innerHTML=h}}}
function clockTxt(){if(G.night)return 'Akşam';const m=480+Math.floor(G.tm),h=Math.floor(m/60);return (h<10?'0':'')+h+':'+String(m%60).padStart(2,'0')}
const SRCM={yun:'Bahçe › Çiftlik: koyun',sut:'Bahçe › Çiftlik: inek / keçi',tuy:'Bahçe › Çiftlik: tavuk',atkili:'Bahçe › Çiftlik: at',yag:'Bahçe › Çiftlik: domuz',bal:'Bahçe › Bostan: arı kovanı',lavanta:'Bahçe › Bostan: lavanta',ceviz:'Bahçe › Bostan: ceviz ağacı',bogurtlen:'Bahçe › Bostan: böğürtlen',boynuz:'Bahçe › Orman: geyik',tas:'Bahçe › Orman: taş ocağı',kil:'Bahçe › Orman: kil çukuru',kum:'Bahçe › Orman: kum',sogut:'Bahçe › Orman: söğüt',recine:'Bahçe › Orman: çam ağacı'};
function patchOf(k){const e=Object.entries(GOUT).find(([ad,o])=>o.includes(k));if(!e)return null;const ad=e[0],z=HZ_BOS.includes(ad)?'Bostan':HZ_ANI.includes(ad)?'Çiftlik':'Orman';return 'Bahçe › '+z+': '+ad+(gOpen(ad)?'':' (aç)')}
function srcHint(k,d){const O=[];const mk=MARKET.find(m=>m.k===k);if(mk&&(!mk.t||G.tier>=mk.t))O.push('Pazar tezgâhı');const pt=patchOf(k);if(pt)O.push(pt);else if(SRCM[k])O.push(SRCM[k]);const c=Object.entries(CROPS).find(([s,v])=>v.out===k);if(c)O.push('Tohumcu › Bostan');let sub='';
 for(const s of ST)for(const r of s.rec)if(r.out[k]&&(!r.tier||G.tier>=r.tier)){const ins=Object.entries(r.in).map(([a,n])=>(n>1?n+' ':'')+MATS[a].ad).join('+');O.push(s.ad+' ('+ins+')');if(!d&&!sub){const miss=Object.keys(r.in).filter(a=>(G.inv[a]||0)<r.in[a]);if(miss.length)sub=miss.map(a=>'↳ '+MATS[a].ad+': '+srcHint(a,1)).join('<br>')}}
 if(!O.length||(!d&&typeof easyM==='function'&&!easyM(k)&&!O.includes('Pazar tezgâhı')))O.unshift('Pazar tezgâhı');
 return O.slice(0,d?2:3).join(' · ')+(sub?'<br>'+sub:'')}
const hintOn=()=>G.hint!==false&&(G.hint===true||G.tier<=1&&(G.rep||0)<480)&&!fOff('ipucu',true);
function renderCard(){const o=G.order;if(!o||G.phase==='craft'||G.phase==='result'){show(ui.card,false);return}
if(o.buy){const it=G.stock.find(x=>x.id===o.buy);ui.card.innerHTML=`<h4>Vitrin müşterisi</h4>${it?desc(it)+' · '+it.price+' altın':'Ürün satılmış'}`;show(ui.card,true);return}
const rows=Object.entries(o.p.need).map(([k,n])=>{if(k==='boya'){const want=G.inv['boya_'+o.color.id]>0;const bh=!want&&hintOn()?srcHint('boya_'+o.color.id):'';return `<div class="${want?'ok':anyPaint()?'mid':'no'}">${want?'✓':anyPaint()?'~':'✗'} ${o.color.ad} boya${bh?'<small class="src">'+bh+'</small>':''}</div>`}
const ok=G.inv[k]>=n,h=!ok&&hintOn()?srcHint(k):'';return `<div class="${ok?'ok':'no'}">${ok?'✓':'✗'} ${MATS[k].ad}${n>1?' ×'+n:''} <span style="opacity:.6">(${G.inv[k]})</span>${h?'<small class="src">'+h+'</small>':''}</div>`}).join('');
if(view!=='home'){const miss=Object.entries(o.p.need).filter(([k,n])=>k==='boya'?G.inv['boya_'+o.color.id]<1:G.inv[k]<n).map(([k])=>k==='boya'?o.color.ad+' boya':MATS[k].ad);
const hs=hintOn()?Object.entries(o.p.need).filter(([k,n])=>k!=='boya'&&G.inv[k]<n).map(([k])=>{const h=srcHint(k);return h?'<small class="src"><b>'+MATS[k].ad+':</b> '+h+'</small>':''}).join(''):'';ui.card.innerHTML=`<h4>${o.p.ad}</h4>${miss.length?'<span class="no">Eksik: '+miss.join(', ')+'</span>'+hs:'<span class="ok">Malzemeler tamam</span>'}`;show(ui.card,true);return}
ui.card.innerHTML=`<h4>Sipariş #${G.n} · ${o.p.ad}</h4>${o.color?o.color.ad:'Doğal'}${o.style?' · '+o.style:''} · ${o.budget} altın${o.hurry?' · <span class="mid">Acele</span>':''}<div style="margin-top:3px;display:flex;flex-wrap:wrap;column-gap:10px">${rows}</div>`;show(ui.card,true)}
function refresh(){try{ustFlB()}catch(e){}{let e=$('exitC');if(!e){e=document.createElement('button');e.id='exitC';e.innerHTML='<b>✕</b>Çık';(ui.act&&ui.act.parentNode||document.body).appendChild(e);e.onclick=exitTap}show(e,G.phase==='craft');if(G.phase!=='craft'){e.classList.remove('exa');e.innerHTML='<b>✕</b>Çık'}}hud();renderCard();show($('zoom'),false);depoSync();{const ob=$('openB');show(ob,view==='home'&&G.phase!=='craft'&&G.phase!=='result');ob.textContent=G.night?'Akşam':G.open?'Açık':'Kapalı';ob.classList.toggle('cl',G.night||!G.open)}const busy=G.phase==='craft'||G.phase==='result';
document.querySelectorAll('#nav button').forEach(b=>{b.disabled=busy;b.classList.toggle('on',b.dataset.v===view||(b.dataset.v==='home'&&view==='bench')||(b.dataset.v==='depo'&&view==='vitrin'))});
{const vb=$('vitB');show(vb,view==='home'&&!busy);vb.textContent=`Vitrin ${G.stock.length}/${G.owner?'∞':vitCap()}`}
if(view==='vitrin'){if(G.phase==='ordering'&&G.order&&G.order.buy)buyActions();else actions([btn('Yeni ürün yap','l',openFree,G.phase!=='idle'),btn('Dükkâna dön','g',()=>go('home'))])}
else if(G.phase==='active'&&view==='home'){const m=matchStock(G.order),L=hasNeed(G.order.p)?[btn(G.order.rep?'Tamire başla':'Tezgâha geç','g',startCraft)]:[btn('Malzeme eksik','l',()=>toast('Eksikleri Pazar, Bahçe ve Atölye\'den tamamla',2000)),btn('İptal et','r',cancelOrder)];if(m)L.push(btn('Raftan ver '+'★'.repeat(m.stars),'l',()=>stockDeliver(m)));actions(L)}
else if(G.phase==='idle'&&view==='home'&&UF)actions(ustActs());else if(G.phase==='idle'&&view==='home')actions((G.night&&!Q.length?[btn('Günü bitir','g',endDay),btn('Serbest üret','l',openFree),...(TEMEL?[]:[btn('Tamir et','l',openRepairList)])]:[btn('Serbest üret','l',openFree),...(TEMEL?[]:[btn('Tamir et'+((G.store||[]).some(x=>x.worn)?' •':''),'l',openRepairList),btn('Usta çağır · 3 💎','l',callMaster)])]));
else if(G.phase==='idle')actions([]);
else if(G.phase==='active')actions([]);}
let switching=false;
function go(v){if(PV&&!PVok)pvEnd();if(UF&&v!=='home'&&G.phase!=='craft')ustSwap(false);if(v===view||G.phase==='craft'||switching)return;crumb('git '+v);switching=true;sfx.swoosh();PT.clear();tap=pinch=null;ui.fade.style.opacity=1;setTimeout(()=>{view=v;setLights(v);ZM.z=ZM.t=(v==='bahce'||v==='pazar'||v==='islik')?(R.domElement.clientWidth<600?1.22:1.1):1;ZM.px=ZM.pz=0;sway=v==='home'?1:0.3;
const T=VIEWS[v];camCur.l.copy(T.l);camCur.p.copy(T.p).sub(T.l).multiplyScalar(1.14).add(T.l);moveCam(T,0.75);
show(ui.bub,v==='home'&&ui.bub.innerHTML&&(G.phase==='ordering'||G.phase==='result'||G.bubOn));refresh();if(G.phase==='ordering'&&v!=='home'&&v!=='vitrin')actions([]);else if(G.phase==='ordering'&&v==='home')orderActions();
tip(null);if(v==='islik')toast('Bir araca ya da etiketine dokun',1400);else if(v==='bahce')toast('Toplamak için dokun<br>Alttan bölge seç',1800);else if(v==='pazar')toast('Bir tezgâha dokun',1300);else if(v==='vitrin')toast(G.stock.length?'Fiyatını değiştirmek için ürüne dokun':'Vitrin boş<br>Yeni ürün yap ile doldur',1700);else if(v==='depo')toast('Liste için raflara dokun',1400);
switching=false;requestAnimationFrame(()=>ui.fade.style.opacity=0)},190)}
let ZONE=0;function setZone(z){if(z===ZONE||switching)return;if(z===2&&!G.land){landSheet();return}ZONE=z;sfx.tap();document.querySelectorAll('#zones button').forEach(b=>b.classList.toggle('on',+b.dataset.z===z));const T=VIEWS.bahce;T.p.x=T.l.x=OB+(z===2?0:z*11);const dz=z===2?TZ-2.7:z===0?0.9:-1.1;T.p.z=10.2+dz;T.l.z=2.1+dz;ZM.z=ZM.t=1;ZM.px=ZM.pz=0;moveCam(T,0.7);
toast(['Çiftlik: süt, tüy, yün, at kılı','Bostan: tarlalar, bitkiler, kovan','Orman: taş, kil, kum, söğüt, boynuz','Tarla: büyük tarlalar, çift verim'][z+1],1500)}
document.querySelectorAll('#zones button').forEach(b=>b.onclick=()=>setZone(+b.dataset.z));document.querySelectorAll('#dtabs button').forEach(b=>b.onclick=()=>{sfx.tap();go(b.dataset.v)});
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>{go(b.dataset.v)});

const CN='<svg class="cn" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#e8a915" stroke="#7a5408" stroke-width="1.5"/><circle cx="8" cy="8" r="3.5" fill="none" stroke="#7a5408" stroke-width="1.2"/></svg>';
/* ---------- ses ---------- */
let AC=null,NB=null,sT=0;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state!=='running'){try{AC.resume()}catch(e){}try{const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){}}if(AC)loadSounds()}
var AC_RE=false;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
['pointerdown','touchend','click','keydown'].forEach(ev=>addEventListener(ev,()=>{if(AC_RE)return;if(!AC||AC.state!=='running')ac()},{capture:true,passive:true}));
document.addEventListener('pointerdown',ac,true);
function tone(f,d,type,vol,f2,delay){const a=AC;if(!a||!G.snd)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
g.gain.setValueAtTime(vol||0.15,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.connect(g);g.connect(BUS(AMBF?'a':'e'));o.start(t);o.stop(t+d+0.02)}
function noise(d,vol,freq,q,delay,f2){const a=AC;if(!a||!G.snd)return;if(!NB){NB=a.createBuffer(1,a.sampleRate,a.sampleRate);const ch=NB.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1}
const t=a.currentTime+(delay||0),s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=NB;s.loop=true;f.type='bandpass';f.frequency.setValueAtTime(freq||1000,t);if(f2)f.frequency.exponentialRampToValueAtTime(f2,t+d);f.Q.value=q||1;
g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol||0.2,t+Math.min(0.012,d*0.2));g.gain.exponentialRampToValueAtTime(0.001,t+d);s.connect(f);f.connect(g);g.connect(BUS(AMBF?'a':'e'));s.start(t,Math.random()*0.5);s.stop(t+d+0.02)}
const sfx={tap:()=>tone(480,0.05,'sine',0.05),swoosh:()=>{noise(0.26,0.045,320,0.6,0,520);tone(330,0.22,'sine',0.02,392)},pick:()=>{tone(620,0.08,'sine',0.12,980);tone(980,0.1,'sine',0.07,1300,0.06)},
cut:()=>{noise(0.045,0.16,4200,5);tone(2600,0.018,'square',0.025);noise(0.05,0.13,5200,6,0.07);tone(3100,0.018,'square',0.02,null,0.07)},
stitch:()=>{tone(1700,0.02,'triangle',0.07);noise(0.17,0.075,1600,3,0.02,4400)},
glue:()=>{tone(190,0.15,'sine',0.14,85);noise(0.11,0.07,520,2,0,240)},
punch:()=>{tone(150,0.1,'sine',0.32,58);noise(0.03,0.22,2400,1);tone(880,0.04,'square',0.035)},
thud:()=>{noise(0.24,0.05,720,7,0,300);tone(92,0.26,'sine',0.36,40,0.06);noise(0.1,0.18,250,0.7,0.06)},
sand:()=>noise(0.15,0.1,2700,0.6,0,1700),skive:()=>noise(0.17,0.085,1400,1.6,0,2900),wax:()=>noise(0.22,0.05,650,0.5,0,1150),
brush:()=>{noise(0.36,0.075,850,0.7,0,2300);tone(310,0.22,'sine',0.03,235)},drop:()=>{tone(400,0.08,'triangle',0.12,280);noise(0.04,0.08,1200,1)},
good:()=>{tone(660,0.1,'triangle',0.1);tone(880,0.14,'triangle',0.1,null,0.09)},bad:()=>tone(200,0.22,'sawtooth',0.06,130),coin:()=>{tone(1300,0.07,'square',0.045);tone(1750,0.18,'square',0.045,null,0.07)},cash:()=>{for(let i=0;i<9;i++)tone(2200+Math.random()*1800,0.06+Math.random()*0.05,i%2?'triangle':'square',0.03,null,i*0.055+Math.random()*0.02);tone(1300,0.08,'square',0.04);tone(1750,0.22,'square',0.04,null,0.5)},
fan:()=>[523,659,784,1047].forEach((f,i)=>tone(f,0.16,'triangle',0.11,null,i*0.09)),bell:()=>{tone(1560,0.5,'sine',0.09);tone(2340,0.35,'sine',0.045)},start:()=>tone(300,0.12,'triangle',0.09,450),
ready:()=>{tone(784,0.1,'sine',0.11);tone(1047,0.2,'sine',0.11,null,0.1)},plant:()=>{noise(0.12,0.13,500,0.8);tone(300,0.08,'sine',0.08,200,0.05)}};
Object.assign(sfx,{water:()=>{noise(0.6,0.09,3800,0.4);[0,0.12,0.25].forEach(d=>tone(1300,0.08,'sine',0.06,600,d))},seed:()=>[0,0.07,0.15].forEach(d=>tone(900+Math.random()*300,0.05,'triangle',0.06,null,d))});
const MU={g:null,next:0,step:0};const hz=m=>440*Math.pow(2,(m-69)/12);
const CH=[[50,57,60,64,69],[43,53,57,62,65],[48,55,59,64,67],[45,52,55,60,64]],PEN=[69,72,74,76,79,81];
function musInit(){if(!AC||MU.g)return;MU.g=AC.createGain();MU.g.gain.value=0;MU.g.connect(BUS('m'));MU.f=AC.createBiquadFilter();MU.f.type='lowpass';MU.f.frequency.value=1500;MU.f.connect(MU.g);
MU.d=AC.createDelay(1);MU.d.delayTime.value=0.43;MU.fb=AC.createGain();MU.fb.gain.value=0.3;MU.d.connect(MU.fb);MU.fb.connect(MU.d);MU.d.connect(MU.f)}
function mv(f,t,d,type,v,att,rel,dl){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.setValueAtTime(v,t+Math.max(att,d-rel));g.gain.linearRampToValueAtTime(0,t+d);
o.connect(g);g.connect(MU.f);if(dl)g.connect(MU.d);o.start(t);o.stop(t+d+0.05)}
/* ---------- ses dosyaları (sounds/list.json) ---------- */
const SB={};let sbTried=false,SBL=null;
function loadSounds(){if(sbTried||!AC)return;sbTried=true;const dec=(n,b)=>AC.decodeAudioData(b.slice(0),buf=>{SB[n.replace(/\.[^.]+$/,'')]=buf},()=>{});const go=l=>{SBL=l;l.forEach(n=>{let k=0;const w=()=>{if(SBRAW[n]){dec(n,SBRAW[n]);return}if(++k<40)setTimeout(w,250);else fetch(AU('sounds/'+n)).then(r=>r.arrayBuffer()).then(b=>dec(n,b)).catch(()=>{})};w()})};if(SBLIST)go(SBLIST);else fetch(AU('sounds/list.json')).then(r=>r.ok?r.json():[]).then(go).catch(()=>{})}
function playB(n,vol,loop,bus){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SB[n];s.loop=!!loop;if(!loop)s.playbackRate.value=0.95+Math.random()*0.1;g.gain.value=vol;s.connect(g);g.connect(BUS(bus||'e'));s.start();return {s,g}}
/* Kayıt dosyası varsa çal, yoksa false döner (sentez yedeğe düşer) */
/* bıçak: makas tıkırtısı olmadan yumuşak kesik sesi */
function sKnife(){noise(0.13,0.07,1700,1.1);noise(0.07,0.04,3400,2.5,0.05)}
function sGem(){sf('elmas',0.6)||sfx.fan()}
function sAch(){sf('basari',0.6)||sfx.fan()}
function sf(n,v){if(SB[n]&&AC&&G.snd){playB(n,v||0.6);return true}return false}
Object.keys(sfx).forEach(k=>{const f=sfx[k];sfx[k]=function(){if(SB[k]&&AC&&G.snd){playB(k,0.7);return}return f.apply(this,arguments)}});
/* ---------- hava durumu ---------- */
const WXI={acik:'sun',bulut:'cloud',yagmur:'umbrella',kar:'snow',ruzgar:'wind'};
const WX={acik:{ad:'Açık',ic:'☀'},bulut:{ad:'Bulutlu',ic:'☁'},yagmur:{ad:'Yağmurlu',ic:'☂'},kar:{ad:'Karlı',ic:'❄'},ruzgar:{ad:'Rüzgârlı',ic:'≋'}};
let wx='acik',wxK=1,wxNext=60,snowAcc=0,wxRainT=0;
function mkPrec(N,cx,cy,cz,sx,sy,sz,rainCol,ps){const rp=new Float32Array(N*6),sp=new Float32Array(N*3),d=[];for(let i=0;i<N;i++)d.push({x:Math.random(),y:Math.random(),z:Math.random(),s:0.7+Math.random()*0.6,ph:Math.random()*6});
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rp,3));const rl=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:rainCol,transparent:true,opacity:0.8}));rl.frustumCulled=false;rl.visible=false;S.add(rl);
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));const pm=new THREE.PointsMaterial({color:'#ffffff',size:ps,transparent:true,opacity:0.9,depthWrite:false});const pt=new THREE.Points(sg,pm);pt.frustumCulled=false;pt.visible=false;S.add(pt);
 return {N,d,rl,pt,pm,c:V(cx,cy,cz),sx,sy,sz,upd(dt,on){const t=wx,K=Math.min(1,wxK);const rain=on&&t==='yagmur',sn=on&&(t==='kar'||t==='ruzgar');rl.visible=rain;pt.visible=sn;if(!rain&&!sn)return;
  const n=Math.floor(this.N*K*(t==='ruzgar'?0.18:1)),c=this.c;if(rain)rg.setDrawRange(0,n*2);else sg.setDrawRange(0,n);pm.color.set(t==='ruzgar'?'#8aa04a':'#ffffff');
  for(let i=0;i<n;i++){const q=d[i];if(rain){q.y-=dt*2.2*q.s*(9/this.sy);q.x+=dt*0.02}else if(t==='kar'){q.y-=dt*0.09*q.s*(9/this.sy);q.x+=Math.sin(tt*0.8+q.ph)*dt*0.02}else{q.x+=dt*0.35*q.s*(16/this.sx);q.y+=Math.sin(tt*2+q.ph)*dt*0.03-dt*0.02}
   if(q.y<0)q.y+=1;if(q.y>1)q.y-=1;if(q.x>1)q.x-=1;const x=c.x+(q.x-0.5)*this.sx,y=c.y+q.y*this.sy,z=c.z+(q.z-0.5)*this.sz;
   if(rain){rp[i*6]=x;rp[i*6+1]=y;rp[i*6+2]=z;rp[i*6+3]=x+0.01*this.sx/16;rp[i*6+4]=y+0.035*this.sy;rp[i*6+5]=z}else{sp[i*3]=x;sp[i*3+1]=y;sp[i*3+2]=z}}
  if(rain)rg.attributes.position.needsUpdate=true;else sg.attributes.position.needsUpdate=true}}}
const PO=mkPrec(1800,0,0,0,18,9,16,'#eef4fa',0.09),PW=mkPrec(90,1.2,1.42,-3.855,1.5,1.15,0.01,'#7d8c99',0.035);
const WXBG={acik:null,bulut:'#bcc6cc',yagmur:'#8f9ba4',kar:'#dfe5ea',ruzgar:'#c3cfc0'},WXWIN={acik:'#ffe6a8',bulut:'#e4dcc4',yagmur:'#aab6bf',kar:'#eef2f5',ruzgar:'#f0e2b0'},WXL={acik:1,bulut:0.8,yagmur:0.62,kar:0.78,ruzgar:0.92};
var GRD;
function setWx(n,quiet){if(n===wx)return;wx=n;wxK=0;if(!quiet&&G.started)toast(WX[n].ic+' Hava '+WX[n].ad.toLowerCase()+(n==='yagmur'?'<br>Tarlalar kendiliğinden sulanır':''),1700);hud()}
const SEAS=[{ad:'İlkbahar',ic:'🌸',p:['sabun','saksi','sepet','mumset','balkav'],w:[0.34,0.2,0.32,0.14,0]},{ad:'Yaz',ic:'☀️',p:['sapka','gozluk','sepet','basket','anahtarlik','sise','esarp'],w:[0.62,0.18,0.1,0.1,0]},{ad:'Sonbahar',ic:'🍂',p:['tespih','kalemlik','canta','ayakkabi','yastik'],w:[0.24,0.24,0.32,0.2,0]},{ad:'Kış',ic:'❄️',p:['atki','yastik','mum','boks','terlik','balkav','hali','cezve'],w:[0.2,0.25,0.08,0.12,0.35]}];
const season=()=>Math.floor(((G.day||1)-1)/7)%4;let lastSeas=-1;
function rollWx(quiet){const w=SEAS[season()].w,K5=['acik','bulut','yagmur','ruzgar','kar'];let r=Math.random(),i=0;while(i<4&&r>=w[i]){r-=w[i];i++}setWx(K5[i],quiet)}
const AMB={};
function ambInit(){if(AMB.ok||!AC)return;AMB.ok=1;if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const ch=NB.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1}
 const mk=(type,f,q)=>{const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(OUT());s.start();return {fl,g}};
 AMB.rain=mk('lowpass',2400,0.3);const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=500;AMB.rain.fl.disconnect();AMB.rain.fl.connect(hp);hp.connect(AMB.rain.g);
 AMB.wind=mk('bandpass',420,0.9);const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=0.13;lg.gain.value=260;lfo.connect(lg);lg.connect(AMB.wind.fl.frequency);lfo.start();
 const l2=AC.createOscillator(),g2=AC.createGain();l2.frequency.value=0.21;g2.gain.value=0.25;l2.connect(g2);AMB.wm=AC.createGain();AMB.wm.gain.value=0.75;g2.connect(AMB.wm.gain);AMB.wind.g.disconnect();AMB.wind.g.connect(AMB.wm);AMB.wm.connect(OUT());
 ['rain','wind'].forEach(k=>{if(SB['amb_'+k]){AMB[k].fl.disconnect();AMB['f'+k]=playB('amb_'+k,0,true);AMB[k].g=AMB['f'+k].g}})}
let ambT=0,birdT=5;
function wxTick(dt){wxK=Math.min(1,wxK+dt*0.25);if(G.started&&tt>wxNext){wxNext=tt+150+Math.random()*150;rollWx()}
 const out=view==='bahce'||view==='pazar',win=view==='home'||view==='vitrin';
 PO.c.copy(camCur.l);PO.c.y=-0.5;PO.upd(dt,out);PW.upd(dt,win);
 const k=Math.min(1,wxK);if(out){const b=WXBG[wx];if(b)S.background.set(BGS[view]).lerp(new THREE.Color(b),k*0.75)}
 winM.color.set(WXWIN.acik).lerp(new THREE.Color(WXWIN[wx]),k);
 snowAcc=clamp(snowAcc+(wx==='kar'?dt*0.01:-dt*0.02),0,0.75);if(GRD)GRD.material.color.set('#86a852').lerp(new THREE.Color('#eef2f0'),snowAcc);
 if(wx==='yagmur'&&k>0.6&&tt>wxRainT){wxRainT=tt+4;let n=0;PL.forEach(o=>{if(o.own&&o.seed&&!o.w){o.w=true;o.end=NOW()+o.dur;n++}});if(n){plotTick();save()}}
 if(!AC||tt<ambT)return;ambT=tt+0.25;ambInit();const on=G.snd&&AC.state==='running',inside=out?1:0.32,T=AC.currentTime;
 AMB.rain.g.gain.setTargetAtTime(on&&wx==='yagmur'?0.09*k*inside:0,T,0.6);AMB.wind.g.gain.setTargetAtTime(on?(wx==='ruzgar'?0.16:wx==='kar'?0.07:wx==='yagmur'?0.04:0)*k*(out?1:0.4):0,T,0.8);
 if(on&&out&&wx==='acik'&&!G.night&&tt>birdT){birdT=tt+3+Math.random()*7;const f=2200+Math.random()*1400;tone(f,0.07,'sine',0.018,f*1.3);tone(f*1.1,0.06,'sine',0.014,f*1.45,0.11);if(Math.random()<0.5)tone(f*0.95,0.08,'sine',0.014,f*1.25,0.24)}}
function dayLightWx(){const m=WXL[wx]*1;[sun,gSun,pSun].forEach(l=>{if(l.visible)l.intensity*=m+(1-m)*(1-Math.min(1,wxK))})}

function musSched(){if(!AC||!MU.g||!G.mus||AC.state!=='running')return;if(SB.muzik){if(!MU.src){MU.src=AC.createBufferSource();MU.src.buffer=SB.muzik;MU.src.loop=true;const g=AC.createGain();g.gain.value=0.45;MU.src.connect(g);g.connect(MU.g);MU.src.start()}return}if(!SBL||SBL.some(n=>/^muzik/.test(n)))return;const be=60/68,e=be/2;if(MU.next<AC.currentTime)MU.next=AC.currentTime+0.1;
while(MU.next<AC.currentTime+0.6){const t=MU.next,st=MU.step,ch=CH[Math.floor(st/8)%4];
if(st%8===0){ch.forEach(m=>mv(hz(m),t,be*4+0.6,'triangle',0.016,1.1,1.3,false));mv(hz(ch[0]-12),t,be*1.8,'sine',0.07,0.03,1.2,false)}
if(st%8===4)mv(hz(ch[0]-12),t,be*1.6,'sine',0.05,0.03,1.1,false);
if(st%2===0&&st%8!==0&&Math.random()<0.5)mv(hz(ch[1+Math.floor(Math.random()*(ch.length-1))]),t,be*1.4,'sine',0.026,0.12,0.9,false);

MU.next+=e;MU.step++}}
setInterval(musSched,140);
function musSet(on){G.mus=on;ac();if(AC){musInit();const t=AC.currentTime;MU.g.gain.cancelScheduledValues(t);MU.g.gain.setTargetAtTime(on?0.6:0,t,on?1.2:0.4)}const b=$('musB');if(b)b.classList.toggle('off',!on&&!G.snd)}
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden){AC_RE=true;try{AC.suspend()}catch(e){}}else{try{AC.resume()}catch(e){}}});addEventListener('pageshow',e=>{if(e.persisted)AC_RE=true});
const sThr=(fn,gap)=>{if(tt-sT>(gap||0.07)){sT=tt;fn()}};
$('ui').addEventListener('click',e=>{if(e.target.closest('button'))sfx.tap()},true);

const CHX={};
/* ---------- müşteri ---------- */
const DOOR=V(-1.4,0,-3.4),SLOT=[V(0.3,0,-0.45),V(-0.4,0,-1.65),V(-1.0,0,-2.7)],Q=[];let cust=null,spawnT=1.2;
const tweens=[];const ease=k=>k<0.5?2*k*k:1-((-2*k+2)**2)/2;
function tween(dur,fn,done){tweens.push({t:0,dur,fn,done})}
let camTok=0;
/* sonuç ekranına geçiş: kamera başka bir hareketle kesilse bile sonuç mutlaka açılır */
function finCam(done){let ok=false;const go=()=>{if(ok)return;ok=true;camCur.p.copy(VIEWS.home.p);camCur.l.copy(VIEWS.home.l);done()};moveCam(VIEWS.home,1.1,go);setTimeout(go,1500)}
function moveCam(to,dur,done){const id=++camTok,fp=camCur.p.clone(),fl=camCur.l.clone();tween(dur,k=>{if(id!==camTok)return;camCur.p.lerpVectors(fp,to.p,k);camCur.l.lerpVectors(fl,to.l,k)},()=>{if(id===camTok&&done)done()})}
/* ---------- 3D modeller ---------- */
const CHR=[],ALLC=[];let DOORH=null;
/* Stil rehberi: hazır modellerin renklerini oyunun sıcak, toprak tonlu paletine çeker (aşırı doygunluk ve parlaklık kırpılır, hafif sıcak ton) */
function harmon(c){const h={};c.getHSL(h);if(h.s>0.58)h.s=0.58+(h.s-0.58)*0.3;h.l=Math.min(0.84,Math.max(0.1,h.l));c.setHSL(h.h,h.s,h.l);c.r=Math.min(1,c.r*1.03);c.b*=0.94;return c}
function prepModel(sc,nc){sc.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=!o.isSkinnedMesh;const ga=o.geometry.attributes;if(!ga.normal)o.geometry.computeVertexNormals();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.userData.prep)return;m.userData.prep=1;

if(m.map){m.map.encoding=THREE.LinearEncoding;m.map.needsUpdate=true}else{if(!nc)m.color.convertLinearToSRGB().multiplyScalar(1.12);harmon(m.color);m.flatShading=true}m.roughness=0.85;m.metalness=0;m.needsUpdate=true})}})}
const NOCONV=new Set(['wb_big','bookcase_open','scissors','scissors2','wallshelf']),OVR={anvil_wb:{metal:'#4e535c',wood:'#8a5530',_defaultMat:'#2e2e30'},barel_p:{'Material.005':'#7a4a28','Material.002':'#4a4644'},bench_wood:{mat22:'#9a7048',mat20:'#6b4528'},wb_grind:{wood:'#a8743e',woodDark:'#6b4528',metal:'#9aa0a8'},wb_kenney:{wood:'#a8743e',woodDark:'#6b4528',metal:'#9aa0a8',rock:'#e8dcc0'},handsaw:{lambert3SG:'#c4c8cc',lambert4SG:'#3a3a3a',lambert2SG:'#8a3a20'},scissors2:{Handle1Scissors1:'#b8402e',Steel1Scissors1:'#cfd3d8'},pine:{Bark_NormalTree:'#6b4a2b',Leaves_Pine:'#46733a'},m_rasp:{F44336:'#4a2350',FFFFFF:'#3f6a34'},m_coco:{_crayfishdiffuse:'#6b4a2b'},m_pondJ:{'8BC34A':'#7a9a50','4CAF50':'#6a8a44','039BE5':'#3a86c0','00BCD4':'#4aa0c8'},m_rocks:{'Material.040':'#8d8a84'},m_orn:{_crayfishdiffuse:'#c9a23a'},m_mulberry:{mat9:'#4a7a34',mat20:'#5a3a22'}},FLP=['#4f7a3a','#f2c230','#d9534f','#f4f0e6','#8a5bd0','#5f8a44','#f29ac0'],MIX=[];
/* Hareketsiz GLB modellerinde aynı malzemeyi kullanan parçaları tek ağda birleştirir (çizim çağrısını azaltır) */
function mergeStatic(g){if(g.animations&&g.animations.length)return;const sc=g.scene,ms=[];let bad=false;sc.updateMatrixWorld(true);
 sc.traverse(o=>{if(o.visible===false||o.isLight||o.isBone||o.isLine||o.isPoints)bad=true;if(o.isMesh){if(o.isSkinnedMesh||o.isInstancedMesh||Array.isArray(o.material)||!o.geometry.attributes.position||Object.keys(o.geometry.morphAttributes||{}).length)bad=true;ms.push(o)}});if(bad||ms.length<2)return;
 const by=new Map();ms.forEach(o=>{const k=o.material.uuid;if(!by.has(k))by.set(k,[]);by.get(k).push(o)});if(by.size>=ms.length)return;
 const inv=new THREE.Matrix4().copy(sc.matrixWorld).invert(),nf=a=>!a.normalized?1:a.array instanceof Uint8Array?255:a.array instanceof Uint16Array?65535:a.array instanceof Int8Array?127:a.array instanceof Int16Array?32767:1,out=[];
 for(const L of by.values()){const mat=L[0].material,has=k=>L.every(o=>o.geometry.attributes[k]),uv=has('uv'),col=has('color')&&L.every(o=>o.geometry.attributes.color.itemSize===L[0].geometry.attributes.color.itemSize),nr=has('normal');if((mat.map&&!uv)||(mat.vertexColors&&!col))return;
  const cs=col?L[0].geometry.attributes.color.itemSize:0;let nv=0,ni=0;L.forEach(o=>{const ge=o.geometry;nv+=ge.attributes.position.count;ni+=ge.index?ge.index.count:ge.attributes.position.count});
  const P=new Float32Array(nv*3),N=nr?new Float32Array(nv*3):null,U=uv?new Float32Array(nv*2):null,C=col?new Float32Array(nv*cs):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni),v=new THREE.Vector3(),M4=new THREE.Matrix4(),N3=new THREE.Matrix3();let vo=0,io=0;
  L.forEach(o=>{const ge=o.geometry,a=ge.attributes,pc=a.position.count;M4.multiplyMatrices(inv,o.matrixWorld);N3.getNormalMatrix(M4);const flip=M4.determinant()<0,pf=nf(a.position);
   for(let i=0;i<pc;i++){v.fromBufferAttribute(a.position,i).multiplyScalar(1/pf).applyMatrix4(M4);P[(vo+i)*3]=v.x;P[(vo+i)*3+1]=v.y;P[(vo+i)*3+2]=v.z;
    if(N){v.fromBufferAttribute(a.normal,i).applyMatrix3(N3).normalize();N[(vo+i)*3]=v.x;N[(vo+i)*3+1]=v.y;N[(vo+i)*3+2]=v.z}
    if(U){const f=nf(a.uv);U[(vo+i)*2]=a.uv.getX(i)/f;U[(vo+i)*2+1]=a.uv.getY(i)/f}
    if(C){const f=nf(a.color);for(let k=0;k<cs;k++)C[(vo+i)*cs+k]=a.color.array[i*a.color.itemSize+k]/f}}
   const n=ge.index?ge.index.count:pc;for(let t=0;t+2<n;t+=3){const x=ge.index?ge.index.getX(t):t,y=ge.index?ge.index.getX(t+1):t+1,z=ge.index?ge.index.getX(t+2):t+2;I[io++]=vo+x;I[io++]=vo+(flip?z:y);I[io++]=vo+(flip?y:z)}vo+=pc});
  const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.BufferAttribute(P,3));if(N)G2.setAttribute('normal',new THREE.BufferAttribute(N,3));else G2.computeVertexNormals();if(U)G2.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)G2.setAttribute('color',new THREE.BufferAttribute(C,cs));G2.setIndex(new THREE.BufferAttribute(I.subarray(0,io),1));G2.computeBoundingSphere();G2.computeBoundingBox();
  const m2=new THREE.Mesh(G2,mat);m2.castShadow=true;m2.receiveShadow=true;m2.name='birlesik';out.push(m2)}
 if(sc.children.some(c=>c.isBufferGeometry))return;while(sc.children.length)sc.remove(sc.children[0]);out.forEach(m=>sc.add(m))}
function glb(n,cb){if(GLC[n]){cb(GLC[n]);return}if(!THREE.GLTFLoader)return;if(GLW[n]){GLW[n].push(cb);return}GLW[n]=[cb];
 // Mantıksal ad aynı kalır. Alet görünümleri ve önbellek bu adı kullanıyor.
 const original='models/'+n+'.glb',variant='models/test_'+n+'.glb';
 const load=path=>new THREE.GLTFLoader().load(AU(path),g=>{prepModel(g.scene,NOCONV.has(n));let fi=0;g.scene.traverse(o=>{if(o.isMesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{const ov=OVR[n];if(ov&&ov[m.name])m.color.set(ov[m.name]);if(n==='scissors2'&&/Steel/.test(m.name))m.roughness=0.3;if(n==='pine'){const ps=o.geometry.attributes.position;o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox,H=bb.max.y-bb.min.y,R=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)/2,cx=(bb.max.x+bb.min.x)/2,cz=(bb.max.z+bb.min.z)/2,col=new Float32Array(ps.count*3),bk=new THREE.Color('#6b4a2b'),lf=new THREE.Color('#3f6a34'),lt=new THREE.Color('#5f8a44'),t=new THREE.Color();for(let i=0;i<ps.count;i++){const h=(ps.getY(i)-bb.min.y)/H,r=Math.hypot(ps.getX(i)-cx,ps.getZ(i)-cz)/R;if(h<0.3&&r<0.16)t.copy(bk);else t.copy(lf).lerp(lt,Math.min(1,h*0.9+r*0.3));col[i*3]=t.r;col[i*3+1]=t.g;col[i*3+2]=t.b}o.geometry.setAttribute('color',new THREE.BufferAttribute(col,3));m.vertexColors=true;m.color.set('#ffffff');m.needsUpdate=true}if(n==='flowers')m.color.set(FLP[fi++%FLP.length])})});
 g.scene.traverse(o=>{if(o.isMesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map&&m.transparent){m.transparent=false;m.alphaTest=0.5;m.depthWrite=true;m.side=THREE.DoubleSide}})});if(n!=='birch')try{mergeStatic(g)}catch(e){}GLC[n]=g;GLW[n].forEach(f=>f(g));GLW[n]=null},undefined,()=>{
  if(path!==original)load(original);
  else delete GLW[n];
 });
 load(TEMEL&&AV[variant]?variant:original);
}
function skin(o,n,opt){place(n,Object.assign({par:o,swap:1},opt,{cb:w=>{if(o.isMesh)o.material=HID}}))}
function fitM(n,o){const g=GLC[n];if(!g)return null;const m=g.scene.clone(),w=new THREE.Group();m.rotation.set(o.rx||0,0,o.rz||0);w.add(m);m.updateMatrixWorld(true);let bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(V(0,0,0));m.scale.multiplyScalar(o.h?o.h/sz.y:o.w/Math.max(sz.x,sz.z));m.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(m);m.position.set(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2);return w}
function place(n,o){glb(n,g=>{const sk=g.animations.length&&THREE.SkeletonUtils,m=sk?THREE.SkeletonUtils.clone(g.scene):g.scene.clone(),w=new THREE.Group();m.rotation.set(o.rx||0,0,o.rz||0);w.add(m);m.updateMatrixWorld(true);
 let bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(V(0,0,0));m.scale.multiplyScalar(o.h?o.h/sz.y:o.w/Math.max(sz.x,sz.z));m.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(m);
 m.position.set(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2);w.position.set(o.x||0,o.y||0,o.z||0);w.rotation.y=o.ry||0;(o.par||S).add(w);
 if(o.anim&&g.animations.length){const mx=new THREE.AnimationMixer(m),a=g.animations.find(c=>c.name===o.anim)||g.animations[0];const ac=mx.clipAction(a);ac.time=Math.random()*a.duration;ac.play();MIX.push(mx)}
 if(o.par&&o.swap)o.par.children.forEach(c=>{if(c!==w&&c.material!==HID)c.visible=false});o.cb&&o.cb(w)})}
function fitModel(o,h,ax){const bb=new THREE.Box3().setFromObject(o),sz=bb.getSize(V(0,0,0)),sc=h/sz[ax||'y'];o.scale.multiplyScalar(sc);const b2=new THREE.Box3().setFromObject(o);return b2}
if(THREE.GLTFLoader){const GL=new THREE.GLTFLoader();
['m_Casual','m_LongSleeve','m_Shirt','m_Suit','f_Casual','f_Alternative','f_Dress','f_TankTop','f_Woman2','m_Worker','m_Knight','c_farmer','c_business','c_punk','c_astro','c_archer','x_cirak','x_ciftci','x_coban'].forEach(n=>{LD.t++;GL.load(AU('models/'+n+'.glb'),g=>{LD.n++;g.nm=n;if(n==='c_archer'){const sc=g.scene,ey=M('#2a1d16',0.6),wh=M('#f2ece0',0.7),mo=M('#6b3a2e',0.8),sk=M('#5a3d28',0.85);sc.updateMatrixWorld(true);const rc=new THREE.Raycaster(),ms=[];sc.traverse(o=>{if(o.isMesh)ms.push(o)});const fz=(x,y,d)=>{rc.set(V(x,y,6),V(0,0,-1));const h=rc.intersectObjects(ms,true)[0];return h?h.point.z+0.02:d};
 [-0.17,0.17].forEach(x=>{const z=fz(x,10.12,0.5);put(sc,B(0.17,0.12,0.04),wh,x,10.12,z);put(sc,B(0.085,0.1,0.04),ey,x+(x<0?0.02:-0.02),10.11,z+0.02);put(sc,B(0.2,0.045,0.04),M('#4a3424'),x,10.28,fz(x,10.28,z)).rotation.z=x<0?-0.12:0.12});
 put(sc,B(0.22,0.05,0.05),mo,0,9.72,fz(0,9.72,0.5));const f=put(sc,B(0.36,0.32,0.38),sk,1.66,6.12,1.1);f.rotation.y=0.3}g.sex=n[0]==='f'?'f':n[0]==='m'?'m':'';prepModel(g.scene);const bb=new THREE.Box3().setFromObject(g.scene);g.h=bb.max.y-bb.min.y;g.y0=bb.min.y;g.cx=(bb.min.x+bb.max.x)/2;g.cz=(bb.min.z+bb.max.z)/2;if(n[0]==='x')CHX[n]=g;else CHR.push(g)},undefined,()=>{LD.n++})});
GL.load(AU('models/door.glb'),g=>{const d=g.scene;prepModel(d);const b=fitModel(d,2.3);d.position.set(-b.min.x,-b.min.y,-(b.min.z+b.max.z)/2);DOORH=new THREE.Group();DOORH.add(d);DOORH.position.set(-2.02,0,-3.8);DOORH.rotation.y=-1.55;S.add(DOORH);try{decoApply()}catch(e){}},undefined,()=>{});}
function anim(c,n,once){if(c&&(c.proc||c.stat)){c.cur=n;c.pt0=tt;return}if(!c||!c.A||!c.A[n])return;if(c.cur===n&&!once)return;const nx=c.A[n],pv=c.A[c.cur];nx.reset();nx.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat);nx.clampWhenFinished=!!once;nx.play();if(pv&&pv!==nx)pv.crossFadeTo(nx,0.3,false);c.cur=n;
 if(once){clearTimeout(c.ct);c.ct=setTimeout(()=>{if(c.cur===n)anim(c,c.walking?'walk':'idle')},nx.getClip().duration*1000+200)}}
const WN=[0,1,2,3,4,5].map(i=>[Math.sin(i*Math.PI/3+0.5)*2.15,-1.0+Math.cos(i*Math.PI/3+0.5)*2.0]),WE=[0,1,2,3,4,5].map(i=>[(i+5)%6,(i+1)%6]);
const WND=[];function mkWand(srcs){if(!CHR.length){setTimeout(mkWand,3000);return}[0,2,4].forEach((n,i)=>{const c=makeCustomer(srcs&&srcs[i]);c.wand=true;c.g.scale.multiplyScalar(0.78);c.n=n;c.g.position.set(OP+WN[n][0],0,WN[n][1]);WND.push(c);
  c.go=()=>{const taken=WND.filter(o=>o!==c).map(o=>o.n),opts=WE[c.n].filter(x=>!taken.includes(x));if(!opts.length){setTimeout(c.go,1500);return}const nx=pick(opts),q=WN[nx];c.n=nx;c.wt=V(OP+q[0]+(Math.random()-0.5)*0.3,0,q[1]+(Math.random()-0.5)*0.2);c.bl=0;c.fr=null;c.tok++;c.walking=true;anim(c,'walk')};setTimeout(c.go,800+i*2200)})}
function wandTick(dt){WND.forEach(c=>{if(!c.wt){if(c.fr!=null){let a=c.fr-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.g.rotation.y+=a*Math.min(1,dt*4)}return}const p=c.g.position,dx=c.wt.x-p.x,dz=c.wt.z-p.z,d=Math.hypot(dx,dz);if(d<0.03){c.wt=null;c.walking=false;c.fr=Math.PI+(Math.random()-0.5)*0.9;anim(c,'idle');setTimeout(c.go,1500+Math.random()*5000);return}const ux=dx/d,uz=dz/d;
  const blk=c.bl<3.5&&WND.some(o=>{if(o===c)return false;const ox=o.g.position.x-p.x,oz=o.g.position.z-p.z,od=Math.hypot(ox,oz);return od<0.6&&(ox*ux+oz*uz)>0.15*od});
  if(blk){c.bl+=dt;if(c.walking){c.walking=false;anim(c,'idle')}return}if(!c.walking){c.walking=true;anim(c,'walk')}if(c.bl>0)c.bl=Math.max(0,c.bl-dt*0.5);const st=Math.min(d,0.8*dt);p.x+=ux*st;p.z+=uz*st;const ry=Math.atan2(ux,uz);let a=ry-c.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));c.g.rotation.y+=a*Math.min(1,dt*8)})}
setTimeout(mkWand,6000);
/* ek müşteri modelleri (Quaternius): açılışı yavaşlatmasın diye sonradan yüklenir; müşteri havuzuna katılır, pazardaki gezenler de yenilenir */
const NEWC=[];setTimeout(()=>{if(!THREE.GLTFLoader)return;const L=new THREE.GLTFLoader(),NM=['c_witch','c_beach','c_advent','c_hooded','c_soldier'];let left=NM.length;
 NM.forEach((n,k)=>setTimeout(()=>L.load(AU('models/'+n+'.glb'),g=>{g.nm=n;g.sex='';prepModel(g.scene);const bb=new THREE.Box3().setFromObject(g.scene);g.h=bb.max.y-bb.min.y;g.y0=bb.min.y;g.cx=(bb.min.x+bb.max.x)/2;g.cz=(bb.min.z+bb.max.z)/2;CHR.push(g);NEWC.push(g);if(--left===0)wandRefresh()},undefined,()=>{if(--left===0)wandRefresh()}),k*1500))},9000);
function wandRefresh(){if(!NEWC.length||!WND.length)return;if(view==='pazar'){setTimeout(wandRefresh,8000);return}WND.forEach(c=>{c.tok++;S.remove(c.g);const i=ALLC.indexOf(c);if(i>=0)ALLC.splice(i,1)});WND.length=0;
 const pool=[...NEWC].sort(()=>Math.random()-0.5),old=CHR.filter(g=>!NEWC.includes(g)).sort(()=>Math.random()-0.5);mkWand([pool[0],old[0]||pool[1],pool[1]||old[1]])}
function makeCustomer(src0){if(src0||CHR.length){const src=src0||pick(CHR),m=THREE.SkeletonUtils.clone(src.scene),w=new THREE.Group(),sc=1.72/src.h;m.scale.multiplyScalar(sc);m.position.y=-src.y0*sc;if(Math.abs(src.cx||0)>0.3||Math.abs(src.cz||0)>0.3){m.position.x=-src.cx*sc;m.position.z=-src.cz*sc}w.add(m);w.position.copy(DOOR);S.add(w);
 const mix=new THREE.AnimationMixer(m),A={};src.animations.forEach(a=>A[a.name]=mix.clipAction(a));const c={g:w,head:new THREE.Object3D(),tok:0,at:false,mix,A,cur:'idle',sex:src.sex||''};if(A.idle){A.idle.time=Math.random()*3;A.idle.play()}
 if(!src.animations.length){c.stat={m,y:m.position.y};}if(!src.animations.length){const bn=n=>m.getObjectByName(n);const B0={ul:bn('UpperLegL'),ur:bn('UpperLegR'),ll:bn('LowerLegL'),lr:bn('LowerLegR'),al:bn('UpperArmL'),ar:bn('UpperArmR'),fl:bn('LowerArmL'),fr:bn('LowerArmR'),sp:bn('Spine1'),hd:bn('Head')};if(B0.ul&&B0.ur){c.proc=B0;c.rest={};for(const k in B0)if(B0[k])c.rest[k]=B0[k].quaternion.clone();const zq=a=>new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),a);if(c.rest.al)c.rest.al.multiply(zq(-1.2));if(c.rest.ar)c.rest.ar.multiply(zq(1.2));c.pt0=0}}
 ALLC.push(c);return c}
const g=new THREE.Group(),head=new THREE.Group();
put(g,B(0.5,0.5,0.3),M('#3a2f28'),0,0.25,0);put(g,Cy(0.28,0.36,1.05,8),M(pick(['#3f6fa8','#4f7a3a','#8a3a28','#6b4f8a','#c08a2a'])),0,1.0,0);
head.add(mesh(new THREE.SphereGeometry(0.24,12,10),M(pick(['#e8b58c','#c98d63','#f0c9a4','#9a6a48']))));
[-0.08,0.08].forEach(x=>put(head,new THREE.SphereGeometry(0.03,6,6),M('#1a1410'),x,0.04,0.21));
if(Math.random()<0.6)put(head,Cy(0.2,0.3,0.18,8),M(pick(['#5a3519','#2a2420','#7a5a3a'])),0,0.22,0);
head.position.y=1.78;g.add(head);g.position.copy(DOOR);S.add(g);const c={g,head,tok:0,at:false};ALLC.push(c);return c}
function walk(c,to,dur,done){const id=++c.tok,fr=c.g.position.clone();{const dd=fr.distanceTo(to);if(dd>0.05){const r0=c.g.rotation.y,td=Math.min(0.3,Math.max(dur,0.01)),t0=tt;let da=Math.atan2(to.x-fr.x,to.z-fr.z)-r0;da=Math.atan2(Math.sin(da),Math.cos(da));tween(td,()=>{if(id===c.tok)c.g.rotation.y=r0+da*Math.min(1,(tt-t0)/td)})}if(c.A&&c.A.walk)c.A.walk.timeScale=clamp(dd/Math.max(dur,0.01)/0.85,0.75,1.5)}c.walking=true;anim(c,'walk');tween(dur,k=>{if(id===c.tok)c.g.position.lerpVectors(fr,to,k)},()=>{if(id!==c.tok)return;c.walking=false;anim(c,'idle');done&&done()})}
function pCx(p){return Object.entries(p.need).reduce((a,[k,n])=>a+(k==='boya'?0:n),0)+Object.keys(p.need).length*0.5+p.steps.length/4}
function easyM(k){if(k==='boya'||(G.inv[k]||0)>0)return true;const mk=a=>MARKET.some(m=>m.k===a&&(!m.t||G.tier>=m.t));if(mk(k)||Object.values(CROPS).some(c=>c.out===k))return true;if(Object.entries(GOUT).some(([ad,o])=>o.includes(k)&&gOpen(ad)))return true;return ST.some(s=>stOwned(s)&&s.rec.some(r=>r.out[k]&&Object.keys(r.in).every(a=>mk(a)||(G.inv[a]||0)>0||Object.entries(GOUT).some(([ad,o])=>o.includes(a)&&gOpen(ad)))))}
/* sipariş akışı: başta en basit birkaç ürün sırayla, itibar arttıkça yelpaze genişler; son istenenler tekrar edilmez, hiç istenmemişler öne çıkar */
function ordPick(pool0,sp){if(!Array.isArray(G.ordH))G.ordH=[];if(!G.seenP||typeof G.seenP!=='object')G.seenP={};const r=G.rep||0,H=G.ordH,seen=G.seenP;let L=pool0.slice().sort((a,b)=>pCx(a)-pCx(b)||a.base-b.base);const cap=Math.max(3,3+Math.floor(r/48));if(r<360)L=L.slice(0,cap);
 const last=H.slice(-Math.min(3,L.length-1)),C=L.filter(p=>!last.includes(p.id));const W=(C.length?C:L).map(p=>{let w=1;if(!seen[p.id])w+=r<150?2.5:1.5;if(sp.includes(p.id))w+=1.5;if(r<40)w+=Math.max(0,3-L.indexOf(p))*0.6;return [p,w]});
 let t=W.reduce((a,x)=>a+x[1],0)*Math.random(),p=W[W.length-1][0];for(const [q,w] of W){if((t-=w)<=0){p=q;break}}H.push(p.id);if(H.length>8)H.shift();seen[p.id]=1;return p}
function mkOrder(){const pa=PRODS.filter(unlocked),mx=3.6+(G.rep||0)/84,pe=pa.filter(p=>pCx(p)<=mx),pz=(G.rep||0)<190?pa.filter(p=>pCx(p)<=mx+2&&Object.keys(p.need).every(easyM)):[],pool0=pz.length>=2?pz:pe.length>=2?pe:pa,sp=SEAS[season()].p,p=ordPick(pool0,sp),color=p.need.boya?pick(PAINTS):null,style=p.styles&&Math.random()<0.6?pick(p.styles):null;
if(G.first)Object.entries(p.need).forEach(([k,n])=>{const key=k==='boya'?'boya_'+color.id:k;G.inv[key]=Math.max(G.inv[key],n)});
return {p,color,style,budget:Math.round(p.base*(0.9+Math.random()*0.4)*(sp.includes(p.id)?1.2:1)*balM('sell')*prodM(p.id)*payM()/5)*5,hurry:!G.first&&(G.rep||0)>=145&&Math.random()<0.15}}
function spawn(){if(Q.length>=3)return;if(!CHR.length&&performance.now()<30000)return;const c=makeCustomer(),pv=G.stock.filter(x=>x.price>0);
if(!G.first&&pv.length&&Math.random()<0.45*(1+dB('vit'))){const it=pick(pv);c.order={buy:it.id,p:PRODS.find(x=>x.id===it.pid)};c.acc=c.accMax=35;c.dead=c.deadMax=9999;c.wait=90}
else if(!G.first&&!fOff('tamir',true)&&Math.random()<0.16){const o=c.order=mkRepOrder();c.acc=c.accMax=75;c.dead=c.deadMax=260;c.wait=170}
else{const o=c.order=mkOrder(),h=o.hurry;const rgs=(G.reg||[]).filter(r=>c.sex&&regSex(r)===c.sex);if(!G.first&&rgs.length&&Math.random()<0.3){const rg=pick(rgs),fp=PRODS.find(x=>x.id===rg.fav);if(fp&&unlocked(fp)&&fp.id!==o.p.id){o.p=fp;o.color=fp.need.boya?pick(PAINTS):null;o.style=null;o.budget=Math.round(fp.base*(1+Math.random()*0.3)*payM()/5)*5}o.reg=rg.ad}const pf=(1+0.8*clamp(1-(G.rep||0)/960,0,1))*(1+decoPat()+patB());c.acc=c.accMax=G.first?9999:Math.round((h?45:75)*pf);c.dead=c.deadMax=G.first?9999:Math.round(((h?150:280)+o.p.steps.length*20)*pf);c.wait=h?100:170}
c.g.visible=G.phase!=='craft';Q.push(c);cust=Q[0];hud();seat(c)}
function canMake(p){return Object.entries(p.need).every(([k,n])=>k==='boya'?PAINTS.some(c=>(G.inv['boya_'+c.id]||0)>=n):(G.inv[k]||0)>=n)}
function callMaster(){if(fOff('usta'))return;if(!G.open||G.night){toast('Dükkân kapalıyken müşteri gelmez',1500);return}if(Q.length>=3){toast('Sıra dolu, önce bekleyenlerle ilgilen',1500);return}if((G.elmas||0)<3){toast('3 elmas gerekli',1300);return}
 sfx.tap();openSheet('usta',`<h3>Usta müşteri çağır</h3><p style="margin:4px 0 10px;line-height:1.45">Ünlü bir usta dükkânına gelir. ürünün <b>4–6 katı</b> bütçeyle sipariş verir, iyi iş çıkarırsan <b>+20 itibara</b> kadar kazanırsın. Elindeki malzemeyle yapabileceğin bir ürün ister.</p><p class="chint" style="margin:0 0 12px">Ödeme ve itibar ürünün kalitesine göre değişir.</p><div class="pk" style="justify-content:center"><button class="btn g" id="msOk">Çağır · 3 ${typeof ic==='function'?ic('gem'):'elmas'}</button><button class="btn l" id="msNo">Vazgeç</button></div>`);
 $('msNo').onclick=()=>{sfx.tap();closeSheet()};$('msOk').onclick=()=>{closeSheet();callMasterGo()}}
function callMasterGo(){if((G.elmas||0)<3||Q.length>=3)return;
 G.elmas-=3;hud();const c=makeCustomer(),o=c.order=mkOrder();{const pool=PRODS.filter(p=>unlocked(p)&&canMake(p));if(pool.length){const p=pick(pool);o.p=p;const pc=p.need.boya?PAINTS.filter(c=>(G.inv['boya_'+c.id]||0)>=p.need.boya):[];o.color=p.need.boya?pick(pc.length?pc:PAINTS):null;o.style=p.styles&&Math.random()<0.6?pick(p.styles):null}}
 o.budget=Math.max(400,Math.round(o.p.base*(4+Math.random()*2)*payM()/50)*50);o.noHaggle=1;o.vip=1;o.hurry=false;c.acc=c.accMax=150;c.dead=c.deadMax=420+o.p.steps.length*20;c.wait=260;c.g.visible=G.phase!=='craft';Q.push(c);cust=Q[0];sfx.bell();toast('Usta müşteri yolda! Bütçesi yüksek',1600);save();seat(c)}
function seat(c){const i=Q.indexOf(c);if(i<0)return;c.at=false;const to=SLOT[i];walk(c,to,Math.max(0.5,c.g.position.distanceTo(to)/1.5),()=>{c.g.rotation.y=0;c.at=true;if(Q[0]===c&&G.phase==='idle')present(c)})}
function present(c){const o=G.order=c.order;G.phase='ordering';G.bubOn=true;sfx.bell();if(o.buy){presentBuy(c,o);return}
if(o.rep){say(`${pick(['Merhaba usta! ','İyi günler! ','Selam usta! '])}${o.p.__proto__.ad.toLowerCase()} ${WVERB[o.rep]}, tamir edebilir misin? ${o.budget} altın verebilirim.`);refresh();if(view==='home')orderActions();else toast('Dükkâna tamir için müşteri geldi',1800);return}
say(`${o.vip?'<b>Usta müşteri:</b> İşinizi çok övdüler. ':''}${o.reg?'<b>'+o.reg+':</b> Yine ben geldim usta! ':''}${o.hurry?'<b>Acelem var!</b> ':o.reg?'':pick(['Merhaba usta! ','İyi günler! ','Selam! '])}${o.color?o.color.ad+' ':''}${o.style?o.style.toLowerCase()+' ':''}${o.p.ad.toLowerCase()} istiyorum. Bütçem ${o.budget} altın${o.hurry?', zamanında biterse %20 fazlasını veririm':''}.`);
refresh();if(view==='home')orderActions();else toast('Dükkâna müşteri geldi',1800)}
function leave(c){const i=Q.indexOf(c);if(i<0)return;Q.splice(i,1);cust=Q[0]||null;c.g.visible=G.phase!=='craft';walk(c,DOOR,2,()=>{S.remove(c.g);const j=ALLC.indexOf(c);if(j>=0)ALLC.splice(j,1);if(c.mix)c.mix.stopAllAction()});
if(i===0&&(!G.order||G.order===c.order)){G.order=null;G.phase='idle';G.bubOn=false;say(null);actions([]);refresh()}hud();Q.forEach((x,j)=>{if(j>=i)seat(x)})}
function lose(c,msg,rp){G.st.lost++;G.rep=Math.max(0,G.rep-rp);toast(rp?`${msg}<br>İtibar −${rp}`:msg,2400);sfx.bad();leave(c)}
function qSer(){try{return Q.filter(c=>c.order).map(c=>{const o=c.order,so={};for(const k in o){const v=o[k];if(k==='p')so.p=v&&v.id;else if(k==='color')so.color=v&&v.id;else if(v==null||typeof v!=='object')so[k]=v}
 return {o:so,acc:c.acc,accMax:c.accMax,dead:c.dead,deadMax:c.deadMax,wait:c.wait,act:G.order===o&&(G.phase==='active'||G.phase==='craft')}})}catch(e){return []}}
function qRestore(){const L=G.qsL;G.qsL=null;if(!L)return;const el=Math.max(0,(Date.now()-(G.qsT||Date.now()))/1000);L.slice(0,3).forEach((d,i)=>{const p=PRODS.find(x=>x.id===d.o.p);if(!p)return;
 const o=Object.assign({},d.o,{p,color:d.o.color?PAINTS.find(x=>x.id===d.o.color)||null:null});if(o.rep&&WORN[o.rep])o.p=RP(p,o.rep);if(o.buy&&!G.stock.some(x=>x.id===o.buy))return;const c=makeCustomer();c.order=o;
 const keep=(v,mx)=>Math.max(el<600?Math.min(mx,25):0,v-el);c.accMax=d.accMax||75;c.deadMax=d.deadMax||300;c.acc=keep(d.acc!=null?d.acc:c.accMax,c.accMax);c.dead=keep(d.dead!=null?d.dead:c.deadMax,c.deadMax);c.wait=keep(d.wait!=null?d.wait:120,120);
 if((d.act?c.dead:c.acc)<=0&&i===0)return;c.g.visible=true;Q.push(c);if(i===0&&d.act&&Q.length===1){G.order=o;G.phase='active';G.bubOn=false}seat(c)});cust=Q[0]||null;hud();refresh()}
addEventListener('pagehide',()=>{try{save()}catch(e){}});document.addEventListener('visibilitychange',()=>{if(document.hidden)try{save()}catch(e){}});
function custTick(dt){if(!G.started||UF)return;if(G.qsL&&ALLC!==undefined){qRestore()}if(G.open&&!G.night){spawnT-=dt;if(spawnT<=0){spawnT=G.first?9e9:(22+Math.random()*24)*(1-dB('cust'))*(1-0.06*(G.dk||0));spawn()}}
for(let i=Q.length-1;i>=0;i--){const c=Q[i];if(!c.at)continue;
const mine=G.order&&G.order===c.order;
if(i>0||(!mine&&G.phase!=='idle')){c.wait-=dt;if(c.wait<=0){G.st.lost++;toast('Sırada bekleyen müşteri sıkılıp gitti',1800);sfx.bad();leave(c)}}
else if(G.phase==='ordering'){if(modalMode!=='haggle')c.acc-=dt;if(c.acc<=0)lose(c,'Müşteri beklemekten sıkıldı ve gitti',1)}
else if(G.phase==='active'||G.phase==='craft'){c.dead-=dt;if(c.dead<=0){if(G.phase==='craft'){c.dead=0;if(K)K.late=true}else lose(c,'Sipariş yetişmedi, müşteri gitti',2)}}}}
function patUI(){const c=Q[0],el=$('pat');let v=-1;if(c&&c.at){if(G.phase==='ordering'&&c.accMax<9000)v=c.acc/c.accMax;else if((G.phase==='active'||G.phase==='craft')&&c.deadMax<9000)v=c.dead/c.deadMax}
show(el,v>=0);if(v>=0){const b=el.firstChild;b.style.width=(v*100)+'%';b.style.background=v>0.5?'#9be37a':v>0.25?'#ffcf3a':'#ff7a5a'}}
function setOpen(v,quiet){G.open=v;doorM.color.set(v?'#f6d38a':'#5e5044');opM.color.set(v?'#2f6b5a':'#b5533c');if(quiet)return;sfx.bell();
if(!v){toast('Dükkân kapandı<br>İçerdekiler kalır, yeni müşteri gelmez',2000)}else{if(!G.first)spawnT=Math.min(spawnT,4);toast('Dükkân açıldı',1200)}refresh();save()}
$('openB').onclick=()=>{if(G.night){toast('Akşam oldu<br>Dükkân yarın sabah açılır',1600);return}setOpen(!G.open)};
const r5=v=>Math.max(5,Math.round(v/5)*5);
const pr=it=>PRODS.find(x=>x.id===it.pid);
const itemVal=it=>pr(it).base*(0.55+0.12*it.stars)*(it.mq?1.5:1);
const sugg=it=>r5(itemVal(it)*1.05);
const desc=it=>`${it.mq?'✨ usta işi ':''}${it.col?paintOf(it.col).ad.toLowerCase()+' ':''}${it.style?it.style.toLowerCase()+' ':''}${pr(it).ad.toLowerCase()}`;
function matchStock(o){if(!o||o.buy||o.free||o.rep)return null;return G.stock.filter(it=>it.pid===o.p.id&&(!o.color||it.col===o.color.id)&&(!o.style||it.style===o.style)).sort((a,b)=>b.stars-a.stars)[0]||null}
function orderActions(){const o=G.order;if(!o)return;if(o.buy){buyActions();return}const L=[btn('Siparişi al','g',()=>acceptOrder())];if(!o.haggled&&!o.noHaggle)L.push(btn('Pazarlık','',haggleOrder));
const m=matchStock(o);if(m)L.push(btn('Raftan ver '+'★'.repeat(m.stars),'l',()=>stockDeliver(m)));L.push(btn('Reddet','r',rejectOrder));actions(L)}
let HG=null;
function haggle(o){HG=Object.assign({round:1},o);renderH()}
function renderH(){const h=`<h3>Pazarlık</h3><p class="hq">“${HG.line}”</p>
<div class="brk"><span>Müşterinin teklifi</span><b>${HG.offer} altın</b></div><div class="brk"><span>Tur</span><b>${HG.round} / 3</b></div>
<div class="grp">Senin istediğin fiyat</div><div class="hgv"><button class="btn l" data-hd="-5">−5</button><b id="hv">${HG.ask}</b><button class="btn l" data-hd="5">+5</button></div>
<input type="range" id="hr" min="${HG.lo}" max="${HG.hi}" step="5" value="${HG.ask}" aria-label="Fiyat">
<div class="pk" style="justify-content:center;margin-top:10px"><button class="btn g" id="hOff">Teklif ver</button><button class="btn" id="hAcc">${HG.offer} altına anlaş</button><button class="btn r" id="hBack">Vazgeç</button></div>`;
openSheet('haggle',h);const hv=$('hv'),hr=$('hr'),setA=v=>{HG.ask=clamp(v,HG.lo,HG.hi);hv.textContent=HG.ask;hr.value=HG.ask};
hr.oninput=()=>setA(+hr.value);ui.sheet.querySelectorAll('[data-hd]').forEach(b=>b.onclick=()=>setA(HG.ask+ +b.dataset.hd));
$('hOff').onclick=hOffer;$('hAcc').onclick=()=>hDeal(HG.offer);$('hBack').onclick=hBack}
function hClose(){show(ui.modal,false);modalMode=null;const h=HG;HG=null;return h}
function hBack(){if(!HG)return;const h=hClose();h.onBack&&h.onBack()}
function hDeal(p){if(!HG)return;const h=hClose();sfx.good();h.onDeal(p)}
function hOffer(){if(!HG)return;const a=HG.ask;if(a<=HG.max){hDeal(a);return}const big=a>HG.max*1.35;HG.round+=big?2:1;
if(HG.round>3){const h=hClose();sfx.bad();h.onBreak();return}
HG.offer=Math.min(HG.max,r5(HG.offer+(HG.max-HG.offer)*0.55));HG.line=big?`${a} mı? Çok fazla! En fazla ${HG.offer} veririm.`:HG.round===3?`Son teklifim ${HG.offer} altın.`:pick([`Biraz artırayım: ${HG.offer} altın.`,`${HG.offer} olsun, anlaşalım.`,`En fazla ${HG.offer} verebilirim.`]);sfx.tap();renderH()}
function haggleOrder(){const o=G.order,c=Q[0];if(!o||o.haggled||G.phase!=='ordering')return;if(o.hmax==null)o.hmax=r5(o.budget*(1.08+Math.random()*0.35+(o.hurry?0.15:0)+dB('hag')));
haggle({line:`Bütçem ${o.budget} altın, ne dersin?`,offer:o.budget,max:o.hmax,ask:r5(o.budget*1.25),lo:o.budget,hi:r5(o.budget*1.8),
 onDeal:p=>{o.budget=p;o.haggled=true;acceptOrder(`Anlaştık, ${p} altın!`)},onBreak:()=>{o.haggled=true;lose(c,'Pazarlık bozuldu, müşteri gitti',1)},onBack:()=>{o.haggled=true;orderActions()}})}
function rmStock(it){G.stock=G.stock.filter(x=>x!==it);vitrinSync()}
function levelUp(){try{rmCheck()}catch(e){}const nt=tierOf(G.rep);if(nt>G.tier){G.tier=nt;restock();repDot();setTimeout(()=>{toast(`Kademe ${nt} açıldı!<br>${perkLi(nt).join('<br>')||'Yeni araçlar ve malzemeler'}<br>🎁 Ödülünü ⭐ itibara dokunup al`,3600);sfx.fan()},1500)}checkUnl()}
function cancelOrder(){const c=Q[0];if(!c||G.phase!=='active')return;if(!armBuy('cancel','Sipariş iptal edilsin mi? İtibar −3'))return;buyArm=null;say('Peki, başka zaman...');G.bubOn=true;lose(c,'Sipariş iptal edildi',3)}
function stockDeliver(it){const o=G.order,c=Q[0];if(!o||!c||!G.stock.includes(it))return;rmStock(it);const st=it.stars;let pay=Math.round(o.budget*(0.6+0.08*st));if(o.hurry)pay+=Math.round(o.budget*0.2);if(st===5)pay+=15;
G.gold+=pay;G.st.earned+=pay;G.st.deliv++;if(st===5)G.st.five++;G.rep=Math.max(0,G.rep+(st>=3?st:-1));if(G.first){G.first=false;spawnT=5}G.phase='leaving';G.order=null;G.n++;levelUp();
if(st>=4)anim(c,'clap',true);say(st>=4?'Hazır varmış, harika! Teşekkürler.':'Olur, idare eder.');sfx.coin();toast('+'+pay+' altın',1200);actions([]);refresh();save();setTimeout(()=>{G.bubOn=false;say(null);leave(c)},1300)}
function presentBuy(c,o){const it=G.stock.find(x=>x.id===o.buy);if(!it){say('Aradığım ürün satılmış galiba... Başka zaman.');actions([]);setTimeout(()=>{if(Q[0]===c)leave(c)},1700);return}
c.wtp=r5(itemVal(it)*(0.85+Math.random()*0.45));o.ok=it.price<=c.wtp;o.offer=o.ok?it.price:Math.min(it.price-5,r5(c.wtp*0.82));
say(o.ok?`Vitrindeki ${desc(it)} çok güzel! ${it.price} altına alıyorum.`:`Vitrindeki ${desc(it)} hoşuma gitti ama ${it.price} altın fazla. ${o.offer} olur mu?`);
refresh();if(view==='home'||view==='vitrin')buyActions();else toast('Vitrin için müşteri geldi',1800)}
function buyActions(){const o=G.order,c=Q[0],it=o&&G.stock.find(x=>x.id===o.buy);if(!it){actions([]);return}
if(o.ok)actions([btn(`Sat · ${it.price} altın`,'g',()=>sale(it,it.price)),btn('Vazgeç','r',rejectOrder)]);
else{const L=[btn(`${o.offer} altına sat`,'g',()=>sale(it,o.offer))];if(!o.haggled)L.push(btn('Pazarlık','',()=>{o.haggled=true;haggle({line:`${o.offer} altın verebilirim.`,offer:o.offer,max:c.wtp,ask:it.price,lo:o.offer,hi:Math.max(it.price,r5(c.wtp*1.6)),
 onDeal:p=>sale(it,p),onBreak:()=>lose(c,'Müşteri vazgeçip gitti',0),onBack:buyActions})}));L.push(btn('Reddet','r',rejectOrder));actions(L)}}
function sale(it,p){const c=Q[0];anim(c,'clap',true);if(!G.stock.includes(it))return;rmStock(it);G.gold+=p;G.st.earned+=p;G.st.sold++;const rp=(it.stars||3)>=5?1:0;G.rep+=rp;sfx.cash();toast(`+${p} altın${rp?` · +${rp} itibar`:''}`,1200);try{levelUp()}catch(e){}hud();say('Teşekkürler, güle güle kullanırım!');
G.phase='leaving';G.order=null;actions([]);refresh();save();setTimeout(()=>{G.bubOn=false;say(null);if(c)leave(c)},1200)}
function acceptOrder(msg){if(G.phase!=='ordering')return;G.phase='active';say(msg||'Harika, bekliyorum!');setTimeout(()=>{if(G.phase==='active'){G.bubOn=false;say(null)}},1800);refresh();
if(G.first)setTimeout(()=>toast('Kartta neyin eksik olduğu yazıyor.<br>Eksikleri bahçeden topla, atölyede işle.',3200),600)}
function rejectOrder(){if(G.phase!=='ordering')return;const c=Q[0],vip=c&&c.order&&c.order.vip,pen=vip?10:3;G.rep=Math.max(-50,G.rep-pen);hud();sf('reddet',0.55)||sfx.bad();toast(`Müşteri kırıldı · −${pen} itibar`,1500);save();leave(c)}
var PQ=new THREE.Quaternion(),PE=new THREE.Euler();function pRot(c,k,x,y,z){const b=c.proc[k];if(!b)return;PE.set(x,y,z);PQ.setFromEuler(PE);b.quaternion.copy(c.rest[k]).multiply(PQ)}
function procAnim(c){const t=tt*1.0,s=c.cur;if(s==='walk'){const a=Math.sin(t*8)*0.5;pRot(c,'ul',a,0,0);pRot(c,'ur',-a,0,0);pRot(c,'ll',Math.max(0,-a)*0.8,0,0);pRot(c,'lr',Math.max(0,a)*0.8,0,0);pRot(c,'al',-a*0.6,0,0);pRot(c,'ar',a*0.6,0,0);pRot(c,'sp',0,Math.sin(t*8)*0.06,0)}
 else if(s==='clap'||s==='wave'){const a=Math.abs(Math.sin(t*10))*0.4;pRot(c,'ul',0,0,0);pRot(c,'ur',0,0,0);pRot(c,'ll',0,0,0);pRot(c,'lr',0,0,0);pRot(c,'al',-1.1-a,0,0);pRot(c,'ar',-1.1-a,0,0);pRot(c,'fl',-0.6,0,0);pRot(c,'fr',-0.6,0,0)}
 else if(s==='work'){const a=Math.sin(t*6);pRot(c,'ar',-0.8+a*0.6,0,0);pRot(c,'fr',-0.5,0,0);pRot(c,'al',-0.3,0,0)}
 else{const a=Math.sin(t*1.6);['ul','ur','ll','lr','fl','fr'].forEach(k=>pRot(c,k,0,0,0));pRot(c,'al',a*0.04,0,0);pRot(c,'ar',-a*0.04,0,0);pRot(c,'sp',a*0.025,0,0);pRot(c,'hd',0,Math.sin(t*0.5)*0.15,0)}}

/* ---------- pazar, tedarikçi, depo ---------- */
let modalMode=null;
function openSheet(mode,html){crumb('pencere '+mode);if(modalMode!==mode)ui.sheet.scrollTop=0;modalMode=mode;ui.sheet.innerHTML=html;ui.modal.classList.toggle('thru',mode==='result');if(mode==='result'&&RZ.t===1)RZ.t=1.9;{let h=$('zhint');if(mode==='result'){if(!h){h=document.createElement('div');h.id='zhint';ui.modal.parentNode.appendChild(h)}h.textContent='İki parmakla yakınlaştır · tek parmakla çevir';show(h,true)}else if(h)show(h,false)}show(ui.modal,true)}
function closeSheet(){show(ui.modal,false);modalMode=null;refresh()}
ui.modal.addEventListener('click',e=>{if(e.target!==ui.modal||modalMode==='result')return;if(modalMode==='haggle')hBack();else closeSheet()});
const closeBtn='<div style="margin-top:12px;text-align:center"><button class="btn g" data-close>Kapat</button></div>';
function wire(){ui.sheet.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeSheet)}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LOGOS=['star','leaf','crown','diamond','hammer','heart'],LCOL=['#a3302a','#2c3e6b','#3f7a2a','#c9982a','#5e3a6e','#262220'];
function drawLogo(c,id,x,y,r,col){c.save();c.translate(x,y);c.fillStyle=col;c.beginPath();
if(id==='star'){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*0.45:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}}
else if(id==='leaf'){c.moveTo(0,-r);c.quadraticCurveTo(r*1.1,-r*0.2,0,r);c.quadraticCurveTo(-r*1.1,-r*0.2,0,-r)}
else if(id==='crown'){[[-r,r*0.7],[-r,-r*0.5],[-r*0.45,r*0.1],[0,-r*0.8],[r*0.45,r*0.1],[r,-r*0.5],[r,r*0.7]].forEach(p=>c.lineTo(p[0],p[1]))}
else if(id==='diamond'){[[0,-r],[r*0.75,0],[0,r],[-r*0.75,0]].forEach(p=>c.lineTo(p[0],p[1]))}
else if(id==='hammer'){c.rect(-r*0.8,-r*0.9,r*1.6,r*0.6);c.rect(-r*0.15,-r*0.3,r*0.3,r*1.25)}
else{c.moveTo(0,r*0.9);c.bezierCurveTo(-r*1.5,-r*0.2,-r*0.6,-r*1.2,0,-r*0.4);c.bezierCurveTo(r*0.6,-r*1.2,r*1.5,-r*0.2,0,r*0.9)}
c.closePath();c.fill();c.restore()}
const lcv=document.createElement('canvas');lcv.width=lcv.height=96;
function logoURL(id){const c=lcv.getContext('2d');c.clearRect(0,0,96,96);c.fillStyle='#f3e6c8';c.beginPath();c.arc(48,48,44,0,7);c.fill();c.lineWidth=5;c.strokeStyle=G.shop.col;c.stroke();drawLogo(c,id||G.shop.logo,48,50,26,G.shop.col);return lcv.toDataURL()}
const scv=document.createElement('canvas');scv.width=512;scv.height=160;const stex=new THREE.CanvasTexture(scv);
add(B(1.5,0.5,0.06),M('#5a3519'),-1.4,2.8,-3.86);{const sp=new THREE.Mesh(new THREE.PlaneGeometry(1.4,0.42),new THREE.MeshBasicMaterial({map:stex,toneMapped:false}));sp.position.set(-1.4,2.8,-3.82);S.add(sp)}
function drawSign(){const c=scv.getContext('2d');c.fillStyle='#f3e6c8';c.fillRect(0,0,512,160);c.strokeStyle='#3b2616';c.lineWidth=8;c.strokeRect(4,4,504,152);drawLogo(c,G.shop.logo,82,82,46,G.shop.col);c.fillStyle='#3b2616';c.textBaseline='middle';
let fs=60;do{fs-=4;c.font=`600 ${fs}px Fredoka,system-ui,sans-serif`}while(c.measureText(G.shop.ad).width>345&&fs>20);c.fillText(G.shop.ad,148,84);stex.needsUpdate=true}
let menuTab='hub',rstArm=false;
function reqTxt(p){const a=[];if(p.gem&&!(G.gemR&&G.gemR[p.id]))a.push(`💎 ${p.gem} ile açılan nadir tarif · Koleksiyon'dan aç`);if(G.tier<p.tier)a.push(`Kademe ${p.tier} (itibar ${TIERS[p.tier]})`);if(p.after){const n=(G.cat[p.after[0]]||{n:0}).n;if(n<p.after[1])a.push(`${p.after[1]} ${PRODS.find(x=>x.id===p.after[0]).ad.toLowerCase()} üret (${n}/${p.after[1]})`)}if(p.tools)p.tools.forEach(t=>{if(!(G.eq&&G.eq[t]&&G.eq[t].own))a.push('Gerekli alet: '+EQ.find(x=>x.id===t).ad)});return a.join(' · ')}
var slDel=null,exA=false,exT=0;
const MH=[['defter','Koleksiyon','Ürün, alet ve malzeme kartları','cards'],['yat','Yatırımlar','Çırak, çiftçi, çoban, sigorta','invest'],['ext','Ticaret','Özel sipariş, kervan, yarışma','trade'],['eq','Ekipman','Aletlerin ve bakımı','tool'],['ist','İstatistik','Satışlar ve günlük görevler','chart'],['ach','Başarımlar','Hedefler ve ödüller','trophy'],['mud','Müdavimler','Sadık müşterilerin','people']];
const MIC={gift:'<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19V6.5h-19zM12 6.5V20M12 6.5C10 3 6.5 3.2 7 5.2c.3 1.2 3 1.3 5 1.3zM12 6.5c2-3.5 5.5-3.3 5-1.3-.3 1.2-3 1.3-5 1.3z"/>',cards:'<rect x="3" y="5" width="11" height="15" rx="2"/><path d="M10 4l8 1.6a2 2 0 0 1 1.6 2.4l-2.4 11"/>',invest:'<path d="M4 20h16M6 16v-5M10 16V8M14 16v-7M18 16V5"/>',trade:'<path d="M3 17h13l-3 3M21 7H8l3-3"/>',tool:'<path d="M14 6l4 4M4 20l8-8M13 4l7 7-3 3-7-7z"/>',chart:'<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',people:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 20a5 5 0 0 0-3-4.6"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'};
const mic=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||24}" height="${s||24}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${MIC[k]}</svg>`;
const MBK=t=>`<h3 class="bkh"><button class="bkb" id="mnBack" aria-label="Geri">‹</button>${t}</h3>`;
function renderMenu(){
if(menuTab==='hub'||!menuTab){const h=`<div class="mhd"><img id="shopL" src="${logoURL()}" alt=""><div><h3 id="shopH">${esc(G.shop.ad)}</h3><small>${SEAS[season()].ic} ${SEAS[season()].ad} · ${((G.day||1)-1)%7+1}/7. gün · Kademe ${G.tier}</small></div></div><div class="mstat"><span><b>${G.rep}</b>itibar</span><span><b>${G.st.deliv}</b>teslimat</span><span><b>${G.st.lost}</b>kaçan</span></div><div class="mgrid">${MH.filter(m=>!tOff('m_'+m[0])).map(([k,a,d,ic])=>`<button class="mtile" data-mt="${k}"><i>${mic(ic,26)}</i><b>${a}${k==='eq'&&EQ.some(e=>{const q=G.eq&&G.eq[e.id];return q&&q.own&&q.dur<=5})?' •':''}</b><small>${d}</small></button>`).join('')}</div>`;
 openSheet('menu',h+closeBtn);wire();ui.sheet.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{sfx.tap();menuTab=b.dataset.mt;renderMenu()});return}
const MT={defter:'Koleksiyon',yat:'Yatırımlar',ext:'Ticaret',eq:'Ekipman',ist:'İstatistik',ach:'Başarımlar',mud:'Müdavimler',ayar:'Ayarlar',kayit:TEMEL?'Kayıt':'Kayıt ve hesap'};
let h=MBK(MT[menuTab]||'Menü');
if(menuTab==='defter')h+=renderColl();else if(menuTab==='yat')h+='<p class="chint">Kademe ayrıcalıkları, dükkân büyütme ve senin yerine çalışan yardımcılar.</p><div class="yat">'+renderInvest()+'</div>';else if(menuTab==='mud')h+='<div class="yat">'+renderRegs()+'</div>';else if(menuTab==='ext')h+=renderExt()+renderTrade();else if(menuTab==='eq')h+=renderEq();else if(menuTab==='ist')h+=renderDQ()+'<div class="grp">Usta sınavı</div>'+uxRow()+renderStats();else if(menuTab==='ach')h+=ACH.map(a=>{const v=Math.min(a.goal,a.get()),d=G.ach[a.id];return `<div class="row"><div class="n">${a.ad}<small>${a.desc} · ${v}/${a.goal}</small><div class="bar"><i style="width:${v/a.goal*100}%"></i></div></div><b style="white-space:nowrap" class="${d?'bonc':''}">${d?'✓ ':''}+${a.gold}${a.gem?' · '+a.gem+' 💎':''}</b></div>`}).join('');
else if(menuTab==='kayit')h+=`<div class="grp">Kayıt</div><div class="pk"><button class="btn g" id="svB">Şimdi kaydet</button><button class="btn l" id="hmB">${exA?(G.phase==='craft'?'Üretim yarıda kalır · Emin misin?':'Kaydedip çıkılsın mı? Dokun'):'Ana ekrana dön'}</button></div>${shopsHTML()}${TEMEL?'<p class="chint">'+(NATIVE?'İlerlemen yalnızca bu telefonda tutulur. Uygulamayı silersen dükkânın da silinir.':'Test sürümünde ilerlemen sadece bu cihazda tutulur; ana oyundaki dükkânını etkilemez.')+'</p>':renderAcct()+'<div class="grp">Bulut kaydı</div>'}${TEMEL?'':G.cloud?`<p style="font-size:12px;margin:0 0 6px;opacity:.8">Kayıt kodun (başka cihazda giriş ekranındaki <b>Kayıt koduyla devam et</b>e yaz):</p><div class="ccode">${fmtCode(G.cloud)}</div><p style="font-size:12px;margin:2px 0 6px;opacity:.75">Otomatik bulut kaydı açık · son kayıt: ${G.clOk?fmtT((Date.now()-G.clOk)/1000)+' önce':'bekleniyor'}</p><div class="pk"><button class="btn g" id="clPush">Şimdi buluta kaydet</button><button class="btn l" id="clCopy">Kodu kopyala</button></div><p style="font-size:11px;margin:6px 0 0;opacity:.65">${G.clOk?'Son bulut kaydı: '+new Date(G.clOk).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}):'Oynarken kendiliğinden kaydedilir'} · Kodu kimseyle paylaşma</p>`:`<p style="font-size:12px;margin:0 0 8px;opacity:.8">Açınca ilerlemen buluta kaydedilir; başka cihazdan kodla kaldığın yerden devam edersin.</p><button class="btn g" id="clOn">Bulut kaydını aç</button>`}<div class="grp">Bu dükkân</div>${G.owner?`<div class="grp">Yönetici</div><p style="font-size:12px;margin:0 0 6px;opacity:.8">Yönetici modu açık: depo, raf ve vitrin sınırsız, aletler yıpranmaz.</p><div class="pk"><button class="btn l" id="owG">+1000 altın</button><button class="btn l" id="owR">+50 itibar</button><button class="btn l" id="owE">+50 elmas</button><button class="btn l" id="owU">Bahçe ve istasyonların hepsini aç</button><button class="btn l" id="owO">Yönetici modunu kapat</button></div>`:NATIVE?'':`<div class="grp">Yönetici</div><div class="pk"><input id="owI" placeholder="Yönetici kodu" autocomplete="off" style="flex:1;min-width:0;text-transform:uppercase"><button class="btn l" id="owB">Gir</button></div>`}${rstArm?`<p style="font-size:12px;margin:4px 0 6px">Bu dükkân ve tüm ilerlemesi silinecek. Geri alınamaz.</p><div class="pk"><button class="btn r" id="rstB">Bu cihazdan sil</button>${G.cloud?'<button class="btn r" id="rstC">Buluttan da sil</button>':''}<button class="btn l" id="rstX">Vazgeç</button></div>`:'<button class="btn r" id="rstB">Bu dükkânı sil</button>'}`;else h+=`<div class="grp">Dükkân adı</div><input id="shopN" maxlength="18" value="${esc(G.shop.ad)}"><div class="grp">Logo</div><div class="pk">${LOGOS.map(l=>`<button class="lg ${G.shop.logo===l?'sel':''}" data-lg="${l}"><img src="${logoURL(l)}" alt="${l}"></button>`).join('')}</div>
<div class="grp">Logo rengi</div><div class="pk">${LCOL.map(c=>`<button class="btn col ${G.shop.col===c?'sel':''}" data-lc="${c}" aria-label="renk" style="background:${c};width:42px;height:42px;min-height:0"></button>`).join('')}</div>
<div class="grp">Ses</div><div style="display:flex;align-items:center;gap:10px;margin:2px 0 8px"><span style="font-size:13px;width:62px">Ana ses</span><input id="volR" type="range" min="0" max="1" step="0.05" value="${G.vol!=null?G.vol:1}" style="flex:1"></div>${[["m","🎵 Müzik"],["a","🌿 Ortam"],["e","🔨 Efekt"]].map(([k,l])=>`<div style="display:flex;align-items:center;gap:10px;margin:2px 0 6px"><span style="font-size:13px;width:62px">${l}</span><input class="vvR" data-k="${k}" type="range" min="0" max="1" step="0.05" value="${VV()[k]}" style="flex:1"></div>`).join("")}${G.notif?`<p style="font-size:12px;margin:0 0 6px;opacity:.8">Sunucu bildirimi: ${pdev()?'bağlı ✓':'bağlı değil'+(pushErr?' · '+pushErr:'')}</p>`:''}<div class="swl"><button class="swr" id="sndB"><span>Efektler</span><i class="sw ${G.snd?'on':''}"></i></button><button class="swr" id="mus2"><span>Müzik</span><i class="sw ${G.mus?'on':''}"></i></button><button class="swr" id="vibB"><span>Titreşim</span><i class="sw ${G.vib!==false?'on':''}"></i></button><button class="swr" id="hntB"><span>Malzeme ipuçları</span><i class="sw ${G.hint!==false?'on':''}"></i></button><button class="swr" id="ntB"><span>Bildirimler</span><i class="sw ${G.notif?'on':''}"></i></button></div>${G.notif?'<button class="lnk" id="ntT">Test bildirimi gönder</button>':''}`+`<button class="mlink" id="gfB">${mic('gift',20)}<span>Hediye kodu<small>Kodun varsa burada kullan</small></span><b>›</b></button><button class="mlink" id="repB">${mic('chart',20)}<span>Sorun bildir<small>Bir hata gördüysen bize yaz</small></span><b>›</b></button><button class="mlink" data-mt="kayit">${mic("gear",20)}<span>${TEMEL?'Kayıt<small>Kaydet, dükkânlarım</small>':'Kayıt ve hesap<small>Kaydet, dükkânlarım, bulut kodu</small>'}</span><b>›</b></button>`+(NATIVE?`<button class="mlink" id="gzB">${mic('cards',20)}<span>Gizlilik<small>Oyun hiçbir veri toplamaz</small></span><b>›</b></button><p class="chint" style="text-align:center">Arasta · sürüm ${VER}</p>`:'');
openSheet('menu',h+closeBtn);wire();{const rb=$('repB');if(rb)rb.onclick=()=>{sfx.tap();openReport()}}{const zb=$('gzB');if(zb)zb.onclick=()=>{sfx.tap();openPrivacy()}}{const gb=$('gfB');if(gb)gb.onclick=()=>{sfx.tap();openGift()}}{const bk=$('mnBack');if(bk)bk.onclick=()=>{sfx.tap();menuTab=menuTab==='kayit'?'ayar':'hub';renderMenu()}}if(menuTab==='eq')wireEq();if(menuTab==='defter')wireColl();
ui.sheet.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{menuTab=b.dataset.mt;rstArm=false;renderMenu()});
ui.sheet.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{G.shop.logo=b.dataset.lg;drawSign();save();renderMenu()});
ui.sheet.querySelectorAll('[data-lc]').forEach(b=>b.onclick=()=>{G.shop.col=b.dataset.lc;drawSign();save();renderMenu()});
const n=$('shopN');if(n)n.oninput=()=>{G.shop.ad=n.value.trim()||'Dükkânım';$('shopH').textContent=G.shop.ad;drawSign();save()};
const sb=$('sndB');if(sb)sb.onclick=()=>{G.snd=!G.snd;save();renderMenu()};const m2=$('mus2');if(m2)m2.onclick=()=>{musSet(!G.mus);save();renderMenu()};
ui.sheet.querySelectorAll('[data-xa]').forEach(b=>b.onclick=()=>{const X=G.ext,i=X.offers.findIndex(a=>String(a.id)===b.dataset.xa);if(i<0)return;if(X.act.length>=3+G.tier){toast('En fazla '+(3+G.tier)+' özel sipariş alabilirsin',1500);return}const a=X.offers.splice(i,1)[0];a.due=NOW()+a.hrs*3600;X.act.push(a);if(!X.next||X.next<NOW())X.next=NOW()+300;sfx.coin();save();renderMenu()});ui.sheet.querySelectorAll('[data-xd]').forEach(b=>b.onclick=()=>{const X=G.ext,i=X.act.findIndex(a=>String(a.id)===b.dataset.xd);if(i<0)return;const a=X.act[i],L=extHas(a);if(!L)return;const rm=L.slice(0,a.q||1);G.stock=G.stock.filter(x=>!rm.includes(x));G.store=(G.store||[]).filter(x=>!rm.includes(x));X.act.splice(i,1);G.gold+=a.rw;G.rep+=a.rp;G.st.deliv++;chDeliv();sfx.coin();sfx.fan();toast(`${a.from} memnun!<br>+${a.rw} altın · +${a.rp} itibar`,2000);vitrinSync();storeSync();hud();save();renderMenu()});tradeWire();acctWire();dkBind();uxBind();ui.sheet.querySelectorAll('[data-dq]').forEach(b=>b.onclick=()=>{const t=G.dq.t[+b.dataset.dq];if(!t||t.ok||dqProg(t)<t.n)return;t.ok=true;G.gold+=t.rw;sfx.coin();if(G.dq.t.every(x=>x.ok)&&!G.dq.gm){G.dq.gm=1;G.elmas=(G.elmas||0)+2;toast('+'+t.rw+' altın<br>Tüm görevler bitti: <b>+2 💎</b>',2200)}else toast('+'+t.rw+' altın',1200);hud();save();renderMenu()});const vr=$('volR');if(vr)vr.oninput=()=>{G.vol=+vr.value;if(MG)MG.gain.value=G.vol;save()};ui.sheet.querySelectorAll('.vvR').forEach(r=>r.oninput=()=>{G.vv=Object.assign(VV(),{[r.dataset.k]:+r.value});busMix();if(r.dataset.k!=='m'&&AC&&G.snd)(r.dataset.k==='e'?sfx.tap:()=>ambPlay(SB.kus?'kus':'tavuk',0.3))();save()});const ntB=$('ntB');if(ntB)ntB.onclick=notifToggle;const ntT=$('ntT');if(ntT)ntT.onclick=async()=>{if(!pdev()){ntT.textContent='Bağlanıyor…';const ok=await pushSub();if(!ok){toast('Bağlanamadı: '+pushErr,3000);renderMenu();return}}const it=pushItems();it.unshift({at:Math.round(NOW()+45),t:'Arasta',b:'Test bildirimi: her şey çalışıyor!'});rpc('arasta_push_set',{p_dev:pdev(),p_items:it.slice(0,30)}).then(()=>toast('Test bildirimi 1 dakika içinde gelecek.<br>Şimdi oyunu kapatabilirsin.',3000)).catch(e=>toast('Gönderilemedi',2000));renderMenu()};const vbB=$('vibB');if(vbB)vbB.onclick=()=>{G.vib=G.vib===false?true:false;vib(30);save();renderMenu()};const hnB=$('hntB');if(hnB)hnB.onclick=()=>{G.hint=G.hint===false?true:false;save();renderMenu();renderCard()};const svB=$('svB');if(svB)svB.onclick=()=>{save();sfx.good();toast('Kaydedildi',1100)};const hmB=$('hmB');if(hmB)hmB.onclick=()=>{if(!exA){exA=true;renderMenu();clearTimeout(exT);exT=setTimeout(()=>{exA=false;if(!ui.modal.classList.contains('hide'))renderMenu()},4000);return}exA=false;hmB.textContent='Kaydediliyor…';hmB.disabled=true;save();let gone=false;const out=()=>{if(gone)return;gone=true;try{sessionStorage.setItem('arasta-menu','1')}catch(e){}ui.fade&&(ui.fade.style.opacity=1);setTimeout(()=>location.reload(),250)};Promise.resolve(cloudPush(true)).catch(()=>{}).then(out);setTimeout(out,2500)};ui.sheet.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>goSlot(b.dataset.sl));ui.sheet.querySelectorAll('[data-sd]').forEach(b=>b.onclick=async()=>{const n=b.dataset.sd,how=b.dataset.how;if(!how){slDel=n;renderMenu();return}const i=slotInfo(n);
 if(how==='all'&&i&&i.cloud){b.disabled=true;b.textContent='Siliniyor…';let r;try{r=await rpc('arasta_save_del',{p_code:i.cloud})}catch(e){r='net'}if(r!=='ok'){toast('Buluttan silinemedi, bağlantını kontrol et',2200);renderMenu();return}}
 try{localStorage.removeItem(SKOF(n))}catch(e){}slDel=null;SHD=null;sfx.tap();toast(how==='all'?'Dükkân her yerden silindi':'Dükkân bu cihazdan silindi',1800);renderMenu()});
 ui.sheet.querySelectorAll('[data-sdx]').forEach(b=>b.onclick=()=>{slDel=null;renderMenu()});
const clOn=$('clOn');if(clOn)clOn.onclick=()=>{G.cloud=newCode();save();cloudPush(true).then(r=>{toast(r?'Bulut kaydı açık':'Bağlantı yok, sonra tekrar denenecek',1600);renderMenu()});renderMenu()};const clP=$('clPush');if(clP)clP.onclick=()=>{save();cloudPush(true).then(r=>{toast(r?'Buluta kaydedildi':'Bağlantı yok',1300);renderMenu()})};const clC=$('clCopy');if(clC)clC.onclick=()=>{try{navigator.clipboard.writeText(fmtCode(G.cloud)).then(()=>toast('Kod kopyalandı',1200))}catch(e){}};
const exB=$('exB');if(exB)exB.onclick=()=>{const c=exportSave();const T=$('imT');T.classList.remove('hide');T.value=c;T.select();try{navigator.clipboard.writeText(c).then(()=>toast('Kayıt kodu kopyalandı',1300),()=>toast('Kodu seçip kopyala',1300))}catch(e){toast('Kodu seçip kopyala',1300)}};
const imB=$('imB');if(imB)imB.onclick=()=>{const T=$('imT');if(T.classList.contains('hide')||!T.value.startsWith('ARS1.')){T.classList.remove('hide');T.value='';T.focus();toast('Kodu kutuya yapıştır, sonra tekrar dokun',1600);return}if(!importSave(T.value))toast('Kod geçersiz',1300)};
const owB=$('owB');if(owB)owB.onclick=async()=>{const v=($('owI').value||'').trim().toUpperCase();try{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v));const h=[...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('');if(h===OWNER_H){G.owner=true;try{localStorage.setItem('arasta-owner',OWNER_H)}catch(e){}save();sfx.fan();toast('Yönetici modu açıldı',1500);refresh();renderMenu()}else{sfx.bad();toast('Kod yanlış',1200)}}catch(e){toast('Bu tarayıcıda doğrulanamadı',1500)}};
if($('owG'))$('owG').onclick=()=>{G.gold+=1000;sfx.coin();save();refresh();renderMenu()};if($('owR'))$('owR').onclick=()=>{G.rep+=50;levelUp&&levelUp();save();refresh();renderMenu()};if($('owE'))$('owE').onclick=()=>{G.elmas=(G.elmas||0)+50;sfx.coin();hud();save();refresh();renderMenu()};
if($('owU'))$('owU').onclick=()=>{G.gu=G.gu||{};Object.keys(GLK).forEach(k=>G.gu[k]=1);G.stB=G.stB||{};Object.keys(STC).forEach(k=>G.stB[k]=1);gSync();sfx.fan();toast('Hepsi açıldı',1300);save();refresh()};
if($('owO'))$('owO').onclick=()=>{G.owner=false;try{localStorage.removeItem('arasta-owner')}catch(e){}save();toast('Yönetici modu kapandı',1200);refresh();renderMenu()};
const rb=$('rstB');if(rb)rb.onclick=()=>{if(!rstArm){rstArm=true;renderMenu();return}G.cloud=null;try{localStorage.removeItem(SK)}catch(e){}save=()=>{};location.reload()}}
 {const rc=$('rstC');if(rc)rc.onclick=async()=>{rc.disabled=true;rc.textContent='Siliniyor…';let r;try{r=await rpc('arasta_save_del',{p_code:G.cloud})}catch(e){r='net'}if(r!=='ok'){toast('Buluttan silinemedi, bağlantını kontrol et',2200);rc.disabled=false;rc.textContent='Buluttan da sil';return}G.cloud=null;try{localStorage.removeItem(SK)}catch(e){}save=()=>{};location.reload()}}
 {const rx=$('rstX');if(rx)rx.onclick=()=>{rstArm=false;renderMenu()}}
const mOK=()=>G.phase!=='result'&&!(G.phase==='craft'&&modalMode);$('menuB').onclick=()=>{if(mOK()){menuTab='hub';renderMenu()}};$('setB').onclick=()=>{if(mOK()){menuTab='ayar';renderMenu()}};$('repP').onclick=ui.tier.onclick=()=>{if(mOK()){sfx.tap();openRepPass()}};
const VL=VSL.map((p,i)=>{const l=label('vitrin',V(p.x,p.y-0.03,p.z),'',true);l.el.classList.add('stl');l.off=true;l.el.onclick=()=>{const it=G.stock[i];if(it)openItem(it)};return l});
function vitLabels(){VL.forEach((l,i)=>{const it=G.stock[i];l.off=!it;if(it){l.el.classList.add('vtag');l.el.innerHTML=`<b>${CN}${it.price}</b><small>${'★'.repeat(it.stars)}<i>${'★'.repeat(5-it.stars)}</i></small>`}})}
function vitrinSync(){VIT.clear();G.stock.slice(0,9).forEach((it,i)=>{const p=pr(it),m=p.build(it.col?paintOf(it.col).hex:p.sheet,it.style,{cila:true});m.g.scale.setScalar(typeof VSC!=='undefined'?VSC:1.05);m.g.position.copy(VSL[i]);m.g.rotation.y=-Math.PI/2+0.35;m.g.userData.sid=it.id;
const h=new THREE.Mesh(B(0.5,0.5,0.6),HID);h.position.y=0.22;m.g.add(h);VIT.add(m.g)});vitLabels();if(typeof hud==='function')refresh()}
function openItem(it){if(G.phase==='craft'||G.phase==='result')return;const p=pr(it);
const draw=()=>{openSheet('item',`<div class="ihero r${Math.min(3,p.tier||1)}"><div class="dia"><img src="${ICON[it.pid]}" alt=""></div><div><h3>${p.ad}</h3><small>${desc(it)}</small><span class="dist">${'★'.repeat(it.stars)}<i>${'★'.repeat(5-it.stars)}</i></span></div></div><div class="grp">Vitrin fiyatı</div><div class="hgv"><button class="btn l" data-pd="-10">−10</button><button class="btn l" data-pd="-5">−5</button><b>${it.price}</b><button class="btn l" data-pd="5">+5</button><button class="btn l" data-pd="10">+10</button></div>
<p style="text-align:center">Önerilen: <b>${sugg(it)}</b> altın · Pahalıysa müşteri pazarlık eder, ucuzsa hemen alır.</p><div class="pk"><button class="btn l" id="tsB">Depoya kaldır</button></div>`+closeBtn);wire();$('tsB').onclick=()=>{if(toStore(it)){closeSheet();toast('Depo rafına kaldırıldı',1100)}};ui.sheet.querySelectorAll('[data-pd]').forEach(b=>b.onclick=()=>{it.price=clamp(it.price+ +b.dataset.pd,5,999);vitLabels();save();draw()})};draw()}
function openFree(){if(G.phase!=='idle'){toast('Önce sıradaki müşteriyle ilgilen',1500);return}if(G.stock.length>=vitCap()&&(G.store||[]).length>=stoCap()){toast('Vitrin ve depo rafı dolu<br>Satış yap ya da depoda genişlet',1900);return}
const h='<h3>Serbest üretim</h3>'+uxRow()+'<p>Ürünü yap, vitrine koy, fiyatını sen belirle.</p>'+PRODS.filter(unlocked).map(p=>{const miss=Object.entries(p.need).filter(([k,n])=>k==='boya'?!anyPaint():G.inv[k]<n).map(([k,n])=>k==='boya'?'boya':MATS[k].ad+(n>1?' ×'+n:''));
return `<div class="row"><img class="ic" src="${ICON[p.id]}" alt=""><div class="n">${p.ad}<small>${miss.length?'<span class="no">Eksik: '+miss.join(', ')+'</span>':'Malzemeler tamam · '+p.steps.length+' adım'}</small></div><button class="btn" data-fp="${p.id}" ${miss.length?'disabled':''}>Üret</button></div>`}).join('');
openSheet('free',h+closeBtn);wire();uxBind();ui.sheet.querySelectorAll('[data-fp]').forEach(b=>b.onclick=()=>{const p=PRODS.find(x=>x.id===b.dataset.fp);if(!hasNeed(p)||G.phase!=='idle')return;show(ui.modal,false);modalMode=null;G.order={p,color:null,style:null,budget:p.base,free:true};startCraft()})}
$('vitB').onclick=()=>go('vitrin');
let mTab='pazar';
function openMarket(){if(G.phase==='craft'||G.phase==='result')return;renderMarket()}
const BKH='<h3 class="bkh"><button class="bkb" id="mBack" aria-label="Geri">‹</button>';
const HUB=[['pazar','Pazar tezgâhı','Günlük mallar'],['ted','Tedarikçi','Toplu sipariş'],['tohum','Tohumcu','Tohumlar'],['takas','Takas','Mal karşılığı mal'],['bit','Bit pazarı','2. el · tamir'],['mezat','Mezat','Açık artırma'],['deco','Dekorcu','Dükkân görünümü']];
function renderHub(){openSheet('market',`<h3>Pazar</h3><p>Altın: <b>${G.gold}</b> · Gitmek istediğin yeri seç</p><div class="hubg">${HUB.filter(h=>!fOff(h[0],true)&&!(h[0]==='deco'&&fOff('dekor',true))).map(([t,a,d])=>`<button class="hubb" data-tab="${t}"><b>${a}${t==='mezat'&&(G.mz||[]).length?' •':''}</b><small>${d}</small></button>`).join('')}</div>`+closeBtn);wire();
 ui.sheet.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{sfx.tap();if(b.dataset.tab==='deco'){openDeco();return}mTab=b.dataset.tab;renderMarket()})}
function renderMarket(){try{mktNeed()}catch(e){}if(mTab==='hub'||fOff(mTab,true)){if(mTab!=='hub')fOff(mTab);mTab='hub';renderHub();return}const tabs='';let h;
if(mTab==='pazar'){h=`<h3>Pazar</h3><p>Altın: <b>${G.gold}</b> · Yeni mal: <b id="mkT"></b>${G.disc<1?' · %20 indirim':''}</p>${tabs}`+
`<div style="text-align:right;margin:4px 0"><button class="btn l" id="hag" ${G.haggled?'disabled':''}>Pazarlık yap</button></div>`+
G.market.map((m,i)=>{const f=Math.round(m.f*G.disc);return `<div class="row"><img class="ic" src="${ICON[m.k]}" alt=""><div class="n">${MATS[m.k].ad}<small>Tezgâhta: ${m.st} · Depoda: ${G.inv[m.k]}</small></div><button class="btn" data-b="${i}" ${G.gold<f||m.st<1?'disabled':''}>${f} altın</button></div>`}).join('')}
else if(mTab==='takas'){h=`<h3>Takas</h3>${tabs}`+renderTakas()}
else if(mTab==='bit'){h=`<h3>Bit pazarı</h3><p>Altın: <b>${G.gold}</b></p>${tabs}`+renderBit()}
else if(mTab==='mezat'){h=`<h3>Mezat</h3><p>Altın: <b>${G.gold}</b></p>${tabs}`+renderMezat()}
else if(mTab==='tohum'){h=`<h3>Tohumcu</h3><p>Tohumları bahçedeki tarlalara ek. Altın: <b>${G.gold}</b> · Yeni stok: <b>${stkLeft()}</b></p>${tabs}`+Object.keys(CROPS).filter(k=>!CROPS[k].t||G.tier>=CROPS[k].t).map(k=>{const c=CROPS[k];return `<div class="row"><img class="ic" src="${ICON[k]}" alt=""><div class="n">${MATS[k].ad}<small>${c.s} sn · ${c.n} ${MATS[c.out].ad.toLowerCase()} verir · Elinde: ${G.inv[k]} · Stok: ${stk().s[k]||0}</small></div><button class="btn" data-t="${k}" ${G.gold<c.f||!(stk().s[k]>0)?'disabled':''}>${(stk().s[k]||0)>0?c.f+' altın':'Tükendi'}</button></div>`}).join('')}
else{h=`<h3>Tedarikçi</h3><p>Toplu sipariş ucuzdur ama ${DELAY} saniyede at arabasıyla gelir. Altın: <b>${G.gold}</b> · Yeni stok: <b>${stkLeft()}</b></p>${tabs}`+
SUPPLY.filter(s=>!s.t||G.tier>=s.t).map((s,i)=>{const [k,n]=Object.entries(s.items)[0];return `<div class="row"><img class="ic" src="${ICON[k]}" alt=""><div class="n">${n} × ${MATS[k].ad}<small>Tanesi ${Math.round(s.f/n)} altın · Kalan: ${stk().p[SUPPLY.indexOf(s)]||0}</small></div><button class="btn" data-s="${SUPPLY.indexOf(s)}" ${G.gold<s.f||!(stk().p[SUPPLY.indexOf(s)]>0)?'disabled':''}>${(stk().p[SUPPLY.indexOf(s)]||0)>0?s.f+' altın':'Tükendi'}</button></div>`}).join('')+
(G.deliv.length?`<div class="grp">Yoldaki siparişler</div>`+G.deliv.map((d,i)=>{const [k,n]=Object.entries(d.items)[0];return `<div class="row"><img class="ic" src="${ICON[k]}" alt=""><div class="n">${n} × ${MATS[k].ad}<small>Geliyor: <b data-d="${i}"></b></small></div></div>`}).join(''):'')}
h=h.replace('<h3>',BKH);openSheet('market',h+closeBtn);wire();updTimers();$('mBack').onclick=()=>{sfx.tap();mTab='hub';renderMarket()};if(mTab==='takas'||mTab==='mezat')wireTM();if(mTab==='bit')wireBit();
ui.sheet.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{if(b.dataset.tab==='deco'){openDeco();return}mTab=b.dataset.tab;renderMarket()});
ui.sheet.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const m=G.market[+b.dataset.b],f=Math.round(m.f*G.disc);if(G.gold<f||m.st<1||depoFull(1))return;G.gold-=f;m.st--;G.inv[m.k]++;sfx.coin();hud();renderMarket()});
ui.sheet.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const si=+b.dataset.s,s=SUPPLY[si];if(G.gold<s.f||!(stk().p[si]>0))return;stk().p[si]--;G.gold-=s.f;G.deliv.push({items:s.items,end:NOW()+DELAY});hud();toast('Sipariş verildi',1000);renderMarket()});
ui.sheet.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t,f=CROPS[k].f;if(G.gold<f||!(stk().s[k]>0)||depoFull(1))return;stk().s[k]--;G.gold-=f;G.inv[k]++;sfx.coin();hud();renderMarket()});
const hb=$('hag');if(hb)hb.onclick=()=>{G.haggled=true;if(Math.random()<0.55){G.disc=0.8;toast('Tüccar: Peki, senin için %20 indirim!',1800)}else toast('Tüccar: Bu fiyatlar son fiyat!',1600);renderMarket()}}
let dTab='m';
function openDepo(){if(G.phase==='craft'||G.phase==='result')return;
 const ring=(k)=>{const n=k==='d'?invTotal():k==='s'?(G.store||[]).length:G.stock.length,cp=capOf(k),f=G.owner?0.2:Math.min(1,n/cp),L=capLv(k),c=CAPS[k].c[L],col=f>=0.95?'#d0503c':f>=0.75?'#e0a23a':'#3f9a7c';
  return `<div class="dcap"><div class="dring" style="--p:${Math.round(f*100)};--c:${col}"><b>${n}</b><small>/${G.owner?'∞':cp}</small></div><div class="dcn">${CAPS[k].ad}</div>${c!=null&&!G.owner?`<button class="dup ${G.gold>=c?'':'off'}" data-cu="${k}" ${G.gold<c?'disabled':''}>⬆ ${c}</button>`:'<span class="dmax">En büyük</span>'}</div>`};
 const itC=(it,i,act)=>{const p=pr(it);return `<div class="dit r${Math.min(3,p.tier||1)}"><div class="dia"><img src="${ICON[it.pid]}" alt=""></div><div class="din"><b>${p.ad}</b><small>${desc(it)}</small>${wornTag(it)}<span class="dist">${'★'.repeat(it.stars)}<i>${'★'.repeat(5-it.stars)}</i></span></div>${it.worn?`<button class="dbt" data-rp="${it.id}">🔧 Tamir</button>`:act==='ts'?`<div class="dpr">${CN} ${it.price}</div><button class="dbt l" data-ts="${i}">Depoya</button>`:`<button class="dbt" data-tv="${i}">Vitrine</button>`}</div>`};
 let h=`<div class="dhd"><h3>📦 Depo</h3><span>${CN} ${G.gold}</span></div><div class="dcaps">${['d','s','v'].map(ring).join('')}</div>
 <div class="ctabs">${[['m','🌿 Malzemeler'],['u','🏺 Ürünler · '+((G.store||[]).length+G.stock.length)]].map(t=>`<button class="${dTab===t[0]?'on':''}" data-dt="${t[0]}">${t[1]}</button>`).join('')}</div>`;
 if(dTab==='u'){h+=`<div class="dsec">🪟 Vitrinde <em>${G.stock.length}/${vitCap()}</em></div>`+(G.stock.length?G.stock.map((it,i)=>itC(it,i,'ts')).join(''):'<p class="dem">Vitrin boş. Serbest üretimle ürün yapıp vitrine koy.</p>');
  h+=`<div class="dsec">🗄️ Depo rafında <em>${(G.store||[]).length}/${stoCap()}</em></div>`+((G.store||[]).length?G.store.map((it,i)=>itC(it,i,'tv')).join(''):'<p class="dem">Rafta ürün yok.</p>')}
 else{h+='<p class="chint">Fazla malzemeye dokunup pazara satabilirsin (güncel fiyatın yarısına).</p>';['Ham madde','İşlenmiş','Yardımcı','Tohum'].forEach(gr=>{const ks=Object.keys(MATS).filter(k=>MATS[k].g===gr),tot=ks.reduce((a,k)=>a+(G.inv[k]||0),0);
  h+=`<div class="dsec">${gr} <em>${tot}</em></div><div class="dgrid">`+ks.sort((a,b)=>(G.inv[b]>0)-(G.inv[a]>0)).map(k=>`<div class="dcell ${G.inv[k]?'':'zero'}" ${G.inv[k]?`data-ms="${k}"`:''}><span class="dcq">${G.inv[k]||0}</span>${img(k)}<small>${MATS[k].ad}</small></div>`).join('')+'</div>'})}
 openSheet('depo',h+closeBtn);wire();ui.sheet.querySelectorAll('[data-dt]').forEach(b=>b.onclick=()=>{dTab=b.dataset.dt;sfx.tap();openDepo()});ui.sheet.querySelectorAll('[data-cu]').forEach(b=>b.onclick=()=>capUp(b.dataset.cu));ui.sheet.querySelectorAll('[data-ts]').forEach(b=>b.onclick=()=>{if(toStore(G.stock[+b.dataset.ts]))openDepo()});ui.sheet.querySelectorAll('[data-tv]').forEach(b=>b.onclick=()=>{if(toVit(G.store[+b.dataset.tv]))openDepo()});ui.sheet.querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>openRepair(b.dataset.rp,openDepo));ui.sheet.querySelectorAll('[data-ms]').forEach(b=>b.onclick=()=>{sfx.tap();matSell(b.dataset.ms)})}
/* malzeme satışı: pazarın güncel fiyatının yarısı */
const sellP=k=>Math.max(1,Math.floor(mktPrice(k)*0.5));
function matSell(k){const n=G.inv[k]||0,p=sellP(k);if(!n){openDepo();return}const Q=[1,5,10].filter(q=>q<n).concat([n]);
 openSheet('msell',`<h3>${MATS[k].ad} sat</h3><div class="row"><div class="ic" style="display:grid;place-items:center;overflow:hidden">${img(k).replace('<img','<img style="width:100%;height:100%;object-fit:contain"')}</div><div class="n">Elinde ${n} adet<small>Tanesi ${p} altın · pazar fiyatı ~${mktPrice(k)}</small></div></div><div class="pk" style="justify-content:center;flex-wrap:wrap;gap:8px;margin-top:8px">${Q.map(q=>`<button class="btn ${q===n?'g':'l'}" data-mq="${q}">${q===n&&n>1?'Hepsi · ':''}${q} → ${q*p} altın</button>`).join('')}</div><div style="text-align:center;margin-top:10px"><button class="btn l" id="msB">Geri</button></div>`);
 $('msB').onclick=()=>{sfx.tap();openDepo()};ui.sheet.querySelectorAll('[data-mq]').forEach(b=>b.onclick=()=>{const q=Math.min(+b.dataset.mq,G.inv[k]||0);if(q<=0)return;G.inv[k]-=q;const g=q*p;G.gold+=g;if(G.st){G.st.earned+=g;G.st.msold=(G.st.msold||0)+q}sfx.coin();toast(`${q} ${MATS[k].ad} satıldı · +${g} altın`,1500);save();hud();try{checkAch()}catch(e){}matSell(k)})}
const UPC={1:150,2:400,3:900,4:2500,5:6000};const SPC=[200,500,1500,4000];const SPDV=[1,0.8,0.6,0.4,0.3];const spdOf=s=>SPDV[Math.min(4,(G.stSp&&G.stSp[s.id])||0)]*(1-spdB());
const io=o=>Object.entries(o).map(([k,n])=>`<span class="io">${img(k)}×${n}</span>`).join(' ');
function openStation(s){if(G.phase==='craft'||G.phase==='result')return;const lk=G.tier<s.tier;let h=`<h3>${s.ad}</h3>`;
if(lk)h+=`<p>Kilitli · Kademe ${s.tier}'de açılır (itibar ${TIERS[s.tier]})</p>`;
else{const nx=UPC[s.lvl];const spL=(G.stSp&&G.stSp[s.id])||0,spN=SPC[spL];h+=`<div class="brk"><span>Çalışan üretim</span><b>${s.jobs.length} / ${s.lvl}</b></div><div class="upg"><button class="upc" id="upB" ${!nx||G.gold<nx?'disabled':''}><span>📦 Kapasite</span><b>${nx?s.lvl+' → '+(s.lvl+1):s.lvl+' · MAX'}</b>${nx?`<i>${nx} altın</i>`:''}</button><button class="upc spd" id="spB" ${!spN||G.gold<spN?'disabled':''}><span>⚡ Verim</span><b>${spN?'%'+spL*20+' → %'+(spL+1)*20:'%'+spL*20+' · MAX'}</b>${spN?`<i>${spN} altın</i>`:''}</button></div>`;
if(s.ready)h+=`<p>Hazır: ${io(s.ready)}</p><div style="text-align:center;margin:6px"><button class="btn g" id="col">Topla</button></div>`;
if(s.jobs.length)h+=s.jobs.map((j,i)=>`<div class="row"><div class="n">Çalışıyor: ${io(j.r.out)}<small><b data-j="${i}"></b></small></div><button class="btn l gemb" data-gf="${i}" ${(G.elmas||0)<1?'disabled':''}>Hemen bitir · 1 💎</button></div>`).join('');else if(!s.ready)h+='<p>Bir tarif seç</p>'}
h+=s.rec.map((r,i)=>{const rl=r.tier&&G.tier<r.tier;const nm=o=>Object.entries(o).map(([k,n])=>n+' '+MATS[k].ad.toLowerCase()).join(' + '),miss=Object.entries(r.in).filter(([k,n])=>G.inv[k]<n);
return `<div class="row">${io(r.in)}<span class="arrow">→</span>${io(r.out)}<div class="n">${MATS[Object.keys(r.out)[0]].ad}<small>${nm(r.in)} · ${fmtT(r.s*spdOf(s))}${rl?' · Kademe '+r.tier:''}</small><small class="${miss.length?'no':'ok'}">Elinde: ${Object.keys(r.in).map(k=>G.inv[k]+' '+MATS[k].ad.toLowerCase()).join(', ')}</small></div><button class="btn" data-r="${i}" ${lk||rl||!hasAll(r.in)||s.jobs.length>=s.lvl?'disabled':''}>Başlat</button></div>`}).join('');
openSheet('st:'+s.id,h+closeBtn);wire();updTimers();ui.sheet.querySelectorAll('[data-gf]').forEach(b=>b.onclick=()=>{const j=s.jobs[+b.dataset.gf];if(!j||(G.elmas||0)<1)return;G.elmas--;j.end=NOW();sfx.fan&&sfx.fan();toast('İş tamamlandı · −1 💎',1200);hud();save();setTimeout(()=>{if(modalMode==='st:'+s.id)openStation(s)},400)});
const sb=$('spB');if(sb)sb.onclick=()=>{G.stSp=G.stSp||{};const L=G.stSp[s.id]||0,c=SPC[L];if(!c||G.gold<c)return;G.gold-=c;G.stSp[s.id]=L+1;sfx.coin();sfx.fan();toast(`${s.ad}: %${(L+1)*20} daha hızlı`,1600);save();refresh();openStation(s)};const ub=$('upB');if(ub)ub.onclick=()=>{const c=UPC[s.lvl];if(!c||G.gold<c)return;G.gold-=c;s.lvl++;G.stLv[s.id]=s.lvl;sfx.coin();sfx.fan();toast(`${s.ad}: aynı anda ${s.lvl} üretim`,1600);save();refresh();openStation(s)};
const c=$('col');if(c)c.onclick=()=>{if(depoFull(Object.values(s.ready).reduce((a,b)=>a+b,0)))return;giveAll(s.ready);G.st.proc++;sfx.pick();toast('+ '+Object.entries(s.ready).map(([k,n])=>n+' '+MATS[k].ad).join(', '),1400);s.ready=null;refresh();openStation(s)};
ui.sheet.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=s.rec[+b.dataset.r];if(!hasAll(r.in)||s.jobs.length>=s.lvl)return;giveAll(r.in,-1);s.jobs.push({r,end:NOW()+r.s*spdOf(s)});G.stLast=G.stLast||{};G.stLast[s.id]=+b.dataset.r;sfx.start();if(s.liq){const pc=PAINTS.find(p=>'boya_'+p.id===Object.keys(r.out)[0]);s.liq.material.color.set(pc?pc.hex:'#e8dcb0')}refresh();openStation(s)})}
function updTimers(){const m=$('mkT');if(m)m.textContent=Math.max(0,Math.ceil(G.mktT-tt))+' sn';
ui.sheet.querySelectorAll('[data-d]').forEach(e=>{const d=G.deliv[+e.dataset.d];if(d)e.textContent=fmtT(d.end-NOW())});
if(modalMode&&modalMode.startsWith('st:')){const s=ST.find(x=>'st:'+x.id===modalMode);ui.sheet.querySelectorAll('[data-j]').forEach(e=>{const j=s.jobs[+e.dataset.j];if(j)e.textContent=fmtT(j.end-NOW())})}}
let secT=0;
const NIGHT=new THREE.Color('#34405e'),WDAY=new THREE.Color('#ffe6a8'),WNIGHT=new THREE.Color('#3e4c78');
function dayLight(){dayLight0();dayLightWx();if(lamp.visible)lamp.intensity=1.4*(typeof LAMPON!=='undefined'&&!LAMPON?0.72:1)}
function dayLight0(){const f=clamp((G.tm-480)/240,0,1),k=(view==='bench'||view==='vitrin')?'home':view;LIGHTS[k].forEach(([l,i])=>{if(l===sun||l===gSun||l===pSun)l.intensity=i*(1-0.7*f);else if(l===hemi)l.intensity=i*(1-0.35*f)});
S.background.set(BGS[k]);if(k==='bahce'||k==='pazar')S.background.lerp(NIGHT,0.8*f);winM.color.copy(WDAY).lerp(WNIGHT,f)}
let warned=false;
function dayTick(){if(!G.started||G.night)return;if(G.tm>=660&&!warned){warned=true;toast('Kapanışa bir saat kaldı',1600)}
if(G.tm>=720){G.tm=720;G.night=true;sfx.bell();toast('Akşam oldu, kapanış saati<br>Yeni müşteri gelmeyecek',2400);refresh();save()}}
function endDay(){const d=G.ds||{earned:0,deliv:0,sold:0,lost:0},E=Math.max(0,(G.st.earned||0)-(d.earned||0));
openSheet('day',`<h3>${G.day}. gün bitti</h3><p>${esc(G.shop.ad)} · günün özeti</p><div class="brk"><span>Kazanç</span><b>${E} altın</b></div><div class="brk"><span>Teslim edilen sipariş</span><b>${G.st.deliv-d.deliv}</b></div>
<div class="brk"><span>Vitrinden satış</span><b>${G.st.sold-d.sold}</b></div><div class="brk"><span>Kaçan müşteri</span><b>${G.st.lost-d.lost}</b></div><div style="text-align:center;margin-top:14px"><button class="btn g" id="newDay">Yeni güne başla</button></div>`);
$('newDay').onclick=()=>{show(ui.modal,false);modalMode=null;G.day++;G.tm=0;G.night=false;warned=false;G.ds={earned:G.st.earned,deliv:G.st.deliv,sold:G.st.sold,lost:G.st.lost};restock();spawnT=3;sfx.fan();rollWx(true);wxNext=tt+150;save();refresh();dayLight();toast(`${G.day}. gün · Günaydın usta!`,1800)}}
const XFROM=['Konak hanımı','Kervansaray','Lale Oteli','Han ağası','Köşk kâhyası','Kahvehane','Hamam ustası','Sahaf'];
function extGen(){const pool=PRODS.filter(unlocked);if(!pool.length)return null;if(Math.random()<0.25){const p=pick(pool),q=3+Math.floor(Math.random()*3),hrs=[24,36,48][Math.floor(Math.random()*3)];return {id:String(Date.now())+Math.floor(Math.random()*1e4),pid:p.id,col:null,q,from:'Esnaf Loncası',rw:Math.round(p.base*q*1.5/5)*5,rp:5+q,hrs}}const p=pick(pool),col=p.need.boya&&Math.random()<0.5?pick(PAINTS).id:null,hrs=[1,2,3,4,6,8,12][Math.floor(Math.random()*7)];return {id:String(Date.now())+Math.floor(Math.random()*1e4),pid:p.id,col,from:pick(XFROM),rw:Math.round(p.base*(1.4+hrs*0.03)/5)*5,rp:3+Math.floor(hrs/4),hrs}}
function extTick(){G.ext=G.ext||{offers:[],act:[],next:0};const X=G.ext;if(X.offers.length<3&&NOW()>=(X.next||0)){const o=extGen();if(o){X.offers.push(o);X.next=NOW()+(X.offers.length<3?60:900);if(G.started&&G.phase!=='craft')toast(`Özel sipariş geldi: ${o.from}`,1600);notify('Özel sipariş',`${o.from} bir sipariş gönderdi`)}}
 for(let i=X.act.length-1;i>=0;i--)if(NOW()>X.act[i].due){const a=X.act[i];X.act.splice(i,1);G.rep=Math.max(0,G.rep-2);toast(`Özel sipariş süresi doldu: ${a.from}<br>-2 itibar`,2200);if(modalMode==='menu'&&menuTab==='ext')renderMenu()}}
const extList=a=>[...G.stock,...(G.store||[])].filter(it=>it.pid===a.pid&&(!a.col||it.col===a.col)),extHas=a=>{const L=extList(a);return L.length>=(a.q||1)?L:null};
function renderExt(){const X=G.ext||{offers:[],act:[]},row=(a,act)=>{const p=PRODS.find(x=>x.id===a.pid);if(!p)return '';const cn=(a.q>1?a.q+' × ':'')+(a.col?paintOf(a.col).ad+' ':''),has=act&&extHas(a),cnt=act&&a.q>1?` (${extList(a).length}/${a.q})`:'';
 return `<div class="row"><img class="ic" src="${ICON[p.id]}" alt=""><div class="n">${cn}${p.ad}<small>${a.from} · ${a.rw} altın · +${a.rp} itibar · ${act?'kalan '+fmtT(a.due-NOW()):a.hrs+' saat süre'}</small></div>${act?`<button class="btn ${has?'g':'l'}" data-xd="${a.id}" ${has?'':'disabled'}>${has?'Teslim et':'Hazır değil'+cnt}</button>`:`<button class="btn g" data-xa="${a.id}">Kabul et</button>`}</div>`};
 return `<p style="font-size:12px;opacity:.8;margin:4px 0 8px">Acelesi olmayan dış siparişler. Ürünü istediğin zaman üret, vitrinde ya da depoda dursun, buradan teslim et.</p><div class="grp">Kabul ettiklerin</div>${X.act.length?X.act.map(a=>row(a,true)).join(''):'<p style="font-size:12px;opacity:.7">Henüz yok</p>'}<div class="grp">Gelen teklifler</div>${X.offers.length?X.offers.map(a=>row(a,false)).join(''):`<p style="font-size:12px;opacity:.7">Yeni teklif ${fmtT((X.next||0)-NOW())} içinde</p>`}`}

const KDEST=[{ad:'Halep',h:1,m:1.5},{ad:'Bağdat',h:3,m:1.9},{ad:'Venedik',h:6,m:2.4}],RNAMES=['Ayşe Hanım','Mehmet Efendi','Zeynep Hanım','Hasan Ağa','Fatma Teyze','Ali Usta','Elif Hanım','Mustafa Bey','Leyla Hanım','Osman Efendi'];
const RN_F=['Ayşe Hanım','Zeynep Hanım','Fatma Teyze','Elif Hanım','Leyla Hanım','Hatice Hanım','Emine Teyze'],RN_M=['Mehmet Efendi','Hasan Ağa','Ali Usta','Mustafa Bey','Osman Efendi','İbrahim Usta','Yusuf Ağa'],regSex=r=>r.sex||(RN_F.includes(r.ad)?'f':'m');
const curWeek=()=>Math.floor(((G.day||1)-1)/7);
function cupTick(){if(TEMEL)return;const w=curWeek();if(G.cup&&G.cup.week===w)return;if(G.cup&&G.cup.best>=3){const b=G.cup.best,pr=b>=5?[400,25,'Altın madalya',5]:b>=4?[200,12,'Gümüş madalya',3]:[80,5,'Bronz madalya',1];G.gold+=pr[0];G.rep+=pr[1];G.elmas=(G.elmas||0)+pr[3];toast(`Usta yarışması: ${pr[2]}!<br>+${pr[0]} altın · +${pr[1]} itibar · +${pr[3]} 💎`,3000);sfx.fan()}const pool=PRODS.filter(unlocked);G.cup={week:w,pid:pool.length?pick(pool).id:'cuzdan',best:0}}
function cupRec(pid,st){if(G.cup&&G.cup.pid===pid&&st>G.cup.best){G.cup.best=st;toast(`Yarışma için yeni en iyi: ${'★'.repeat(st)}`,1400)}}
function kervanTick(){if(TEMEL)return;const kv=G.kervan;if(kv&&kv.trip&&NOW()>=kv.trip.end){const t=kv.trip;kv.trip=null;G.gold+=t.gold;G.st.kv=(G.st.kv||0)+1;G.st.earned+=t.gold;toast(`Kervan ${t.dest}'ten döndü!<br>+${t.gold} altın`,2600);notify('Kervan döndü',`${t.dest}: +${t.gold} altın`);sfx.coin();sfx.fan();hud();save()}}
function renderTrade(){const kv=G.kervan||{},cup=G.cup,cp=cup&&PRODS.find(p=>p.id===cup.pid),sto=(G.store||[]),val=sto.reduce((a,it)=>a+(it.price||(PRODS.find(p=>p.id===it.pid)||{}).base||0),0);
 let h=`<div class="grp">Usta yarışması (bu hafta)</div>`+(cp?`<div class="row"><img class="ic" src="${ICON[cp.id]}" alt=""><div class="n">${cp.ad}<small>Hafta sonuna kadar en iyi ürününü yap · Şu an: ${cup.best?'★'.repeat(cup.best):'henüz yok'} · 5★ altın (400), 4★ gümüş (200), 3★ bronz (80)</small></div></div>`:'');
 h+=`<div class="grp">Kervansaray</div>`+(G.tier<2?'<p style="font-size:12px;opacity:.7">Kademe 2\'de açılır</p>':kv.trip?`<div class="row"><div class="n">Kervan ${kv.trip.dest} yolunda<small>${kv.trip.n} ürün · dönüşte ${kv.trip.gold} altın · kalan ${fmtT(kv.trip.end-NOW())}</small></div></div>`:`<p style="font-size:12px;opacity:.8;margin:2px 0 6px">Depo rafındaki ${sto.length} ürün (değeri ${val} altın) kervanla uzak şehre satılır.</p>`+KDEST.map((d,i)=>`<div class="row"><div class="n">${d.ad}<small>${d.h} saat · ${d.m}× fiyat → ${Math.round(val*d.m)} altın</small></div><button class="btn g" data-kv="${i}" ${sto.length?'':'disabled'}>Gönder</button></div>`).join(''));
 return h}
function renderInvest(){let h=kademeRows()+`<div class="grp">Yardımcılar</div>${otoRow('cirak','Çırak','Atölyede senin yerine üretim yapar',{oto:'30 dakikada bir tüm tezgâhları dolaşır: biteni toplar, tarifleri sırayla başlatır',kosul:'Müşteri gelince siparişin eksik malzemesini üretir',pasif:'Bekliyor, her şeyi sen yaparsın'})}${sigortaRow()}${otoRow('trak','Çiftçi','Bostanda çapa makinesiyle hasat ve ekimi üstlenir',{oto:'30 dakikada bir tüm tarlaları hasat eder, tohumları sırayla eker (tohum yoksa satın alır)',kosul:'Müşteri gelince siparişin eksik ürününü eker ve hasat eder',pasif:'Bekliyor, her şeyi sen yaparsın'})}${otoRow('coban','Çoban','Çiftlikte dolaşır, hayvan ürünlerini senin yerine toplar',{oto:'30 dakikada bir süt, yün, tüy, yumurta ve at kılını toplar',kosul:'Siparişte eksik olan hayvan ürününü toplar',pasif:'Bekliyor, her şeyi sen toplarsın'})}`;
 return h}
function renderRegs(){let h=''+((G.reg||[]).length?(G.reg||[]).map(r=>{const p=PRODS.find(x=>x.id===r.fav);return `<div class="row"><div class="n">${r.ad}<small>Sevdiği: ${p?p.ad:'-'} · ${r.vis} ziyaret · 4★ ve üstüne bahşiş verir</small></div></div>`}).join(''):'<p style="font-size:12px;opacity:.7">5★ teslim ettiğin müşteriler müdavimin olabilir</p>');
 return h}
function tradeWire(){ui.sheet.querySelectorAll('[data-kv]').forEach(b=>b.onclick=()=>{const d=KDEST[+b.dataset.kv],sto=G.store||[];if(!sto.length||(G.kervan&&G.kervan.trip))return;const val=sto.reduce((a,it)=>a+(it.price||(PRODS.find(p=>p.id===it.pid)||{}).base||0),0);G.kervan={trip:{dest:d.ad,end:NOW()+d.h*3600,gold:Math.round(val*d.m),n:sto.length}};G.store=[];storeSync();sfx.coin();toast(`Kervan ${d.ad} yoluna çıktı`,1600);save();renderMenu()});
 ui.sheet.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const k=b.dataset.buy,c=OTO_COST[k];if((G.elmas||0)<c||G.tier<2)return;G.elmas-=c;G[k]=true;G[k+'M']='oto';G[k+'Last']=NOW()-OTO_P;sfx.coin();sfx.fan();toast(k==='cirak'?'Çırak işe başladı!':k==='coban'?'Çoban çiftlikte işe başladı!':'Çiftçi işe başladı!',1600);hud();save();renderMenu()});
 {const sg=ui.sheet.querySelector('[data-sig]');if(sg)sg.onclick=()=>{if((G.elmas||0)<5)return;G.elmas-=5;G.sigorta=NOW()+3*86400;sfx.fan&&sfx.fan();toast('Bahçe 3 gün sigortalı',1600);hud();save();renderMenu()}}
 ui.sheet.querySelectorAll('[data-om]').forEach(b=>b.onclick=()=>{const [k,m]=b.dataset.om.split(':');G[k+'M']=m;if(m==='oto'&&G[k+'Last']==null)G[k+'Last']=NOW()-OTO_P;sfx.tap&&sfx.tap();save();renderMenu()})}

/* ---------- mevsim görünümü ---------- */
let SEASM=null;function seasonLook(){if(!SEASM){SEASM=new Set();S.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;const p=new THREE.Vector3();o.getWorldPosition(p);if(Math.abs(p.x-OB)>16&&Math.abs(p.x-OP)>12)return;const m=o.material;if(!m.color||m.vertexColors||m.transparent)return;const c=m.color;if(c.g>c.r*1.05&&c.g>c.b*1.1){m.userData.c0=c.clone();SEASM.add(m)}})}
 const se=season(),T=[['#86c95a',0.12],null,['#d0882a',0.55],['#eef2f4',0.6]][se];SEASM.forEach(m=>{m.color.copy(m.userData.c0);if(T)m.color.lerp(new THREE.Color(T[0]),T[1])})}
/* ---------- günlük görevler ---------- */
const DQT=[{k:'deliv',ad:n=>`${n} sipariş teslim et`,n:[2,3,4],rw:40},{k:'coll',ad:n=>`Bahçeden ${n} malzeme topla`,n:[8,12,16],rw:30},{k:'proc',ad:n=>`Atölyede ${n} üretim topla`,n:[2,3,5],rw:35},{k:'earned',ad:n=>`${n} altın kazan`,n:[150,250,400],rw:45},{k:'five',ad:n=>`${n} adet 5★ ürün yap`,n:[1,2],rw:60},{k:'harv',ad:n=>`${n} hasat yap`,n:[2,3],rw:30}];
function dqTick(){if(!G.started)return;const d=G.day||1;if(G.dq&&G.dq.day===d)return;const pool=DQT.slice().sort(()=>Math.random()-0.5).slice(0,3);G.dq={day:d,t:pool.map(q=>{const n=pick(q.n);return {k:q.k,n,rw:Math.round(q.rw*(1+G.tier*0.3)),b:G.st[q.k]||0,ok:false}})};if(d>1)toast('Yeni günlük görevler var',1500)}
const dqProg=t=>Math.min(t.n,(G.st[t.k]||0)-t.b);
function renderDQ(){if(!G.dq)return '';const D=DQT.reduce((a,q)=>(a[q.k]=q,a),{});return `<div class="grp">Günlük görevler (${G.day}. gün)${G.dq.gm?' · ✓ 💎 alındı':' · hepsini bitir: +2 💎'}</div>`+G.dq.t.map((t,i)=>{const p=dqProg(t),done=p>=t.n;return `<div class="row"><div class="n">${D[t.k].ad(t.n)}<small>${p}/${t.n} · ödül ${t.rw} altın</small><div class="bar"><i style="width:${p/t.n*100}%"></i></div></div>${t.ok?'<b class="bonc">✓</b>':`<button class="btn ${done?'g':'l'}" data-dq="${i}" ${done?'':'disabled'}>Al</button>`}</div>`}).join('')}
function renderStats(){const st=G.st,top=Object.entries(G.cat).sort((a,b)=>b[1].n-a[1].n)[0],tp=top&&PRODS.find(p=>p.id===top[0]);const r=(a,b)=>`<div class="brk"><span>${a}</span><b>${b}</b></div>`;
 return `<div class="grp">İstatistikler</div><div style="padding:0 4px">`+r('Toplam kazanç',(st.earned||0)+' altın')+r('Teslim edilen sipariş',st.deliv||0)+r('5★ ürün',st.five||0)+r('Vitrinden satılan',st.sold||0)+r('Kaçan müşteri',st.lost||0)+r('Toplanan malzeme',st.coll||0)+r('Atölye üretimi',st.proc||0)+r('Hasat',st.harv||0)+r('En çok yapılan',tp?`${tp.ad} (${top[1].n})`:'-')+r('Keşfedilen ürün',`${Object.keys(G.cat).length}/${PRODS.length}`)+r('Müdavim',(G.reg||[]).length)+`</div>`}
/* ---------- öğretici ---------- */
const TUT=[['Arasta\'ya hoş geldin!','Zanaat çarşısında kendi dükkânını işletiyorsun. Müşteriler gelir, ne istediklerini söyler; sen de ürünü tezgâhta kendi ellerinle yaparsın.'],['Sipariş ve üretim','Müşteri gelince <b>Siparişi al</b>. Tezgâhta her adımı parmağınla yap: kes, dik, ovala, döv... Ne kadar özenli olursan o kadar çok yıldız ve altın.'],['Malzeme','<b>Bahçe</b>de hayvanlardan ve tarladan hammadde topla, <b>Atölye</b>de işle (deri, iplik, boya...), eksikleri <b>Pazar</b>dan al. Hepsi <b>Depo</b>da birikir.'],['Büyü','İtibar kazandıkça kademe atlarsın; yeni ürünler, aletler ve bölgeler açılır. Menüdeki <b>Ticaret</b>te özel siparişler, kervan ve yarışma seni bekler.']];
function tutShow(i){i=i||0;const t=TUT[i];openSheet('tut',`<h3>${t[0]}</h3><p style="font-size:15px;line-height:1.5">${t[1]}</p><div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><span style="opacity:.6;font-size:13px">${i+1}/${TUT.length}</span><button class="btn g" id="tutN">${i<TUT.length-1?'İleri':'Başla!'}</button></div>`);$('tutN').onclick=()=>{if(i<TUT.length-1)tutShow(i+1);else{G.tut=1;save();closeSheet()}}}
/* ---------- kademe dekoru ---------- */
const DEC3=[];function decoTier(){if(!DEC3.length){[[2,'flowerpot',{x:-2.6,z:1.2,h:0.9}],[2,'flowerpot',{x:2.6,z:1.2,h:0.9,ry:2}],[3,'barrel',{x:-2.55,z:2.9,h:0.6}],[3,'chest',{x:2.5,z:2.9,w:0.6,ry:-Math.PI/2}]].forEach(q=>{const it={t:q[0],g:null};DEC3.push(it);place(q[1],Object.assign({},q[2],{cb:w=>{it.g=w;w.visible=G.tier>=it.t}}))})}DEC3.forEach(it=>{if(it.g)it.g.visible=G.tier>=it.t})}
/* ---------- ses seviyesi / titreşim ---------- */
let MG=null;function OUT(){if(!MG){MG=AC.createGain();MG.gain.value=G.vol!=null?G.vol:1;MG.connect(AC.destination)}return MG}
/* Ses kanalları: e=efekt, a=ortam, m=müzik. Her biri kendi seviyesiyle ana çıkışa bağlı; müzik ve ortam bağlama göre kısılır (ducking) */
const BUSG={};let AMBF=false;const VV=()=>Object.assign({m:0.7,a:0.8,e:1},G.vv||{});
function BUS(k){if(!AC)return null;if(!BUSG[k]){const g=AC.createGain();g.gain.value=k==='e'?VV().e:0.0001;g.connect(OUT());BUSG[k]=g}return BUSG[k]}
function busMix(){if(!AC)return;const v=VV(),t=AC.currentTime,cr=G.phase==='craft'||G.phase==='result',mOn=!!G.mus;
 const mDuck=cr?0.5:view==='pazar'?0.6:view==='bahce'?0.75:1, aDuck=mOn?0.65:1;
 BUS('m').gain.setTargetAtTime(Math.max(0.0001,v.m*mDuck),t,0.5);BUS('a').gain.setTargetAtTime(Math.max(0.0001,v.a*aDuck),t,0.5);BUS('e').gain.setTargetAtTime(Math.max(0.0001,v.e),t,0.1)}
setInterval(busMix,400);
/* ---------- otomasyon: traktör (bostan) ve çırak (atölye) · mod: oto / kosul / pasif ---------- */
const OTO_P=1800,OTO_COST={cirak:60,trak:120},OTO_AD={oto:'Oto',kosul:'Koşullu',pasif:'Pasif'};
function otoMode(k){return G[k]?(G[k+'M']||'oto'):'pasif'}
function otoLeft(k){return Math.max(0,OTO_P-(NOW()-(G[k+'Last']||0)))}
/* Bekleyen siparişlerin eksik malzemeleri; atölyede üretilebilenler tarifleriyle (make), kalanı ham olarak (raw) döner */
function otoNeeds(){const want={},make=[],raw={},used={};Q.forEach(c=>{const o=c.order;if(!o||o.buy||!o.p||!o.p.need)return;Object.entries(o.p.need).forEach(([k,n])=>{if(k==='boya'){if(!o.color)return;k='boya_'+o.color.id}want[k]=(want[k]||0)+n})});
 const go=(k,n,d)=>{const have=Math.max(0,(G.inv[k]||0)-(used[k]||0));used[k]=(used[k]||0)+Math.min(have,n);const lack=n-have;if(lack<=0)return;let rec=null;
  if(d<3)for(const s of ST){if(!stOwned(s)||G.tier<s.tier)continue;const ok=r=>r.out[k]&&(!r.tier||G.tier>=r.tier),r=s.rec.find(r=>ok(r)&&hasAll(r.in))||s.rec.find(ok);if(r){rec={s,r};break}}
  if(rec){const times=Math.ceil(lack/rec.r.out[k]);make.push({s:rec.s,r:rec.r,k,times});Object.entries(rec.r.in).forEach(([i,m])=>go(i,m*times,d+1))}else raw[k]=(raw[k]||0)+lack};
 Object.entries(want).forEach(([k,n])=>go(k,n,0));return {raw,make}}
/* Bir otomasyonun tur zamanlaması: kaçırılan turları anında işler, son turun eylemlerini döndürür */
function otoRounds(k,plan){if(G[k+'Last']==null)G[k+'Last']=NOW()-OTO_P;let n=Math.floor((NOW()-G[k+'Last'])/OTO_P);if(n<=0)return [];if(n>48){G[k+'Last']=NOW()-48*OTO_P;n=48}
 for(let i=1;i<n;i++)plan(G[k+'Last']+i*OTO_P).forEach(a=>a.fn());G[k+'Last']=NOW();return plan(NOW())}

/* ---- traktör ---- */
let TRB=null,trN=0;
function plotSow(o,k,t){if(!o.own||o.seed||!(G.inv[k]>0))return false;G.inv[k]--;o.seed=k;o.w=true;o.dur=CROPS[k].s;o.end=t+o.dur;plotSync(o);return true}
function plotHarv(o){const k=o.seed,c=CROPS[k],cn=c.n*(o.m||1);G.inv[c.out]+=cn;G.st.harv++;G.st.coll+=cn;o.last=k;o.seed=null;o.w=false;plotSync(o);return k}
/* Tedarikçi ve tohumcu stoğu: 12 saatte bir yenilenir */
const STK_P=12*3600,STK_SEED={tohum_pamuk:12,tohum_civit:10,tohum_kokboya:10,tohum_papatya:10,tohum_keten:8},STK_SUP=3;
function stk(){if(!G.stk||NOW()-(G.stk.t||0)>=STK_P){const t0=G.stk&&G.stk.t?G.stk.t+Math.floor((NOW()-G.stk.t)/STK_P)*STK_P:NOW();G.stk={t:t0,s:{...STK_SEED},p:SUPPLY.map(()=>STK_SUP)}}return G.stk}
function stkLeft(){return fmtT(Math.max(0,stk().t+STK_P-NOW()))}
/* Oto modda sıradaki tohum: eldeki tohumlar arasında döner; hiç yoksa Tohumcu fiyatından satın alır */
function trakSeed(dry){const L=Object.keys(CROPS).filter(k=>!CROPS[k].t||G.tier>=CROPS[k].t),n=L.length;for(let i=0;i<n;i++){const j=((G.trakI||0)+i)%n,k=L[j];if(G.inv[k]>0||(G.gold>=CROPS[k].f&&(stk().s[k]||0)>0)){if(dry)return k;if(!(G.inv[k]>0)){G.gold-=CROPS[k].f;stk().s[k]--;G.inv[k]=(G.inv[k]||0)+1;hud()}G.trakI=j+1;return k}}return null}
function trakPlan(t,kos){const A=[],rdy=o=>o.own&&o.seed&&o.w&&o.end<=t&&!hzOf('P'+PL.indexOf(o));
 if(!kos){PL.forEach(o=>{if(!o.own)return;if(o.seed&&!o.w)A.push({o,fn:()=>{if(o.seed&&!o.w){o.w=true;o.end=t+o.dur;plotSync(o)}}});else if(rdy(o))A.push({o,fn:()=>{if(rdy(o)){plotHarv(o);const k=trakSeed();if(k)plotSow(o,k,t)}}});else if(!o.seed&&trakSeed(1))A.push({o,fn:()=>{if(!o.seed){const k=trakSeed();if(k)plotSow(o,k,t)}}})});return A}
 const raw=otoNeeds().raw;Object.keys(raw).forEach(m=>{const sk=Object.keys(CROPS).find(k=>CROPS[k].out===m);if(!sk)return;let lack=raw[m];
  PL.forEach(o=>{if(!o.own||o.seed!==sk)return;lack-=CROPS[sk].n;if(!o.w)A.push({o,fn:()=>{if(o.seed&&!o.w){o.w=true;o.end=NOW()+o.dur;plotSync(o)}}});else if(rdy(o))A.push({o,fn:()=>{if(rdy(o))plotHarv(o)}})});
  let sd=G.inv[sk]||0;PL.forEach(o=>{if(lack>0&&sd>0&&o.own&&!o.seed&&!A.some(a=>a.o===o)){lack-=CROPS[sk].n;sd--;A.push({o,fn:()=>plotSow(o,sk,NOW())})}})});return A}
function trakFlush(){const B=TRB;if(!B)return;TRB=null;B.q.forEach(a=>a.fn());B.tg.position.copy(B.home);B.tg.rotation.y=Math.PI;save()}
function trakDrive(acts){const tg=TRACT.tg,B=TRB={q:acts.slice(),tg,home:tg.userData.home||(tg.userData.home=tg.position.clone())};
 const drive=(to,cb)=>{const fr=tg.position.clone(),d=fr.distanceTo(to),dur=Math.max(0.25,d/1.1),r0=tg.rotation.y;let da=Math.atan2(to.x-fr.x,to.z-fr.z)-r0;da=Math.atan2(Math.sin(da),Math.cos(da));
  tweenLin(dur,u=>{if(TRB!==B)return;const e=u*u*(3-2*u);tg.position.lerpVectors(fr,to,e);tg.position.y=Math.abs(Math.sin(tt*16))*0.012;tg.rotation.y=r0+da*Math.min(1,u*dur/0.35);if(Math.random()<0.18)puff(V(tg.position.x,0.08,tg.position.z),1,'#cbb894')},()=>{if(TRB===B)cb()})};
 const step=()=>{if(TRB!==B)return;const a=B.q[0];if(!a){drive(B.home,()=>{const r0=tg.rotation.y;let da=Math.PI-r0;da=Math.atan2(Math.sin(da),Math.cos(da));tweenLin(0.4,u=>{tg.rotation.y=r0+da*u},()=>{tg.position.y=0;if(TRB===B)TRB=null;save()})});return}
  const p=a.o.g.position;drive(V(p.x-1.05,0,p.z),()=>drive(V(p.x,0,p.z),()=>{B.q.shift();a.fn();burst(p,'#e8d8a0',5,'up');sfx.pick&&sfx.pick();drive(V(p.x+1.05,0,p.z),step)}))};step()}
function trakTick(){if(!G.trak)return;const m=otoMode('trak');if(TRACT){const t=`🧑‍🌾 Çiftçi<small>${TRB?'Çalışıyor…':m==='oto'?'Oto · '+fmtT(otoLeft('trak'))+' · dokun: şimdi':m==='kosul'?'Koşullu · dokun: şimdi':'Pasif · dokun: şimdi'}</small>`;if(t!==TRACT.last){TRACT.last=t;TRACT.el.classList.remove('lock');TRACT.el.innerHTML=t;TRACT.el.onclick=()=>otoNow('trak')}}
 if(TRB){if(view!=='bahce'||document.hidden||!G.started)trakFlush();return}let A=[];
 if(m==='oto')A=otoRounds('trak',t=>trakPlan(t));else if(m==='kosul'){if(++trN%4)return;A=trakPlan(NOW(),true)}if(!A.length)return;
 if(G.started&&view==='bahce'&&!document.hidden&&TRACT&&TRACT.tg)trakDrive(A);else{A.forEach(a=>a.fn());if(G.started)save()}}

/* ---- çırak ---- */
let CIR=null,CIB=null,ciN=0;const CIR_REST=()=>V(OI,0,1.1);
function stFinish(s,t){const dn=s.jobs.filter(j=>t>=j.end);if(!dn.length)return;s.jobs=s.jobs.filter(j=>t<j.end);s.ready=s.ready||{};dn.forEach(j=>Object.entries(j.r.out).forEach(([k,n])=>s.ready[k]=(s.ready[k]||0)+n))}
function stCollect(s){if(!s.ready)return;const tot=Object.values(s.ready).reduce((a,b)=>a+b,0);if(invTotal()+tot>capOf('d'))return;giveAll(s.ready);G.st.proc++;s.ready=null}
function stStart(s,r,t){if(s.ready||s.jobs.length>=(s.lvl||1)||!hasAll(r.in))return false;giveAll(r.in,-1);s.jobs.push({r,end:t+r.s*spdOf(s)});return true}
function otoPending(s,k){let n=s.ready?s.ready[k]||0:0;s.jobs.forEach(j=>n+=j.r.out[k]||0);return n}
function cirPlan(t,kos){const A=[],done=s=>!!s.ready||s.jobs.some(j=>t>=j.end);
 if(!kos){ST.forEach(s=>{if(!stOwned(s)||G.tier<s.tier)return;const pickR=dry=>{G.cirI=G.cirI||{};const n=s.rec.length;for(let i=0;i<n;i++){const j=((G.cirI[s.id]||0)+i)%n,r=s.rec[j];if((!r.tier||G.tier>=r.tier)&&hasAll(r.in)){if(!dry)G.cirI[s.id]=j+1;return r}}return null};
   if(done(s)||(pickR(1)&&s.jobs.length<(s.lvl||1)))A.push({s,fn:()=>{stFinish(s,t);stCollect(s);for(let i=0;i<(s.lvl||1);i++){const r=pickR();if(!r||!stStart(s,r,t))break}}})});return A}
 otoNeeds().make.forEach(({s,r,k,times})=>{if(A.some(a=>a.s===s))return;const lack=()=>otoPending(s,k)<times*r.out[k];if(done(s)||(lack()&&!s.ready&&s.jobs.length<(s.lvl||1)&&hasAll(r.in)))A.push({s,fn:()=>{stFinish(s,NOW());stCollect(s);while(lack()&&stStart(s,r,NOW())){}}})});return A}
function cirChar(){if(CIR||!(CHX.x_cirak||CHR.length))return CIR;CIR=makeCustomer(CHX.x_cirak);CIR.cirak=true;if(!CHX.x_cirak)CIR.g.scale.setScalar(0.86);CIR.g.position.copy(CIR_REST());CIR.g.rotation.y=0;return CIR}
function cirFlush(){const B=CIB;if(!B)return;CIB=null;B.q.forEach(a=>a.fn());if(CIR){CIR.tok++;CIR.walking=false;anim(CIR,'idle');CIR.g.position.copy(CIR_REST())}save()}
function cirDrive(acts){const c=CIR,B=CIB={q:acts.slice()},go=(to,cb)=>{c.walking=true;anim(c,'walk');walk(c,to,Math.max(0.3,c.g.position.distanceTo(to)/1.3),()=>{c.walking=false;anim(c,'idle');if(CIB===B)cb()})};
 const step=()=>{if(CIB!==B)return;const a=B.q[0];if(!a){go(CIR_REST(),()=>{CIB=null;save()});return}const p=a.s.g.position,sd=p.x<OI?1:-1;
  go(V(p.x+sd*0.95,0,p.z),()=>{c.g.rotation.y=sd>0?-Math.PI/2:Math.PI/2;const d=STSND[a.s.id];if(d&&ANS[d[0]])ANS[d[0]]();
   if(c.A.work)anim(c,'work',true);tweenLin(1.2,u=>{if(CIB!==B)return;if(!c.A.work)c.g.position.y=Math.abs(Math.sin(u*Math.PI*4))*0.035;if(Math.random()<0.12)puff(V(p.x,0.9,p.z),1,'#e8d8b8')},()=>{c.g.position.y=0;if(CIB!==B)return;B.q.shift();a.fn();sfx.pick&&sfx.pick();step()})})};step()}
function cirakTick(){if(!G.cirak)return;G.stLast=G.stLast||{};const m=otoMode('cirak');cirLabel();{const t=`🧑‍🔧 Çırak<small>${CIB?'Çalışıyor…':m==='oto'?'Oto · '+fmtT(otoLeft('cirak'))+' · dokun: şimdi':m==='kosul'?'Koşullu · dokun: şimdi':'Pasif · dokun: şimdi'}</small>`;if(t!==CIRL.last){CIRL.last=t;CIRL.el.innerHTML=t}}if(view==='islik'&&G.started)cirChar();
 if(CIB){if(view!=='islik'||document.hidden||!G.started)cirFlush();return}let A=[];
 if(m==='oto')A=otoRounds('cirak',t=>cirPlan(t));else if(m==='kosul'){if(++ciN%4)return;A=cirPlan(NOW(),true)}if(!A.length)return;
 if(G.started&&view==='islik'&&!document.hidden&&cirChar())cirDrive(A);else{A.forEach(a=>a.fn());if(G.started)save()}}
/* Ticaret menüsündeki satır */
function otoRow(k,ad,off,on){const own=G[k],c=OTO_COST[k],m=otoMode(k);if(!own)return `<div class="row"><div class="n">${ad}<small>${off} · Kademe 2 · Elmasın: ${G.elmas||0}</small></div><button class="btn g" data-buy="${k}" ${G.tier<2||(G.elmas||0)<c?'disabled':''}>${c} 💎</button></div>`;
 return `<div class="row"><div class="n">${ad}<small>${on[m]}${m==='oto'?' · sonraki tur '+fmtT(otoLeft(k)):''}</small></div><div class="omode">${['oto','kosul','pasif'].map(x=>`<button data-om="${k}:${x}" class="${x===m?'on':''}">${OTO_AD[x]}</button>`).join('')}</div></div>`}
/* Dokununca turu hemen başlat (bekleme süresi sıfırlanır) */
function otoNow(k){if(!G[k]){toast(k==='trak'?'Çiftçi Ticaret menüsünden alınır':'Çırak Ticaret menüsünden alınır',1500);return}
 if(k==='trak'?TRB:CIB){toast(k==='trak'?'Çiftçi zaten çalışıyor':'Çırak zaten çalışıyor',1000);return}
 const A=k==='trak'?trakPlan(NOW()):cirPlan(NOW());if(!A.length){toast(k==='trak'?'Şu an hasat ya da ekim yapılacak tarla yok':'Şu an başlatılacak ya da toplanacak iş yok',1600);return}
 G[k+'Last']=NOW();sfx.tap&&sfx.tap();if(k==='trak')trakDrive(A);else if(cirChar())cirDrive(A);else{A.forEach(a=>a.fn());save()}}
let CIRL=null;function cirLabel(){if(!G.cirak||CIRL)return;CIRL=label('islik',V(OI,0.02,2.45),'',true);CIRL.el.classList.add('sm');CIRL.el.onclick=()=>otoNow('cirak')}

/* Çiftçi: bostanda traktörün yanında çalışan karakter */
let FRM=null;function frmTick(dt){if(!G.trak||!TRACT||!TRACT.tg||!CHX.x_ciftci||view!=='bahce')return;const tg=TRACT.tg;if(!FRM){FRM=makeCustomer(CHX.x_ciftci);FRM.frm=true;FRM.g.scale.multiplyScalar(0.8);FRM.g.position.set(tg.position.x-Math.sin(tg.rotation.y)*0.62,0,tg.position.z-Math.cos(tg.rotation.y)*0.62);FRM.g.rotation.y=tg.rotation.y;anim(FRM,'idle')}
 const g=FRM.g,r=tg.rotation.y,to=V(tg.position.x-Math.sin(r)*0.62,0,tg.position.z-Math.cos(r)*0.62);
 const dx=to.x-g.position.x,dz=to.z-g.position.z,d=Math.hypot(dx,dz);if(d>0.04){const sp=Math.min(d,(d>1.2?2.4:1.3)*dt);g.position.x+=dx/d*sp;g.position.z+=dz/d*sp;let a=Math.atan2(dx,dz)-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));g.rotation.y+=a*Math.min(1,dt*8);if(FRM.cur!=='walk')anim(FRM,'walk')}
 else{let a=tg.rotation.y-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));g.rotation.y+=a*Math.min(1,dt*5);if(FRM.cur==='walk')anim(FRM,'idle')}}

/* ---------- bahçe tehlikeleri: hastalık, kuraklık, zararlı, doğal afet ---------- */
const HZ_ANI=['İnek','Koyun','Tavuk','Domuz','Keçi','Tavşan','İpek böceği','At'],HZ_BOS=['Ceviz ağacı','Böğürtlen','Kök boya','Lavanta','Arı kovanı'],
 HZ_ORM=['Taş ocağı','Kil çukuru','Söğüt','Kum','Geyik','Oduncu kulübesi','Kömür ocağı','Balık gölü','Hindistan cevizi'];
const HZT={
 hasta:{ic:'🤒',ad:'Hastalandı',fix:'Veteriner çağır',lim:3*3600,kayip:'öldü',f:p=>Math.max(25,Math.round(p*0.25))},
 kurak:{ic:'🥀',ad:'Kuraklık',fix:'Sula ve gübrele',lim:2*3600,kayip:'kurudu',f:()=>15},
 zarar:{ic:'🐛',ad:'Zararlı',fix:'İlaçla',lim:2*3600,kayip:'çürüdü',f:()=>20},
 mantar:{ic:'🍂',ad:'Mantar hastalığı',fix:'Budama ve ilaç',f:p=>Math.max(20,Math.round(p*0.25))},
 firtina:{ic:'🌪️',ad:'Fırtına hasarı',fix:'Onar',f:p=>Math.max(30,Math.round(p*0.4))},
 yangin:{ic:'🔥',ad:'Orman yangını',fix:'Söndür ve onar',f:p=>Math.max(40,Math.round(p*0.5))},
 sel:{ic:'🌊',ad:'Sel baskını',fix:'Suyu tahliye et',f:p=>Math.max(30,Math.round(p*0.4))},
 heyelan:{ic:'🪨',ad:'Heyelan',fix:'Toprağı temizle',f:p=>Math.max(30,Math.round(p*0.4))}};
const HZ_ROLL=20*60,HZ_P=0.25,HZ_MAX=2;
function hzOf(k){return G.haz&&G.haz[k]}
function hzCost(k){const h=hzOf(k);if(!h)return 0;const L=GLK[k];return HZT[h.t].f(L?L[1]:60)}
function hzLabel(k){const h=hzOf(k);if(!h)return null;const T=HZT[h.t],r=T.lim?h.t0+T.lim-NOW():0;return `${T.ic} ${k[0]==='P'&&k.length<3?'Tarla':k}<small>${T.ad}${T.lim?' · '+fmtT(Math.max(0,r)):''}</small>`}
function hzWarn(){const n=Object.keys(G.haz||{}).length,b=document.querySelector('#nav button[data-v="bahce"]');if(b)b.classList.toggle('warn',n>0)}
/* Rastgele olay: sahip olunan yerlerden birini seç */
function hzPick(){const ins=G.sigorta&&G.sigorta>NOW();if(ins)return null;const P=[];const own=k=>gOpen(k)&&G.gu&&G.gu[k]&&!hzOf(k);
 HZ_ANI.forEach(k=>{if(own(k))P.push([k,'hasta',3])});HZ_BOS.forEach(k=>{if(own(k))P.push([k,'mantar',1])});
 const wt=(typeof wx!=='undefined'?wx:'acik'),dis=wt==='yagmur'?['sel','heyelan','firtina']:wt==='ruzgar'?['firtina','firtina','yangin']:wt==='kar'?['firtina']:['yangin','firtina','sel','heyelan'];
 HZ_ORM.forEach(k=>{if(own(k))P.push([k,pick(dis),1.2])});
 PL.forEach((o,i)=>{const k='P'+i;if(o.own&&o.seed&&o.w&&o.end>NOW()&&!hzOf(k))P.push([k,Math.random()<0.5?'kurak':'zarar',1.5])});
 if(!P.length)return null;let tot=P.reduce((a,p)=>a+p[2],0),r=Math.random()*tot;for(const p of P){r-=p[2];if(r<=0)return p}return P[P.length-1]}
function hzStart(k,t,at){G.haz=G.haz||{};G.haz[k]={t,t0:at||NOW()};const T=HZT[t];if(G.started)toast(`⚠️ ${T.ic} ${k[0]==='P'&&k.length<3?'Bostanda bir tarla':k}: ${T.ad.toLowerCase()}!<br><small>Bahçeye git, ${T.fix.toLowerCase()}${T.lim?' · '+fmtT(T.lim)+' içinde':''}</small>`,3400);sfx.bad&&sfx.bad();hzWarn();save()}
function hzEnd(k,lost){const h=hzOf(k);if(!h)return;delete G.haz[k];if(/^P\d+$/.test(k)){const o=PL[+k.slice(1)];if(o){if(lost){o.seed=null;o.w=false}else if(o.w)o.end+=NOW()-h.t0;plotSync(o)}}
 else if(lost){delete G.gu[k];gSync()}hzWarn();save()}
function hzTick(){if(TEMEL)return;if(!G.started||G.first||(G.st.deliv||0)<5||G.phase==='craft')return;G.haz=G.haz||{};
 Object.entries(G.haz).forEach(([k,h])=>{const T=HZT[h.t];if(T.lim&&NOW()>h.t0+T.lim){const nm=k[0]==='P'&&k.length<3?'Tarladaki ürün':k;hzEnd(k,true);G.st.hzLost=(G.st.hzLost||0)+1;toast(`${T.ic} ${nm} ${T.kayip}.${k[0]!=='P'?'<br><small>Yeniden açmak için bahçede satın al</small>':''}`,3200);sfx.bad&&sfx.bad()}});
 if(G.hzLast==null)G.hzLast=NOW();let n=Math.min(6,Math.floor((NOW()-G.hzLast)/HZ_ROLL));if(n<=0)return;
 for(let i=0;i<n;i++){const at=G.hzLast+(i+1)*HZ_ROLL;if(Object.keys(G.haz).length>=HZ_MAX||Math.random()>=HZ_P)continue;const p=hzPick();if(p)hzStart(p[0],p[1],at)}G.hzLast+=n*HZ_ROLL}
/* Tedavi penceresi */
function hzSheet(k){const h=hzOf(k);if(!h)return false;const T=HZT[h.t],c=hzCost(k),r=T.lim?h.t0+T.lim-NOW():0,nm=k[0]==='P'&&k.length<3?'Tarla':k;
 openSheet('hz',`<h3>${T.ic} ${nm}: ${T.ad}</h3><p>${T.lim?`Müdahale etmezsen <b>${fmtT(Math.max(0,r))}</b> sonra ${T.kayip==='öldü'?'hayvan ölür ve yeniden satın alman gerekir':'ürün kaybolur'}.`:'Onarılana kadar buradan malzeme toplanamaz.'}${k[0]==='P'?' Bu sırada büyüme durur.':''}</p>
 <div class="row"><div class="n">${T.fix}<small>Altınla hemen çöz</small></div><button class="btn g" id="hzG" ${G.gold<c?'disabled':''}>${c} altın</button></div>
 <div class="row"><div class="n">Usta dokunuşu<small>Altının yetmezse elmasla çöz</small></div><button class="btn" id="hzE" ${(G.elmas||0)<1?'disabled':''}>1 💎</button></div>`+closeBtn);wire();
 const ok=()=>{hzEnd(k,false);sfx.coin&&sfx.coin();sfx.fan&&sfx.fan();toast(`${T.ic} ${nm} kurtarıldı!`,1600);hud();closeSheet();refresh()};
 $('hzG').onclick=()=>{if(G.gold<c)return;G.gold-=c;ok()};$('hzE').onclick=()=>{if((G.elmas||0)<1)return;G.elmas--;ok()};return true}
/* Sigorta: 5 elmasa 3 gün tehlike yok */
function sigortaRow(){const on=G.sigorta&&G.sigorta>NOW();return `<div class="row"><div class="n">Bahçe sigortası<small>${on?'Koruma açık · '+fmtT(G.sigorta-NOW())+' kaldı':'3 gün boyunca hastalık, kuraklık ve afet olmaz'}</small></div>${on?'<b class="bonc">✓</b>':`<button class="btn g" data-sig ${(G.elmas||0)<5?'disabled':''}>5 💎</button>`}</div>`}

/* ---------- koleksiyon kartları: ürün, ekipman, malzeme ---------- */
let cTab='p';
const RAR=[null,{ad:'Yaygın',c:'r1',gem:'#c98b4f'},{ad:'Nadir',c:'r2',gem:'#5fb3d0'},{ad:'Efsane',c:'r3',gem:'#c46be0'}];
const stepName=s=>s.ad||((STEPTXT[s.k]||STEPTXT[s.t]||[s.t])[0]);
const cBar=(l,v,mx,ic)=>`<div class="kbar"><span>${ic} ${l}</span><i><b style="width:${Math.round(Math.min(1,v/mx)*100)}%"></b></i><em>${v}</em></div>`;
function matSeen(k){return (G.inv[k]||0)>0||PRODS.some(p=>G.cat[p.id]&&p.need&&p.need[k])}
function matRar(k){const m=MARKET.find(x=>x.k===k);if(m&&m.t)return Math.min(3,m.t);return MATS[k].g==='İşlenmiş'?2:1}
function cardData(t,id){
 if(t==='p'){const p=PRODS.find(x=>x.id===id),i=PRODS.indexOf(p),c=G.cat[id],u=unlocked(p),st=(p.steps||[]).filter(s=>s.t!=='design');
  return {t,id,gem:!!p.gem,no:i+1,tot:PRODS.length,ad:p.ad,img:ICON[id],r:Math.min(3,p.tier||1),own:u,foil:!!(c&&c.best>=5),done:!!c,
   stars:c?c.best:0,chips:[[CN,p.base],['⚒️',st.length]],sub:u?(c?c.n+' kez üretildi':'Henüz üretilmedi'):reqTxt(p),
   back:cBar('Değer',p.base,200,CN)+cBar('Zorluk',st.length,10,'⚒️')+cBar('Ustalık',c?c.n:0,20,'🏅')+
    `<div class="kgrp">Malzemeler</div><div class="kmat">${Object.entries(p.need||{}).map(([k,n])=>`<span>${ICON[k]?`<img src="${ICON[k]}" alt="">`:'🎨'}${MATS[k]?MATS[k].ad:k}${n>1?' ×'+n:''}</span>`).join('')}</div>`+
    `<div class="kgrp">Üretim aşamaları</div><div class="kstp">${st.map((s,j)=>`<span>${j+1}. ${stepName(s)}</span>`).join('')}</div>`}}
 if(t==='e'){const e=EQ.find(x=>x.id===id),i=EQ.indexOf(e),s=eqS(id),mx=EQDUR[s.lv]||20;
  return {t,id,no:i+1,tot:EQ.length,ad:e.ad,img:EQICON[id],emo:e.e,r:s.own?s.lv:(e.buy?3:1),own:!!s.own,foil:s.own&&s.lv>=3,done:!!s.own,stars:0,
   chips:[['⭐',EQLV[s.lv]||'Basit'],['🔧',s.own?s.dur+'/'+mx:'—']],sub:s.own?e.d:('Satın al: '+(e.buy?e.buy[0]+' altın':'')),
   back:cBar('Seviye',s.lv,3,'⭐')+cBar('Dayanıklılık',s.own?s.dur:0,mx,'🔧')+cBar('İş kalitesi',Math.round((eqMul(id)-1)*100),50,'✨')+`<div class="kgrp">Ne işe yarar</div><p class="kd">${e.d}</p>`+
    `<div class="kgrp">Kullanıldığı ürünler</div><div class="kstp">${PRODS.filter(p=>(p.tools||[]).includes(id)||(p.steps||[]).some(q=>q.tool===id)).slice(0,12).map(p=>`<span>${p.ad}</span>`).join('')||'<span>Tüm temel işler</span>'}</div>`}}
 const m=MATS[id],ks=Object.keys(MATS),i=ks.indexOf(id),seen=matSeen(id),used=PRODS.filter(p=>p.need&&p.need[id]);
 return {t:'m',id,no:i+1,tot:ks.length,ad:m.ad,img:ICON[id],r:matRar(id),own:seen,foil:(G.inv[id]||0)>=20,done:seen,stars:0,
  chips:[['📦',G.inv[id]||0],['🧩',used.length]],sub:m.g,
  back:cBar('Stok',G.inv[id]||0,20,'📦')+cBar('Kullanım',used.length,10,'🧩')+`<div class="kgrp">Tür</div><p class="kd">${m.g}</p><div class="kgrp">Kullanıldığı ürünler</div><div class="kstp">${used.map(p=>`<span>${p.ad}</span>`).join('')||'<span>—</span>'}</div>`}}
function cardFront(d,big){const R=RAR[d.r]||RAR[1],lk=!d.own;
 const art=d.img?`<img src="${d.img}" alt="">`:`<div class="kemo">${d.emo||'❔'}</div>`;
 return `<div class="kc ${R.c}${d.foil?' foil':''}${lk?' lk':''}${big?' big':''}" data-ck="${d.t}:${d.id}"><div class="kci">
  <div class="ktop"><span>#${String(d.no).padStart(2,'0')}${d.gem?' 💎':''}</span><i style="background:${R.gem}" title="${R.ad}"></i></div>
  <div class="kart">${art}${lk?'<b class="klock">🔒</b>':''}</div>
  <div class="knm">${lk&&d.t!=='e'?'???':d.ad}</div>
  ${d.stars?`<div class="kst">${'★'.repeat(d.stars)}<span>${'★'.repeat(5-d.stars)}</span></div>`:''}
  <div class="kch">${d.chips.map(c=>`<span>${c[0]} ${lk&&d.t!=='e'?'?':c[1]}</span>`).join('')}</div>
  ${big?`<div class="ksub">${R.ad} · ${d.sub}</div>`:''}</div></div>`}
function renderColl(){const L=cTab==='p'?PRODS.map(p=>cardData('p',p.id)):cTab==='e'?EQ.map(e=>cardData('e',e.id)):Object.keys(MATS).map(k=>cardData('m',k));
 const own=L.filter(d=>d.done).length,fo=L.filter(d=>d.foil).length;
 return `<div class="ctabs">${[['p','🏺 Ürünler'],['e','🛠️ Ekipman'],['m','🌿 Malzeme']].map(t=>`<button class="${cTab===t[0]?'on':''}" data-ct="${t[0]}">${t[1]}</button>`).join('')}</div>
 <div class="cprog"><div><span><b>${own}</b>/${L.length} toplandı</span><span class="cfo">✦ ${fo} parlak</span></div><i><b style="width:${Math.round(own/L.length*100)}%"></b></i></div>
 <p class="chint">${cTab==='p'?'5 yıldız alınca kart parlak olur.':cTab==='e'?'Aleti geliştirdikçe kartın çerçevesi yükselir.':'20 tane biriktirince malzeme kartı parlar.'} Kartın detayını görmek için dokun.</p>
 <div class="cgrid">${L.map(d=>cardFront(d)).join('')}</div>`}
function wireColl(){ui.sheet.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{cTab=b.dataset.ct;sfx.tap();renderMenu()});
 ui.sheet.querySelectorAll('.cgrid [data-ck]').forEach(b=>b.onclick=()=>{const [t,id]=b.dataset.ck.split(':');openCard(t,id)})}
function openCard(t,id){const d=cardData(t,id);sfx.swoosh();
 openSheet('card',`<div class="kflip"><div class="kfi">${cardFront(d,true)}<div class="kc kback ${(RAR[d.r]||RAR[1]).c}"><div class="kci"><div class="kbh">${d.own||d.t==='e'?d.ad:'???'}</div>${d.own||d.t==='e'?d.back:`<p class="kd">Bu kart henüz kilitli.<br><br>${d.sub}</p>`}</div></div></div></div>
 <p class="chint" style="text-align:center">Kartı çevirmek için dokun</p>${t==='p'&&PRODS.find(x=>x.id===id).gem&&!(G.gemR&&G.gemR[id])?`<div style="text-align:center;margin-top:8px"><button class="btn g" id="gemU" ${(G.elmas||0)<PRODS.find(x=>x.id===id).gem?'disabled':''}>💎 ${PRODS.find(x=>x.id===id).gem} ile nadir tarifi aç</button></div>`:''}<div style="margin-top:8px;text-align:center"><button class="btn l" id="cBack">← Koleksiyon</button> <button class="btn g" data-close>Kapat</button></div>`);
 wire();const f=ui.sheet.querySelector('.kfi');f.onclick=()=>{f.classList.toggle('fl');sfx.swoosh()};
 const card=ui.sheet.querySelector('.kc.big');ui.sheet.querySelector('.kflip').onpointermove=e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-0.5,y=(e.clientY-r.top)/r.height-0.5;ui.sheet.querySelector('.kflip').style.setProperty('--rx',(-y*10)+'deg');ui.sheet.querySelector('.kflip').style.setProperty('--ry',(x*12)+'deg');card.style.setProperty('--fx',(x+0.5)*100+'%')};
 $('cBack').onclick=()=>{menuTab='defter';renderMenu()};const gu=$('gemU');if(gu)gu.onclick=e=>{e.stopPropagation();const p=PRODS.find(x=>x.id===id);if((G.elmas||0)<p.gem)return;G.elmas-=p.gem;(G.gemR=G.gemR||{})[id]=1;sfx.fan&&sfx.fan();toast(`💎 ${p.ad} tarifi açıldı!`,1800);hud();save();openCard(t,id)}}

/* ---------- pazar: takas (barter) ve mezat (açık artırma) ---------- */
const TKN=['Seyyah Kemal','Bakırcı Nuri','Dokumacı Hatice','Kervancı Rıza','Aktar Saliha','Çiftçi Dursun','Ormancı Yusuf','Nalbant Ziya'];
const MZN=['Koleksiyoncu Selim','Hanım Ağa Nezihe','Tüccar Ömer','Antikacı Leman','Kaptan Faruk','Esnaf Fikret','Ressam Nur','Mimar Taner','Doktor Ayla','Hoca Rüstem'];
const matVal=k=>Math.max(3,mktPrice(k));
const usedMats=()=>[...new Set(PRODS.filter(unlocked).flatMap(p=>Object.keys(p.need||{})))].filter(k=>MATS[k]);
function tkGen(){const used=usedMats(),have=Object.keys(G.inv).filter(k=>MATS[k]&&G.inv[k]>=2),L=[];
 for(let i=0;i<4;i++){const id=Date.now()+i;
  const prods=[...G.stock,...(G.store||[])].filter(x=>!x.worn);
  if(i===3&&prods.length){const it=pick(prods),p=pr(it),V=Math.round(p.base*(0.6+it.stars*0.14)*1.2),uv=used.filter(k=>matVal(k)>=8),gk=pick(uv.length?uv:used),n=Math.min(16,Math.max(2,Math.round(V/matVal(gk)))),gk2=pick((uv.length>1?uv:used).filter(x=>x!==gk))||gk;
   L.push({id,ad:pick(TKN),gp:it.pid,gs:it.stars,get:{[gk]:Math.ceil(n*0.6),[gk2]:Math.max(1,Math.floor(n*0.5))}});continue}
  const gv=pick(have.length&&Math.random()<0.75?have:used);let gt=pick(used.filter(x=>x!==gv));if(!gt)continue;
  let tn=1+Math.floor(Math.random()*3);const bon=1.15+Math.random()*0.25;let gn=Math.ceil(tn*matVal(gt)/(matVal(gv)*bon));while(gn>12&&tn>1){tn--;gn=Math.ceil(tn*matVal(gt)/(matVal(gv)*bon))}if(gn>12)continue;gn=Math.max(1,gn);tn=Math.min(16,Math.max(tn,Math.round(gn*matVal(gv)*bon/matVal(gt))));
  L.push({id,ad:pick(TKN),give:{[gv]:gn},get:{[gt]:tn}})}
 return L}
function tkS(){const now=NOW();if(!G.tks||now>G.tks.t){G.tks={t:now+6*3600,o:tkGen()}}return G.tks}
const bundle=o=>Object.entries(o).map(([k,n])=>`<span class="tkm">${img(k)}<b>×${n}</b><small>${MATS[k].ad}</small></span>`).join('');
function renderTakas(){const S=tkS();
 return `<p class="chint">Gezgin tüccarlar mal karşılığı mal ister. Takaslar her 6 saatte yenilenir · Yeni takas: <b>${fmtT(S.t-NOW())}</b></p>`+(S.o.length?S.o.map(o=>{
  let ok,give;if(o.gp){const it=[...G.stock,...(G.store||[])].find(x=>x.pid===o.gp&&x.stars>=o.gs&&!x.worn);ok=!!it;const p=PRODS.find(x=>x.id===o.gp);give=`<span class="tkm">${ICON[o.gp]?`<img src="${ICON[o.gp]}" alt="">`:''}<b>${'★'.repeat(o.gs)}</b><small>${p?p.ad:''}</small></span>`}
  else{ok=Object.entries(o.give).every(([k,n])=>(G.inv[k]||0)>=n);give=bundle(o.give)}
  return `<div class="tkc"><div class="tkh">🧳 ${o.ad}</div><div class="tkb"><div class="tks">${give}</div><div class="tka">⇄</div><div class="tks get">${bundle(o.get)}</div></div><button class="dbt ${ok?'':'l'}" data-tk="${o.id}" ${ok?'':'disabled'}>${ok?'Takas et':'Elinde yok'}</button></div>`}).join(''):'<p class="dem">Bugünlük takas bitti.</p>')}
function doTakas(id){const S=tkS(),i=S.o.findIndex(o=>String(o.id)===String(id));if(i<0)return;const o=S.o[i],gn=Object.values(o.get).reduce((a,b)=>a+b,0);
 if(o.gp){const it=[...G.stock,...(G.store||[])].find(x=>x.pid===o.gp&&x.stars>=o.gs&&!x.worn);if(!it)return;if(depoFull(gn))return;G.stock=G.stock.filter(x=>x!==it);G.store=(G.store||[]).filter(x=>x!==it);vitrinSync();storeSync()}
 else{if(!Object.entries(o.give).every(([k,n])=>(G.inv[k]||0)>=n))return;const gv=Object.values(o.give).reduce((a,b)=>a+b,0);if(gn>gv&&depoFull(gn-gv))return;Object.entries(o.give).forEach(([k,n])=>G.inv[k]-=n)}
 Object.entries(o.get).forEach(([k,n])=>G.inv[k]=(G.inv[k]||0)+n);S.o.splice(i,1);G.st.tks=(G.st.tks||0)+1;sfx.cash();toast(`${o.ad} ile takas yapıldı`,1400);save();refresh();renderMarket()}

/* Mezat: ürünü açık artırmaya çıkar; teklifler süre boyunca yükselir, sonunda en yüksek teklif kazanır */
const MZD=240;
function mzPlan(it){const p=pr(it),V=p.base*(0.55+it.stars*0.15)*(SEAS[season()].p.includes(p.id)?1.2:1),fin=Math.round(V*(0.95+Math.random()*0.55)),n=4+Math.floor(Math.random()*5),b=[];let v=Math.round(V*0.45);
 for(let i=0;i<n;i++){const t=Math.round(MZD*(0.08+0.9*Math.pow((i+1)/n,1.4))*(0.92+Math.random()*0.08));v=i===n-1?fin:Math.max(v+3,Math.round(v+(fin-v)*(0.25+Math.random()*0.35)));b.push({t,v,ad:pick(MZN)})}
 return b.sort((a,c)=>a.t-c.t)}
const mzMax=()=>G.tier>=3?2:1;
function mzList(){if(!G.mz)G.mz=[];return G.mz}
function mzStart(src,i){const arr=src==='v'?G.stock:G.store,it=arr&&arr[i];if(!it)return;if(mzList().length>=mzMax()){toast(`Aynı anda en fazla ${mzMax()} mezat`,1400);return}
 arr.splice(i,1);vitrinSync();storeSync();mzList().push({it,s:NOW(),e:NOW()+MZD,b:mzPlan(it)});sfx.bell();toast(`${pr(it).ad} mezata çıktı!`,1400);save();refresh();renderMarket()}
const mzCur=m=>{const el=NOW()-m.s;return m.b.filter(x=>x.t<=el)};
function mzEnd(m,early){const c=mzCur(m),top=c[c.length-1];G.mz=mzList().filter(x=>x!==m);
 if(!top){(G.store=G.store||[]).push(m.it);storeSync();toast(`${pr(m.it).ad} için teklif gelmedi, depoya döndü`,2000)}
 else{const fee=Math.round(top.v*0.05),net=top.v-fee;G.gold+=net;G.st.earned+=net;G.st.sold++;G.st.mzs=(G.st.mzs||0)+1;sfx.cash();toast(`🔨 Satıldı! ${top.ad}<br>+${net} altın <small>(komisyon ${fee})</small>`,2600);notify('Mezat',`${pr(m.it).ad} ${top.v} altına satıldı`)}
 save();refresh();if(modalMode==='market'&&mTab==='mezat')renderMarket()}
let mzLT=0;function mzTick(){const L=mzList();L.slice().forEach(m=>{if(NOW()>=m.e)mzEnd(m)});
 if(modalMode==='market'&&mTab==='mezat'&&Date.now()-mzLT>900){mzLT=Date.now();L.forEach((m,i)=>{const el=$('mz'+i);if(el)el.innerHTML=mzLive(m)});mzWire()}}
function mzLive(m){const c=mzCur(m),top=c[c.length-1],left=Math.max(0,m.e-NOW()),f=1-left/MZD;
 return `<div class="mzt"><span>⏳ ${fmtT(left)}</span><i><b style="width:${Math.round(f*100)}%"></b></i></div><div class="mzb"><small>En yüksek teklif</small><b>${top?CN+' '+top.v:'—'}</b><small>${top?top.ad:'Teklif bekleniyor…'}</small></div>
 <div class="mzl">${c.slice(-4).reverse().map((x,j)=>`<span class="${j?'':'n'}">${x.ad} · ${x.v}</span>`).join('')}</div>${top?`<button class="dbt" data-mze="${mzList().indexOf(m)}">Hemen sat · ${top.v}</button>`:''}`}
function renderMezat(){const L=mzList(),items=[...G.stock.map((it,i)=>['v',i,it]),...(G.store||[]).map((it,i)=>['s',i,it]).filter(x=>!x[2].worn)];
 let h=`<p class="chint">Ürününü mezata çıkar, koleksiyoncular ${Math.round(MZD/60)} dakika boyunca teklif versin. Sezonun gözde ürünleri daha çok para eder. Komisyon %5.</p>`;
 h+=L.map((m,i)=>{const p=pr(m.it);return `<div class="mzc r${Math.min(3,p.tier||1)}"><div class="mzh"><div class="dia"><img src="${ICON[m.it.pid]}" alt=""></div><div><b>${p.ad}</b><span class="dist">${'★'.repeat(m.it.stars)}<i>${'★'.repeat(5-m.it.stars)}</i></span><small>Taban değer ~${p.base}</small></div><span class="mzlv">🔴 CANLI</span></div><div id="mz${i}">${mzLive(m)}</div></div>`}).join('');
 h+=`<div class="dsec">Mezata çıkarılabilir <em>${L.length}/${mzMax()} mezat</em></div>`;
 h+=items.length?items.map(([s,i,it])=>{const p=pr(it);return `<div class="dit r${Math.min(3,p.tier||1)}"><div class="dia"><img src="${ICON[it.pid]}" alt=""></div><div class="din"><b>${p.ad}</b><small>${s==='v'?'Vitrinde':'Depoda'} · ${desc(it)}</small><span class="dist">${'★'.repeat(it.stars)}<i>${'★'.repeat(5-it.stars)}</i></span></div><button class="dbt ${L.length<mzMax()?'':'l'}" data-mz="${s}:${i}" ${L.length<mzMax()?'':'disabled'}>🔨 Mezata</button></div>`}).join(''):'<p class="dem">Satılacak ürün yok. Serbest üretimle ürün yap.</p>';
 return h}
function wireTM(){ui.sheet.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>doTakas(b.dataset.tk));
 ui.sheet.querySelectorAll('[data-mz]').forEach(b=>b.onclick=()=>{const [s,i]=b.dataset.mz.split(':');mzStart(s,+i)});
 mzWire()}
function mzWire(){ui.sheet.querySelectorAll('[data-mze]').forEach(b=>b.onclick=()=>{const m=mzList()[+b.dataset.mze];if(m)mzEnd(m,true)})}

/* ---------- bit pazarı: yıpranmış 2. el ürünü ucuza al, atölyede yenile, değerinde sat ---------- */
const WORN={
 cizik:{ad:'Çizik',e:'〰️',ov:'scr',need:{balmumu:1},st:[['🪵 Zımparala','hold',1.6],['✨ Cilala','tap',6]]},
 kirik:{ad:'Kırık',e:'💔',ov:'crk',need:{tutkal:1},st:[['🧴 Tutkalla','hold',1.2],['🗜️ Sıkıştır','tap',5],['🪵 Zımparala','hold',1.2]]},
 soluk:{ad:'Solmuş',e:'🌫️',ov:'fad',need:{balmumu:1},st:[['🧽 Temizle','hold',1.4],['🖌️ Rengi canlandır','tap',6],['✨ Cilala','hold',1]]}};
const BPN=['Hurdacı Necmi','Eskici Halil','Mahalle bit pazarı','Taşınan komşu','Eski konak satışı'];
function bpGen(){const P=PRODS.filter(unlocked),L=[];for(let i=0;i<3;i++){const p=pick(P);if(!p)break;const w=pick(Object.keys(WORN)),it={id:++G.sid,pid:p.id,col:null,style:p.styles?pick(p.styles):null,stars:1+Math.floor(Math.random()*2),worn:w};
 const fix=sugg(Object.assign({},it,{stars:Math.min(5,it.stars+2),worn:null}));L.push({it,from:pick(BPN),f:Math.max(10,Math.round(fix*(0.3+Math.random()*0.12)/5)*5),fix})}return L}
function bpS(){const now=NOW();if(!G.bp||now>G.bp.t)G.bp={t:now+4*3600,o:bpGen()};return G.bp}
const wornTag=it=>it.worn?`<span class="wtag">${WORN[it.worn].e} ${WORN[it.worn].ad}</span>`:it.ref?'<span class="wtag ok">♻️ Yenilenmiş</span>':'';
const needTxt=o=>Object.entries(o).map(([k,n])=>`${MATS[k].ad} ×${n}`).join(', ');
function renderBit(){const S=bpS(),wl=(G.store||[]).filter(x=>x.worn);
 let h=`<p class="chint">Eskicilerden yıpranmış ürünleri ucuza al, atölyede tamir et, yenilenmiş olarak değerinde sat. Tezgâh her 4 saatte yenilenir · <b>${fmtT(S.t-NOW())}</b></p>`;
 if(wl.length)h+=`<div class="dsec">🔧 Tamir bekleyenler <em>${wl.length}</em></div>`+wl.map(it=>{const p=pr(it);return `<div class="dit r${Math.min(3,p.tier||1)}"><div class="dia wd ${WORN[it.worn].ov}"><img src="${ICON[it.pid]}" alt=""></div><div class="din"><b>${p.ad}</b>${wornTag(it)}<small>Gerekli: ${needTxt(WORN[it.worn].need)}</small></div><button class="dbt" data-rp="${it.id}">🔧 Tamir</button></div>`}).join('');
 h+=`<div class="dsec">♻️ Eskici tezgâhı</div>`+(S.o.length?S.o.map((o,i)=>{const p=pr(o.it);return `<div class="dit r${Math.min(3,p.tier||1)}"><div class="dia wd ${WORN[o.it.worn].ov}"><img src="${ICON[o.it.pid]}" alt=""></div><div class="din"><b>${p.ad}</b>${wornTag(o.it)}<span class="dist">${'★'.repeat(o.it.stars)}<i>${'★'.repeat(5-o.it.stars)}</i></span><small>${o.from} · tamirden sonra ~${o.fix} altın</small></div><button class="dbt" data-bp="${i}" ${G.gold<o.f?'disabled':''}>${o.f} altın</button></div>`}).join(''):'<p class="dem">Tezgâh boşaldı, eskiciler yakında yeni mal getirir.</p>');
 return h}
function bpBuy(i){const S=bpS(),o=S.o[i];if(!o||G.gold<o.f)return;if((G.store||[]).length>=stoCap()){toast('Depo ürün rafı dolu',1300);return}
 G.gold-=o.f;(G.store=G.store||[]).push(o.it);S.o.splice(i,1);storeSync();sfx.coin();toast(`${pr(o.it).ad} depoya kondu. Dükkânda «Tamir et» ile onarabilirsin.`,1800);save();refresh();renderMarket()}
/* Tamir, normal kraft sistemiyle tezgâhta yapılır: ürünün "tamir" sürümü sentetik bir ürün olarak açılır */
const REPST={cizik:[{t:'rub',k:'zimpara',ad:'Çizikleri zımparala',to3d:'full'},{t:'rub',k:'cila',ad:'Cilala'},{t:'design',ad:'Son kontrol'}],
 kirik:[{t:'rhythm',k:'yapistir',n:5,ad:'Kırık yeri tutkalla',to3d:'full'},{t:'hold',ad:'Pres ile sıkıştır'},{t:'rub',k:'zimpara',ad:'Ek yerini zımparala'},{t:'design',ad:'Son kontrol'}],
 soluk:[{t:'rub',k:'zimpara',ad:'Kiri ve lekeyi temizle',to3d:'full'},{t:'rub',k:'cila',ad:'Rengini canlandır'},{t:'design',ad:'Son kontrol'}]};
function RP(p,w){const o=Object.create(p);o.ad=p.ad+' tamiri';o.need=Object.assign({},WORN[w].need);o.steps=REPST[w];o.rep=w;o.styles=null;return o}
function openRepairList(){if(fOff('tamir'))return;if(G.phase!=='idle'){toast('Önce sıradaki müşteriyle ilgilen',1500);return}const wl=(G.store||[]).filter(x=>x.worn);
 const h='<h3>🔧 Tamir et</h3><p>Yıpranmış ürünleri tezgâhta onar, yenilenmiş olarak değerinde sat. 2. el ürünleri Pazar → Bit pazarı\'ndan bulabilirsin.</p>'+(wl.length?wl.map(it=>{const p=pr(it),W=WORN[it.worn],miss=Object.entries(W.need).filter(([k,n])=>(G.inv[k]||0)<n);
  return `<div class="dit r${Math.min(3,p.tier||1)}"><div class="dia wd ${W.ov}"><img src="${ICON[it.pid]}" alt=""></div><div class="din"><b>${p.ad}</b>${wornTag(it)}<small>${miss.length?'<span class="no">Eksik: '+needTxt(W.need)+'</span>':'Gerekli: '+needTxt(W.need)+' · '+REPST[it.worn].length+' adım'}</small></div><button class="dbt ${miss.length?'l':''}" data-rp="${it.id}" ${miss.length?'disabled':''}>Tamir et</button></div>`}).join(''):'<p class="dem">Tamir bekleyen ürün yok. Bit pazarından yıpranmış ürün alabilir ya da müşterilerin getirdiği eşyaları onarabilirsin.</p>')+
  `<div style="text-align:center;margin-top:8px"><button class="btn l" id="toBit">Bit pazarına git</button></div>`;
 openSheet('free',h+closeBtn);wire();$('toBit').onclick=()=>{closeSheet();go('pazar');setTimeout(()=>{mTab='bit';renderMarket()},900)};ui.sheet.querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>startRepair(b.dataset.rp))}
function startRepair(id){if(fOff('tamir'))return;const it=(G.store||[]).find(x=>String(x.id)===String(id));if(!it||!it.worn)return;
 if(G.phase!=='idle'){toast('Önce sıradaki müşteriyle ilgilen',1500);return}const P=RP(pr(it),it.worn);if(!hasNeed(P)){toast('Eksik: '+needTxt(P.need),1600);return}
 show(ui.modal,false);modalMode=null;const run=()=>{G.order={p:P,color:null,style:it.style||null,budget:0,free:true,rep:it.worn,rid:it.id};startCraft()};
 if(view!=='home'){go('home');setTimeout(run,1300)}else run()}
const openRepair=(id)=>startRepair(id);
function repFinish(o){const sc=K.scores.filter(Number.isFinite),work=sc.length?avg(sc):0.5,gain=Math.max(1,Math.round(work*3))-(K.skips?1:0);Q.forEach(x=>x.g.visible=true);
 const g=K.model.g,fr=g.position.clone();view='home';G.st.fix=(G.st.fix||0)+1;
 if(o.rid){const it=(G.store||[]).find(x=>String(x.id)===String(o.rid));if(it){it.stars=clamp(it.stars+Math.max(1,gain),1,5);delete it.worn;delete it.paid;it.ref=1;it.price=sugg(it)}K.res={it}}
 else{const pay=Math.max(Math.round(o.budget*0.4),Math.round(o.budget*(0.55+0.45*work))-(K.skips?Math.round(o.budget*0.15):0));K.res={pay,work}}
 finCam(()=>{sway=1;repShow(o)});tween(1.1,k=>{g.position.lerpVectors(fr,V(0.25,Y,1.35),k);g.scale.setScalar(1.6-0.6*k)})}
function repShow(o){G.phase='result';refresh();sfx.good();const pct=v=>'%'+Math.round(v*100);const br=K.names.map((n,i)=>`<div class="brk"><span>${n}</span><b>${pct(K.scores[i])}</b></div>`).join('');
 if(o.rid){const it=K.res.it;openSheet('result',`<h3>♻️ ${it?pr(it).ad:''} yenilendi</h3>${it?`<div class="stars">${'★'.repeat(it.stars)}<i>${'★'.repeat(5-it.stars)}</i></div>`:''}<div style="margin-top:8px">${br}</div><div class="tot">Yeni değeri: ${it?it.price:0} altın</div><p>Ürün depo rafında; Depo'dan vitrine koyabilirsin.</p><div style="text-align:center"><button class="btn g" id="repOk">Tamam</button></div>`);
  $('repOk').onclick=()=>repDone(o)}
 else{const pay=K.res.pay;openSheet('result',`<h3>🔧 Tamir teslim</h3><div style="margin-top:8px">${br}</div><div class="tot">Ödeme: +${pay} altın</div><p>${K.res.work>0.75?'Müşteri çok memnun, eşyası yeni gibi oldu!':'Müşteri teşekkür etti.'}</p><div style="text-align:center"><button class="btn g" id="repOk">Tamam</button></div>`);
  $('repOk').onclick=()=>repDone(o)}}
function repDone(o){show(ui.modal,false);modalMode=null;const w=K.work,g=K.model.g;tween(0.3,k=>g.scale.setScalar(Math.max(0.01,0.8*(1-k))),()=>craft.remove(w));
 if(o.rid){G.phase='idle';G.order=null;storeSync();save();refresh();if(Q[0]&&Q[0].at)present(Q[0]);return}
 const c=Q[0],pay=K.res.pay;G.gold+=pay;G.st.earned+=pay;G.rep+=K.res.work>0.75?3:1;sfx.cash();toast(`+${pay} altın · Tamir`,1400);if(c){anim(c,'clap',true);say('Ellerine sağlık usta, yeni gibi olmuş!')}
 G.phase='leaving';G.order=null;actions([]);save();refresh();setTimeout(()=>{G.bubOn=false;say(null);if(c)leave(c)},1300)}
/* müşteri tamir siparişi */
const WVERB={kirik:'kırıldı',cizik:'çizildi',soluk:'soldu'};
function mkRepOrder(){const P=PRODS.filter(unlocked),p=pick(P),w=pick(Object.keys(WORN));return {p:RP(p,w),color:null,style:null,rep:w,budget:Math.max(15,Math.round(p.base*(0.35+Math.random()*0.15)/5)*5),hurry:false}}
function wireBit(){ui.sheet.querySelectorAll('[data-bp]').forEach(b=>b.onclick=()=>bpBuy(+b.dataset.bp));ui.sheet.querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>openRepair(b.dataset.rp))}

/* ---------- çoban: çiftlikte dolaşır, hayvan ürünlerini toplar (oto / koşullu / pasif) ---------- */
OTO_COST.coban=90;
const CBP=[[-1.85,-1.5],[0,-1.5],[1.85,-1.5],[-1.85,1.0],[0,1.0],[1.85,1.0],[-1.85,3.5],[0,3.5],[1.85,3.5]].map(q=>V(FX+q[0],0,q[1]+0.85));
const farmColl=()=>COLL.filter(o=>Math.abs(o.position.x-FX)<4.6&&o.position.z>-3);
function cobCollect(o){const c=o.userData.coll;if(!c.alive||!gOpen(c.src)||hzOf(c.src))return 0;if(invTotal()+1>capOf('d'))return 0;
 c.alive=false;c.t=NOW()+(RTM[c.mat]||c.rt||60);const yq=({yun:2})[c.mat]||1;G.inv[c.mat]+=yq;G.st.coll++;
 if(view==='bahce'){const y0=o.position.y;tween(0.3,k=>{o.scale.copy(c.base).multiplyScalar(Math.max(0.01,1-k));o.position.y=y0+k*0.35},()=>{o.visible=false;o.position.y=y0})}else o.visible=false;return yq}
function cobPlan(){const m=otoMode('coban');if(m==='pasif')return [];let L=farmColl().filter(o=>o.userData.coll.alive);
 if(m==='kosul'){const r=otoNeeds().raw;L=L.filter(o=>r[o.userData.coll.mat]>0)}return L}
function cobRun(L,quiet){if(view==='bahce'&&COB&&L.length){COB.tasks=L.slice().sort((a,b)=>COB.g.position.distanceTo(a.position)-COB.g.position.distanceTo(b.position));COB.got={};COB.quiet=quiet;COB.goal=null;COB.w=0;return L.length}return cobInstant(L,quiet)}
function cobInstant(L,quiet){const got={};L.forEach(o=>{const n=cobCollect(o);if(n)got[o.userData.coll.mat]=(got[o.userData.coll.mat]||0)+n});
 const ks=Object.keys(got);if(ks.length){if(!quiet)toast('🐑 Çoban topladı: '+ks.map(k=>MATS[k].ad+' +'+got[k]).join(', '),2200);save();refresh()}return ks.length}
function cobanTick(){if(!G.coban||fOff('coban',true))return;if(G.cobanLast==null)G.cobanLast=NOW()-OTO_P;const m=otoMode('coban');if(m==='pasif')return;
 if(m==='kosul'){const L=cobPlan();if(L.length&&NOW()-(G.cobK||0)>60){G.cobK=NOW();cobRun(L)}return}
 const n=Math.floor((NOW()-G.cobanLast)/OTO_P);if(n<=0)return;G.cobanLast=NOW();cobRun(cobPlan(),view!=='bahce')}
function cobanNow(){if(fOff('coban'))return;if(!G.coban){toast('Çoban Ticaret menüsünden alınır',1500);return}sfx.tap();
 if(COB&&COB.tasks&&COB.tasks.length){toast('Çoban zaten topluyor',1200);return}
 const L=farmColl().filter(o=>{const c=o.userData.coll;return c.alive&&gOpen(c.src)&&!hzOf(c.src)});
 if(!L.length){toast('Şu an toplanacak hayvan ürünü yok<br><small>Hayvanlar ürün verince çobana tekrar dokun</small>',1800);if(COB){COB.goal=null;COB.w=2.5;anim(COB,'work')}return}
 if(invTotal()+1>capOf('d')){toast('Depo dolu, çoban toplayamıyor',1600);return}
 G.cobanLast=NOW();toast('Çoban topluyor…',1000);cobRun(L)}
/* görünüş: Adventurer (x_coban) modeli varsa o, yoksa çiftçi modeli + elde asa */
let COB=null,COBL=null;
function cobStaff(){const g=new THREE.Group(),wd=M('#5a3519');const s=put(g,Cy(0.032,0.038,1.6,7),wd,0,0.8,0);const c=new THREE.Mesh(new THREE.TorusGeometry(0.11,0.024,6,12,Math.PI*1.25),wd);c.position.set(0.1,1.58,0);c.rotation.z=-0.2;g.add(c);return g}
function cobMake(){const src=CHX.x_coban||CHR.find(g=>g.nm==='c_farmer');if(!src)return null;const c=makeCustomer(src);c.cob=true;c.g.scale.multiplyScalar(0.8);c.g.position.copy(CBP[4]);anim(c,'idle');
 const st=cobStaff();st.position.set(0.32,0,0.08);c.g.add(st);c.staff=st;c.hand=['WristR','Wrist.R','HandR','FistR'].map(n=>c.g.getObjectByName(n)).find(Boolean);c.goal=null;c.w=2;const hb=new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.45,2,8),new THREE.MeshBasicMaterial({visible:false}));hb.position.y=1;c.g.add(hb);c.hit=hb;return c}
const CTV=new THREE.Vector3();function cobHand(c){if(!c.hand||!c.staff)return;c.g.updateMatrixWorld(true);CTV.setFromMatrixPosition(c.hand.matrixWorld);c.g.worldToLocal(CTV);c.staff.position.set(CTV.x,CTV.y-0.92,CTV.z+0.02)}
function cobLabel(){if(!G.coban||COBL)return;COBL=label('bahce',V(FX,0.02,0),'',true);COBL.el.classList.add('sm');COBL.el.onclick=cobanNow}
function cobTick(dt){if(!G.coban)return;cobLabel();if(view!=='bahce'){if(COB&&COB.tasks&&COB.tasks.length){const L=COB.tasks;COB.tasks=null;COB.goal=null;cobInstant(L,true)}return}if(!COB){COB=cobMake();if(!COB)return}
 const c=COB,g=c.g;cobHand(c);COBL.pos.set(g.position.x,0.02,g.position.z+0.35);
 {const m=otoMode('coban'),t=c.tasks&&c.tasks.length?`🐑 Çoban<small>Topluyor · ${c.tasks.length} kaldı</small>`:`🐑 Çoban<small>${m==='oto'?'Oto · '+fmtT(Math.max(0,OTO_P-(NOW()-(G.cobanLast||0))))+' · dokun: şimdi':m==='kosul'?'Koşullu · dokun: şimdi':'Pasif · dokun: şimdi'}</small>`;if(t!==COBL.last){COBL.el.innerHTML=t;COBL.last=t}}
 if(c.tasks&&c.tasks.length){const o=c.tasks[0];if(!c.goal){c.goal=V(o.position.x,0,o.position.z+0.45);c.w=0}
  const ddx=c.goal.x-g.position.x,ddz=c.goal.z-g.position.z;if(Math.hypot(ddx,ddz)<0.08){if(c.cur!=='work'){anim(c,'work');c.w=0.45}c.w-=dt;if(c.w>0)return;
   c.tasks=c.tasks.filter(q=>{if(q!==o&&Math.hypot(q.position.x-o.position.x,q.position.z-o.position.z)>1.1)return true;const n=cobCollect(q);if(n){const k=q.userData.coll.mat;c.got[k]=(c.got[k]||0)+n}return false});c.goal=null;if(c.tasks.length)c.tasks.sort((a,b)=>g.position.distanceTo(a.position)-g.position.distanceTo(b.position));
   if(!c.tasks.length){const ks=Object.keys(c.got);if(ks.length){if(!c.quiet)toast('Çoban topladı: '+ks.map(k=>MATS[k].ad+' +'+c.got[k]).join(', '),2200);save();refresh()}c.w=2;anim(c,'idle')}return}}
 else if(!c.goal){c.w-=dt;if(c.w<=0){c.goal=pick(CBP).clone();c.goal.x+=(Math.random()-0.5)*0.6}return}
 const dx=c.goal.x-g.position.x,dz=c.goal.z-g.position.z,d=Math.hypot(dx,dz);
 if(d<0.05&&!(c.tasks&&c.tasks.length)){c.goal=null;c.w=3+Math.random()*5;anim(c,Math.random()<0.5?'work':'idle');return}
 const sp=Math.min(d,(c.tasks&&c.tasks.length?2.3:0.75)*dt);g.position.x+=dx/d*sp;g.position.z+=dz/d*sp;let a=Math.atan2(dx,dz)-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));g.rotation.y+=a*Math.min(1,dt*6);if(c.cur!=='walk')anim(c,'walk')}

/* ---------- Kademe 4-5 ayrıcalıkları ve dükkân büyütme (geç oyun altın harcaması) ---------- */
/* kademe ayrıcalıkları (birikimli değerler): pay=ödeme, pat=sabır, spd=atölye hızı, gem=elmas şansı */
const TPERK={1:{li:['Dükkân, bahçe ve atölye']},2:{li:['Kervansaray','Çırak, çiftçi ve çoban yardımcıları']},3:{li:['Takas tezgâhında 2 teklif','Dükkân büyütme (1-2. seviye)']},
 4:{pay:0.08,pat:0.1,li:['Dükkân büyütme 3. seviye']},5:{pay:0.15,pat:0.2,spd:0.15,li:['Dükkân büyütme son seviye','Üst kat: seçkin atölye açılabilir (15.000 altın)']},
 6:{pay:0.18,pat:0.25,spd:0.15,gem:0.25,li:[]},7:{pay:0.21,pat:0.3,spd:0.2,gem:0.25,li:[]},8:{pay:0.24,pat:0.3,spd:0.2,gem:0.5,li:[]},
 9:{pay:0.27,pat:0.35,spd:0.25,gem:0.5,li:[]},10:{pay:0.3,pat:0.4,spd:0.25,gem:1,li:['Çarşının en itibarlı esnafı']}};
const tpk=t=>TPERK[Math.min(TMAX,t||1)]||{};
function perkLi(t){const p=tpk(t),q=tpk(t-1),o=[];if((p.pay||0)>(q.pay||0))o.push(`Müşteriler %${Math.round(p.pay*100)} fazla öder`);if((p.pat||0)>(q.pat||0))o.push(`Müşteriler %${Math.round(p.pat*100)} daha sabırlı`);if((p.spd||0)>(q.spd||0))o.push(`Atölye %${Math.round(p.spd*100)} daha hızlı`);if((p.gem||0)>(q.gem||0))o.push(`Elmas düşme şansı +%${Math.round(p.gem*100)}`);return o.concat(p.li||[])}
const spdB=()=>tpk(G.tier).spd||0,gemB=()=>tpk(G.tier).gem||0;
const DUK=[{ad:'Tabela ve cephe',c:2500,t:3},{ad:'Geniş tezgâh',c:6000,t:3},{ad:'Ara kat',c:12000,t:4},{ad:'Çarşı köşesi',c:25000,t:5}];
const payM=()=>1+(tpk(G.tier).pay||0)+0.04*(G.dk||0);
const patB=()=>tpk(G.tier).pat||0;
function kademeRows(){const t=G.tier||1,nx=TIERS[t+1],pk=TPERK[t]||{},dk=G.dk||0,d=DUK[dk];
 let h=`<div class="grp">Kademe ve dükkân</div><div class="row"><div class="n">Kademe ${t}${t>=TMAX?' · en üst kademe':''}<small>${nx?`Sonraki kademe: itibar ${G.rep||0} / ${nx}`:'Bütün kademeler açık'}${pk.pay||pk.pat?` · Şu an: ödeme +%${Math.round(pk.pay*100)}, sabır +%${Math.round(pk.pat*100)}`:''}${nx?`<br>Kademe ${t+1}: ${perkLi(t+1).join(' · ')}`:''}</small></div></div>`;
 h+=`<div class="row"><div class="n">Dükkân seviyesi ${dk} / ${DUK.length}<small>Her seviye: müşteriler %4 fazla öder, %6 daha sık gelir${dk?` · Şu an +%${dk*4} ödeme`:''}</small></div></div>`;
 if(d){const lk=t<d.t;h+=`<div class="row"><div class="n">${d.ad}<small>${lk?`Kademe ${d.t}'te açılır`:`${d.c} altın · Altının: ${G.gold}`}</small></div><button class="btn g" id="dkB" ${lk||G.gold<d.c?'disabled':''}>Büyüt</button></div>`}
 return h}
function dkBind(){const b=$('dkB');if(!b)return;b.onclick=()=>{const dk=G.dk||0,d=DUK[dk];if(!d||G.tier<d.t||G.gold<d.c)return;G.gold-=d.c;G.dk=dk+1;sfx.coin();sfx.fan();toast(`Dükkân büyüdü: ${d.ad}!<br>Müşteriler artık %${G.dk*4} fazla öder`,2400);save();hud();checkAch();renderMenu()}}
/* kademe ödülleri: altın + elmas + sandık anahtarı */
const TREW={2:{g:300,e:5,k:['t',1]},3:{g:800,e:8,k:['t',2]},4:{g:2000,e:12,k:['z',1]},5:{g:4000,e:15,k:['z',1]},6:{g:5000,e:18,k:['z',2]},7:{g:6500,e:20,k:['k',1]},8:{g:8000,e:25,k:['z',2]},9:{g:10000,e:30,k:['k',1]},10:{g:15000,e:40,k:['k',2]}};
const KADN={t:'Tahta',z:'Zümrüt',k:'Kızıl usta'};
const trTxt=r=>`+${r.g} altın · +${r.e} 💎 · ${r.k[1]} ${KADN[r.k[0]]} sandık anahtarı`;
const tGot=t=>Array.isArray(G.tC)&&G.tC.includes(t);
function tierReady(){const o=[];for(let t=2;t<=(G.tier||1);t++)if(TREW[t]&&!tGot(t))o.push(t);return o}
function tClaim(t){const r=TREW[t];if(!r||(G.tier||1)<t||tGot(t))return;if(!Array.isArray(G.tC))G.tC=[];G.tC.push(t);G.gold+=r.g;if(G.st)G.st.earned+=r.g;G.elmas=(G.elmas||0)+r.e;const K2=chK();K2[r.k[0]]=(K2[r.k[0]]||0)+r.k[1];sfx.coin();if(r.e)sGem();else sfx.fan();toast(`Kademe ${t} ödülü<br><b>${trTxt(r)}</b>`,2600);save();hud();openRepPass()}

/* ---------- İtibar yolu: kademeleri pass gibi kaydırarak gösteren pencere ---------- */
const TAD={1:'Çırak',2:'Kalfa',3:'Usta',4:'Usta-i kâmil',5:'Pîr',6:'Yiğitbaşı',7:'Kethüda',8:'Lonca şeyhi',9:'Ahi baba',10:'Çarşı ağası'};
function tierItems(t){const pr=PRODS.filter(p=>p.tier===t&&!p.gem),st=ST.filter(s=>s.tier===t&&t>1),mk=MARKET.filter(m=>(m.t||1)===t&&t>1),gl=Object.entries(GLK).filter(([k,v])=>v[0]===t);return{pr,st,mk,gl}}
function openRepPass(){if(TEMEL)return;const cur=G.tier||1,rep=G.rep||0,max=TMAX;
 const cards=[],rms=RMS();let mi=0;const mCard=m=>{const got=rmGot(m),ok=rep>=m.r;return `<div class="rpc rpm2 ${got?'dn':''} ${ok&&!got?'rdy':''}" ${ok&&!got?'data-rdy="1"':''}><div class="rph"><span class="rpn">🎁</span><div><b>Ara ödül</b><small>${m.r} itibar</small></div><span class="rps">${got?'✓':ok?'':'🔒'}</span></div><div class="rpg">${rmTxt(m)}</div>${got?'<small class="rpk">Alındı</small>':ok?`<button class="btn g" data-rm="${m.r}" style="margin-top:8px;width:100%">Ödülü al</button>`:`<small class="rpk">${m.r-rep} itibar kaldı</small>`}</div>`};for(let t=1;t<=max;t++){while(mi<rms.length&&rms[mi].r<TIERS[t])cards.push(mCard(rms[mi++]));const it=tierItems(t),done=t<=cur,now=t===cur,th=TIERS[t],nx=TIERS[t+1];
  let pg='';if(now&&nx){const a=rep-th,b=nx-th;pg=`<div class="rpbar"><i style="width:${Math.min(100,a/b*100)}%"></i></div><small class="rpk">Kademe ${t+1} için ${Math.max(0,nx-rep)} itibar kaldı</small>`}else if(now)pg=`<small class="rpk">En üst kademedesin</small>`;else if(!done)pg=`<small class="rpk">${Math.max(0,th-rep)} itibar kaldı</small>`;
  const ics=it.pr.slice(0,8).map(p=>`<img src="${ICON[p.id]}" alt="" title="${esc(p.ad)}">`).join('')+(it.pr.length>8?`<span class="rpm">+${it.pr.length-8}</span>`:'');
  const li=perkLi(t);if(it.st.length)li.push('Atölye: '+it.st.map(s=>s.ad).join(', '));if(it.gl.length)li.push('Bahçe: '+it.gl.map(([k])=>k).join(', '));if(it.mk.length)li.push('Pazar: '+it.mk.map(m=>MATS[m.k]?MATS[m.k].ad:m.k).join(', '));
  cards.push(`<div data-tc="${t}" ${done&&TREW[t]&&!tGot(t)?'data-rdy="1"':''} class="rpc ${done?'dn':''} ${now?'nw':''} ${done&&TREW[t]&&!tGot(t)?'rdy':''}" ${now?'id="rpNow"':''}><div class="rph"><span class="rpn">${t}</span><div><b>${TAD[t]}</b><small>${th} itibar</small></div><span class="rps">${now?'Şu an':done?'✓':'🔒'}</span></div>${TREW[t]?(tGot(t)?`<div class="rpg">✓ Alındı: ${trTxt(TREW[t])}</div>`:done?`<div class="rpg">🎁 ${trTxt(TREW[t])}</div><button class="btn g" data-tr="${t}" style="width:100%;margin:4px 0">Kademe ödülünü al</button>`:`<div class="rpg">🎁 Ödül: ${trTxt(TREW[t])}</div>`):''}${ics?`<div class="rpi">${ics}</div><small class="rpl">${it.pr.length} yeni ürün</small>`:''}<ul>${li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${pg}</div>`)}while(mi<rms.length)cards.push(mCard(rms[mi++]));
 const pct=Math.min(100,((cur-1)+(TIERS[cur+1]?Math.min(1,(rep-TIERS[cur])/(TIERS[cur+1]-TIERS[cur])):0))/(max-1)*100);
 openSheet('reppass',`<h3>İtibar yolu</h3><p style="margin:2px 0 8px;font-size:13px;opacity:.85">İtibarın <b>${rep}</b> · Kademe ${cur} (${TAD[cur]}). Kaydırarak geçmiş ve gelecek kademelere bak.${rmReady().length+tierReady().length?` <b style="color:#b5651d">${rmReady().length+tierReady().length} ödül alınmayı bekliyor!</b>`:''}</p><div class="rptr"><i style="width:${pct}%"></i>${Array.from({length:max},(_,i)=>i+1).map(t=>`<span data-rt="${t}" class="${t<=cur?'on':''}" style="left:${(t-1)/(max-1)*100}%">${t}</span>`).join('')}</div><div class="rpw" id="rpW">${cards.join('')}</div><div class="pk" style="justify-content:center;margin-top:10px"><button class="btn g" id="rpX">Kapat</button></div>`);
 $('rpX').onclick=()=>{sfx.tap();closeSheet()};ui.sheet.querySelectorAll('[data-rt]').forEach(d=>d.onclick=()=>{const w=$('rpW'),c=w&&w.querySelector('[data-tc="'+d.dataset.rt+'"]');if(c)w.scrollTo({left:c.offsetLeft-(w.clientWidth-c.clientWidth)/2,behavior:'smooth'})});
 ui.sheet.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>rmClaim(+b.dataset.rm));ui.sheet.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>tClaim(+b.dataset.tr));requestAnimationFrame(()=>{const w=$('rpW'),n=w&&w.querySelector('[data-rdy]')||$('rpNow');if(w&&n)w.scrollLeft=n.offsetLeft-(w.clientWidth-n.clientWidth)/2})}
/* ara itibar ödülleri: itibar yolunda kademelerin arasında, dokunup alınır */
function RMS(){return[{r:50,g:100,k:['t',1]},{r:200,g:200,e:3},{r:600,g:400,k:['t',1]},{r:900,g:500,e:4},{r:1500,g:700,k:['t',2]},{r:2000,g:800,e:5},{r:2500,g:1000,k:['z',1]},{r:3700,g:1500,e:6},{r:5500,g:2000,k:['z',1]},{r:7700,g:2500,e:8},{r:10500,g:3000,k:['z',2]},{r:14000,g:4000,e:10}]}
const rmTxt=m=>[`+${m.g} altın`,m.e?`+${m.e} 💎`:'',m.k?`${m.k[1]} ${KADN[m.k[0]]} sandık anahtarı`:''].filter(Boolean).join(' · ');
const rmGot=m=>Array.isArray(G.rmC)&&G.rmC.includes(m.r);
function rmReady(){return RMS().filter(m=>(G.rep||0)>=m.r&&!rmGot(m))}
function repDot(){const p=$('repP');if(p)p.classList.toggle('dot',rmReady().length+tierReady().length>0)}
function rmClaim(r){const m=RMS().find(x=>x.r===r);if(!m||(G.rep||0)<m.r||rmGot(m))return;if(!Array.isArray(G.rmC))G.rmC=[];G.rmC.push(m.r);G.gold+=m.g;if(G.st)G.st.earned+=m.g;if(m.e)G.elmas=(G.elmas||0)+m.e;if(m.k){const K2=chK();K2[m.k[0]]=(K2[m.k[0]]||0)+m.k[1]}sfx.coin();if(m.e)sGem();else sfx.fan();toast(`${m.r} itibar ödülü<br><b>${rmTxt(m)}</b>`,2400);save();hud();openRepPass()}
let rmLastN=-1;function rmCheck(){const n=rmReady().length;if(rmLastN>=0&&n>rmLastN)setTimeout(()=>toast('🎁 Yeni itibar ödülü hazır!<br>⭐ itibara dokunup al',2400),2600);rmLastN=n;repDot()}

/* ---------- Günlük usta sınavı: her gün bir ürün, 5★ + kombo hedefi ---------- */
function uxSeed(){let h=0;const s=today();for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function uxSt(){const d=today();if(!G.ux||G.ux.d!==d)G.ux={d,ok:0,tr:0};return G.ux}
function uxToday(){const L=PRODS.filter(p=>unlocked(p)&&!p.gem&&p.steps.length>=5).sort((a,b)=>a.id<b.id?-1:1);if(!L.length)return null;const h=uxSeed(),p=L[h%L.length],ns=p.steps.filter(s=>s.t!=='design'&&s.t!=='flip').length,N=Math.max(3,Math.min(ns-1,3+(h>>>4)%3));return{p,N,gold:Math.round(p.base*2/10)*10,gem:2}}
function uxRow(){if(TEMEL)return '';const x=uxToday();if(!x)return '';const s=uxSt(),miss=Object.entries(x.p.need).filter(([k,n])=>k==='boya'?!anyPaint():(G.inv[k]||0)<n).map(([k,n])=>k==='boya'?'boya':MATS[k].ad+(n>1?' ×'+n:''));
 return `<div class="uxC ${s.ok?'ok':''}"><img class="ic" src="${ICON[x.p.id]}" alt=""><div class="n"><b>🎓 Usta sınavı · ${x.p.ad}</b><small>Hedef: <b>5★</b>, adım atlamadan, en az <b>🔥 x${x.N} kombo</b></small><small>Ödül: +${x.gold} altın · +${x.gem} 💎 · sınav rozeti${s.tr?` · bugün ${s.tr} deneme`:''}</small>${!s.ok&&miss.length?`<small class="no">Eksik: ${miss.join(', ')}</small>`:''}</div>${s.ok?'<b class="uxOk">✓ Geçtin</b>':`<button class="btn g" data-ux="1" ${miss.length?'disabled':''}>Sınava gir</button>`}</div>`}
function uxBind(){ui.sheet.querySelectorAll('[data-ux]').forEach(b=>b.onclick=()=>{const x=uxToday();if(!x||!hasNeed(x.p))return;if(G.phase!=='idle'){toast('Önce sıradaki müşteriyle ilgilen',1500);return}if(G.stock.length>=vitCap()&&(G.store||[]).length>=stoCap()){toast('Vitrin ve depo rafı dolu',1500);return}uxSt().tr++;show(ui.modal,false);modalMode=null;G.order={p:x.p,color:null,style:null,budget:x.p.base,free:true,ux:x.N};sfx.tap();startCraft()})}
/* serbest üretim bitince çağrılır */
function uxCheck(stars){const o=G.order,s=uxSt();if(!o||!o.ux)return null;const ok=stars>=5&&!K.skips&&(K.cbM||0)>=o.ux;const r={ok,N:o.ux,cb:K.cbM||0,stars,first:false};if(ok&&!s.ok){const x=uxToday();s.ok=1;r.first=true;r.gold=x?x.gold:100;r.gem=x?x.gem:2;G.gold+=r.gold;if(G.st){G.st.earned+=r.gold;G.st.ux=(G.st.ux||0)+1}G.elmas=(G.elmas||0)+r.gem;setTimeout(()=>{sGem()},600);save();hud()}return r}
function uxHtml(r){if(!r)return '';if(r.ok)return `<div class="mqB">🎓 Usta sınavını geçtin!${r.first?`<br><small>+${r.gold} altın · +${r.gem} 💎</small>`:''}</div>`;return `<div class="uxF">🎓 Sınav olmadı: ${r.stars<5?`${r.stars}★ (5★ gerek)`:K.skips?'adım atlandı':`kombo x${r.cb} (x${r.N} gerek)`}<br><small>Malzemen varsa yine dene</small></div>`}

/* ---------- Üst kat (Seçkin atölye): Kademe 5 + 15.000 altın ile açılır ---------- */
/* Üst kat, dükkânla aynı koordinatlarda kurulan ayrı bir oda kabuğudur: çıkınca alt kat gizlenir, kraft masası (BC) aynı kalır. */
var UF=false;const UST={t:5,g:15000,vcap:6},UGRP=new THREE.Group();UGRP.visible=false;S.add(UGRP);let UHID=[],UVIT=null,USTR=null,UDOWN=null;
MARKET.push({k:'sedef',f:80,t:5},{k:'gumus',f:60,t:5});
const COLN=['Rıza Bey','Halil Paşa','Nevin Hanım','Doktor Selim','Sedef Hanım','Tüccar Cemal','Leyla Hanım','Kâtip Ömer'];
function ustS(){if(!G.ust||typeof G.ust!=='object')G.ust={open:0,stock:[],ord:[],nx:0};['stock','ord'].forEach(k=>{if(!Array.isArray(G.ust[k]))G.ust[k]=[]});return G.ust}
const ustProds=()=>PRODS.filter(p=>p.ust&&(G.tier||1)>=p.tier);
/* ---- oda kabuğu: Osmanlı başodası ---- */
function ustTex(draw,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function ustBuild(){if(UGRP.children.length)return;const g=UGRP,P=(geo,m,x,y,z)=>put(g,geo,m,x,y,z);
 const wal=M('#e9dcc0',0.9),wd=M('#4a2a16',0.7),wd2=M('#5c3520',0.65),gold=M('#c9a23a',0.35);
 for(let i=0;i<10;i++)P(B(0.6,0.05,9),M(i%2?'#4f2e19':'#45281a',0.8),-2.7+i*0.6,0,0);
 P(B(6,3.4,0.15),wal,0,1.7,-4);P(B(0.15,3.4,9),wal,-3,1.7,0);P(B(0.15,3.4,9),wal,3,1.7,0);
 [[0,0.5,-3.9,6,1,0.06],[-2.9,0.5,0,0.06,1,9],[2.9,0.5,0,0.06,1,9]].forEach(([x,y,z,w,h,d])=>P(B(w,h,d),wd2,x,y,z));
 const cin=ustTex((c,w,h)=>{c.fillStyle='#1f8a8a';c.fillRect(0,0,w,h);c.fillStyle='#f2efe6';for(let i=0;i<8;i++){c.beginPath();c.arc(i*32+16,h/2,11,0,Math.PI*2);c.fill()}c.fillStyle='#1a4f7a';for(let i=0;i<8;i++){c.beginPath();c.moveTo(i*32+16,h/2-8);c.lineTo(i*32+24,h/2);c.lineTo(i*32+16,h/2+8);c.lineTo(i*32+8,h/2);c.fill()}c.fillStyle='#c9302a';for(let i=0;i<8;i++){c.beginPath();c.arc(i*32+16,h/2,3,0,Math.PI*2);c.fill()}c.fillStyle='#0e5a5a';c.fillRect(0,0,w,3);c.fillRect(0,h-3,w,3)},256,32);
 [[0,1.25,-3.9,6,0.3,0.04,12],[-2.9,1.25,0,0.04,0.3,9,18],[2.9,1.25,0,0.04,0.3,9,18]].forEach(([x,y,z,w,h,d,rp])=>{const t=cin.clone();t.needsUpdate=true;t.repeat.set(rp,1);if(w<0.1)t.rotation=0;const m=new THREE.MeshStandardMaterial({map:t,roughness:0.6});P(B(w,h,d),m,x,y,z)});
 for(let i=0;i<6;i++)P(B(6,0.14,0.18),wd,0,3.3,-3.6+i*1.5);
 let _n0=g.children.length;[-1.3].forEach(x=>{P(B(0.9,1.1,0.04),glow('#ffe6a8'),x,2.0,-3.9);const a=put(g,new THREE.CircleGeometry(0.45,16,0,Math.PI),glow('#ffd88a'),x,2.55,-3.9);
  P(B(1.04,0.08,0.1),wd,x,1.42,-3.87);P(B(0.08,1.2,0.1),wd,x-0.5,2.0,-3.87);P(B(0.08,1.2,0.1),wd,x+0.5,2.0,-3.87);P(B(0.04,1.1,0.06),wd,x,2.0,-3.86);P(B(0.9,0.04,0.06),wd,x,2.2,-3.86);
  for(let k=0;k<7;k++){const t=k/6*Math.PI;P(B(0.1,0.1,0.1),wd,x+Math.cos(t)*0.5,2.55+Math.sin(t)*0.5,-3.87)}});
const WINP=g.children.slice(_n0);
 /* sedir (pencerenin altında, sol duvar boyunca devam eder) */
 _n0=g.children.length; P(B(2.3,0.42,0.7),wd2,-1.5,0.21,-3.5);P(B(2.24,0.1,0.66),M('#8a1f2a',0.8),-1.5,0.47,-3.5);
 for(let i=0;i<3;i++){const c=P(B(0.66,0.5,0.16),M(i%2?'#a8322f':'#2c3e6b',0.85),-2.25+i*0.75,0.75,-3.78);c.rotation.x=0.12}
 const SEDP=g.children.slice(_n0);P(B(0.7,0.42,3.0),wd2,-2.55,0.21,-1.6);P(B(0.66,0.1,2.9),M('#8a1f2a',0.8),-2.55,0.47,-1.6);
 /* halı */
 const rug=ustTex((c,w,h)=>{c.fillStyle='#7a1a22';c.fillRect(0,0,w,h);c.strokeStyle='#d9b44a';c.lineWidth=8;c.strokeRect(10,10,w-20,h-20);c.strokeStyle='#1d2f5a';c.lineWidth=14;c.strokeRect(26,26,w-52,h-52);c.fillStyle='#d9b44a';c.beginPath();c.moveTo(w/2,h*0.25);c.lineTo(w*0.72,h/2);c.lineTo(w/2,h*0.75);c.lineTo(w*0.28,h/2);c.fill();c.fillStyle='#1d2f5a';c.beginPath();c.arc(w/2,h/2,16,0,Math.PI*2);c.fill()},256,160);
 const rg=put(g,new THREE.PlaneGeometry(2.6,1.7),new THREE.MeshStandardMaterial({map:rug,roughness:0.95}),0.1,0.03,-1.3);rg.rotation.x=-Math.PI/2;
 /* usta tezgâhı (BC'de, üstü Y'de) */
 _n0=g.children.length;P(B(2.4,0.08,1.2),wd,0,Y-0.04,BC.z);P(B(1.5,0.006,0.9),M('#2f4a33',0.9),0,Y-0.002,BC.z);
 [[-1.1,-0.5],[1.1,-0.5],[-1.1,0.5],[1.1,0.5]].forEach(([x,z])=>P(B(0.12,Y-0.08,0.12),wd2,x,(Y-0.08)/2,BC.z+z));
 P(B(2.3,0.12,0.04),gold,0,Y-0.12,BC.z+0.6);
 const TZP=g.children.slice(_n0).filter((o,i)=>i!==1),UMAT=g.children[_n0+1];
 /* seçkin vitrin (sağ duvar) */
 UVIT=new THREE.Group();UVIT.position.set(0.92,0,-3.62);g.add(UVIT);[[-0.83,1.15,0,0.05,2.3,0.5],[0.83,1.15,0,0.05,2.3,0.5],[0,2.28,0,1.7,0.06,0.5],[0,0.4,0,1.7,0.8,0.5]].forEach(([x,y,z,w,h,d])=>put(UVIT,B(w,h,d),wd,x,y,z));put(UVIT,B(1.6,2.0,0.03),M('#d9c49a',0.95),0,1.15,-0.2);
 [0.8,1.25,1.7,2.12].forEach(y=>put(UVIT,B(1.6,0.04,0.44),wd2,0,y-0.02,0.04));{const vl=new THREE.PointLight('#fff0c8',0.5,2.2);vl.position.set(0,1.9,0.15);UVIT.add(vl)}put(UVIT,B(0.08,2.3,0.04),gold,0.84,1.15,0.26);put(UVIT,B(0.08,2.3,0.04),gold,-0.84,1.15,0.26);put(UVIT,B(1.76,0.1,0.06),gold,0,2.32,0.26);
 const gl=put(UVIT,B(1.62,2.0,0.02),new THREE.MeshStandardMaterial({color:'#cfe8f0',transparent:true,opacity:0.16,roughness:0.1}),0,1.15,0.27);gl.castShadow=false;
 UVIT.userData.items=new THREE.Group();UVIT.add(UVIT.userData.items);
 /* avize */
 _n0=g.children.length;put(g,Cy(0.01,0.01,0.6,4),M('#3a2a1a'),0.1,3.0,0.2);put(g,Cy(0.35,0.2,0.08,12),gold,0.1,2.68,0.2);for(let i=0;i<8;i++){const t=i/8*Math.PI*2;put(g,new THREE.SphereGeometry(0.045,8,6),glow('#ffe9b0'),0.1+Math.cos(t)*0.33,2.74,0.2+Math.sin(t)*0.33)}
 const AVP=g.children.slice(_n0);const al=new THREE.PointLight('#ffcf8a',0.6,7);al.position.set(0.1,2.5,0.2);g.add(al);ustModels(g,WINP,SEDP,AVP,TZP,UMAT);
 /* aşağı inen merdiven ağzı (sol arka köşe) */
 UDOWN=new THREE.Group();UDOWN.position.set(-2.45,0,-3.3);g.add(UDOWN);put(UDOWN,B(0.9,0.02,1.1),M('#120a05',1),0,0.035,0);
 [[0,0.45,0.55,0.9,0.05,0.05],[0.45,0.45,0,0.05,0.05,1.1],[0.45,0.22,0.55,0.05,0.45,0.05],[0.45,0.22,-0.5,0.05,0.45,0.05]].forEach(([x,y,z,w,h,d])=>put(UDOWN,B(w,h,d),wd,x,y,z));
 for(let i=0;i<4;i++)put(UDOWN,B(0.86,0.03,0.2),wd2,0,0.0-i*0.12,-0.35+i*0.22);
 put(UDOWN,B(0.05,0.9,0.05),gold,0.45,0.45,0.55);g.remove(UDOWN);UDOWN=null}
/* alt katta yukarı çıkan merdiven */
function ustStairs(){if(USTR)return;USTR=new THREE.Group();USTR.position.set(-2.42,0,-3.42);S.add(USTR);const wd=M('#6a3d20',0.65),dk=M('#3a2213',0.7),br=M('#b8892f',0.35);
 put(USTR,Cy(0.05,0.05,3.3,10),dk,0,1.65,0);put(USTR,Cy(0.09,0.09,0.06,10),br,0,0.03,0);
 for(let i=0;i<12;i++){const a=-0.6+i*0.55,y=0.16+i*0.25,st=new THREE.Group();st.position.y=y;st.rotation.y=a;USTR.add(st);put(st,B(0.46,0.05,0.2),wd,0.26,0,0);put(st,Cy(0.012,0.012,0.6,6),br,0.48,0.3,0);put(st,B(0.06,0.06,0.2),dk,0.02,-0.01,0)}
 for(let i=0;i<12;i++){const a=-0.6+i*0.55;put(USTR,new THREE.SphereGeometry(0.022,8,6),M('#c9a23a',0.3),Math.cos(a)*0.48,0.16+i*0.25+0.6,-Math.sin(a)*0.48)}
 const sg=new THREE.Group();sg.position.set(0.32,1.35,0.42);USTR.add(sg);USTR.userData.sign=sg;ustMezz()}
/* dükkânın tavanı: koyu, sol arka köşede merdivenin yukarı çıktığı yuvarlak bir boşluk; içinden üst katın ışığı görünür */
function ustMezz(){const g=new THREE.Group();S.add(g);USTR.userData.mz=g;const cx=-2.42,cz=-3.42,y=3.4,hr=0.62;
 const sh=new THREE.Shape();sh.moveTo(-3.3,4.9);sh.lineTo(3.3,4.9);sh.lineTo(3.3,-4.3);sh.lineTo(-3.3,-4.3);sh.lineTo(-3.3,4.9);const ho=new THREE.Path();ho.absarc(cx,cz,hr,0,Math.PI*2,true);sh.holes.push(ho);
 const ce=new THREE.Mesh(new THREE.ShapeGeometry(sh,32),new THREE.MeshBasicMaterial({color:'#2a1c13',side:THREE.DoubleSide}));ce.rotation.x=Math.PI/2;ce.position.y=y;g.add(ce);
 const rim=new THREE.Mesh(new THREE.CylinderGeometry(hr,hr,0.22,32,1,true),new THREE.MeshBasicMaterial({color:'#7a4a22',side:THREE.BackSide}));rim.position.set(cx,y+0.11,cz);g.add(rim);
 const gl=new THREE.Mesh(new THREE.CircleGeometry(hr,32),new THREE.MeshBasicMaterial({color:'#d99a52'}));gl.rotation.x=Math.PI/2;gl.position.set(cx,y+0.22,cz);g.add(gl);
 const pl=new THREE.PointLight('#ffc878',0.3,2.4);pl.position.set(cx,y-0.3,cz);g.add(pl)}
function ustSign(){if(!USTR)return;const sg=USTR.userData.sign;sg.clear();const s=ustS(),c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.fillStyle='#5c3520';x.beginPath();x.roundRect?x.roundRect(4,4,248,88,14):x.rect(4,4,248,88);x.fill();x.strokeStyle='#c9a23a';x.lineWidth=5;x.stroke();x.fillStyle='#f6e7c4';x.font='bold 40px Georgia,serif';x.textAlign='center';x.fillText(s.open?'Üst kat':'Üst kat 🔒',128,62);const t=new THREE.CanvasTexture(c);put(sg,B(0.01,0.3,0.01),M('#3a2213'),0,0.2,0);const m=put(sg,new THREE.PlaneGeometry(0.5,0.19),new THREE.MeshBasicMaterial({map:t,transparent:true}),0,0,0.01);m.rotation.y=0.35}
/* kat değiştirme: kraft grubunu içeren kapsayıcıları değil, kardeşlerini gizle */
function hasCraft(o){let q=craft;while(q){if(q===o)return true;q=q.parent}return false}
function ustHide(o){if(o===craft||o===UGRP||!o.visible)return;if(hasCraft(o)){o.children.forEach(ustHide);return}o.visible=false;UHID.push(o)}
function ustSwap(on){if(on===UF)return;UF=on;document.body.classList.toggle('uf',on);if(on){ustBuild();UHID=[];S.children.forEach(c=>{if(c===UGRP||c===craft||c.isLight||c.isPoints||c.isLineSegments||!c.visible)return;const b=new THREE.Box3().setFromObject(c);if(b.isEmpty())return;const ct=b.getCenter(V(0,0,0));if(Math.abs(ct.x)<3.4&&ct.z>-4.5&&ct.z<4.9&&ct.y<5)ustHide(c)});UGRP.visible=true;ustVitSync();ustFigs()}
 else{UGRP.visible=false;UHID.forEach(c=>c.visible=true);UHID=[];Q.forEach(c=>{if(c.g&&!c.at&&c.hidden)c.g.visible=false})}
 R.shadowMap.needsUpdate=true}
function ustGo(on){if(switching||G.phase!=='idle'&&on){if(on)toast('Önce sıradaki müşteriyle ilgilen',1500);return}switching=true;sfx.swoosh();ui.fade.style.opacity=1;setTimeout(()=>{ustSwap(on);switching=false;ui.fade.style.opacity=0;refresh();if(on){const s=ustS();toast(`Seçkin atölye<br><small>${s.ord.length?s.ord.length+' koleksiyoner siparişi bekliyor':'Şaheser üret, seçkin vitrine koy'}</small>`,1800)}},350)}
function ustActs(){const s=ustS();return [UPZ?btn('Kaldığın yerden devam','g',ustResume):btn('Şaheser üret','l',ustFree),btn('Seçkin vitrin','l',ustVitSheet),btn('Koleksiyoner'+(s.ord.length?`<i class="abd">${s.ord.length}</i>`:''),'l',ustBoard)]}
/* kat geçiş butonu: yuvarlak, hep aynı yerde; altta yukarı ok, üstte aşağı ok */
const ARW=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d?'<path d="M12 5v14M6 13l6 6 6-6"/>':'<path d="M12 19V5M6 11l6-6 6 6"/>'}</svg>`;
function ustFlB(){if(TEMEL){const b=$('flB');if(b)b.style.display='none';return}let b=$('flB');const s=ustS(),pz=UF&&G.phase==='craft'&&K&&!K.dead&&!!G.step&&!K.res&&!switching&&ui.modal.classList.contains('hide'),vis=pz||view==='home'&&G.phase==='idle'&&!switching&&ui.modal.classList.contains('hide')&&((G.tier||1)>=UST.t||s.open);if(!b){b=document.createElement('button');b.id='flB';$('ui').appendChild(b);b.onclick=()=>{sfx.tap();if(UF&&G.phase==='craft'){ustPause();return}if(UF)ustGo(false);else if(ustS().open)ustGo(true);else ustUnlock()}}
 b.style.display=vis?'':'none';if(!vis)return;b.classList.toggle('cr',pz);const k=(pz?'p':UF?'d':'u')+(s.open?1:0)+(s.ord.length&&!UF?s.ord.length:0)+(UPZ?'z':'');if(b.dataset.k===k)return;b.dataset.k=k;b.classList.toggle('lk',!s.open);b.innerHTML=ARW(UF)+`<small>${pz?'Ara ver':UF?'Alt kat':'Üst kat'}</small>`+(UPZ&&!UF?'<i class="fbd fz">II</i>':'')+(!s.open?'<i class="flk">🔒</i>':s.ord.length&&!UF?`<i class="fbd">${s.ord.length}</i>`:'')}
setInterval(()=>{try{ustFlB()}catch(e){}},500);
function ustBtn(){const s=ustS();return btn((s.open?'Üst kat':'🔒 Üst kat')+(s.open&&s.ord.length?' · '+s.ord.length+' sipariş':''),s.open&&s.ord.length?'g':'l',()=>s.open?ustGo(true):ustUnlock())}
/* dokunma */
function ustTap(){if(TEMEL)return false;if(view!=='home'||G.phase==='craft'||switching)return false;if(UF){if(UDOWN&&ray.intersectObject(UDOWN,true)[0]){ustGo(false);return true}if(UVIT&&ray.intersectObject(UVIT,true)[0]){ustVitSheet();return true}if(UCOL.some(f=>ray.intersectObject(f.w,true)[0])){sfx.tap();ustBoard();return true}return false}
 if(USTR&&USTR.visible&&ray.intersectObject(USTR,true)[0]){const s=ustS();if(s.open)ustGo(true);else ustUnlock();return true}return false}
function ustUnlock(){const s=ustS(),tk=(G.tier||1)>=UST.t,gk=G.gold>=UST.g;
 openSheet('ust',`<h3>Üst kat · Seçkin atölye</h3><p>Sadece şaheserlerin yapıldığı ayrı bir atölye: bağlama, sedef kakma sandık, nargile, işlemeli tabanca, süslü kuş kafesi ve usturlap. Her şaheserin sonunda kalite kontrolü var. Koleksiyonerler yüksek fiyat öder, seçkin vitrinde yavaş ama değerli satış olur.</p>
 <div class="row"><div class="n">Kademe ${UST.t} (Pîr)<small>Şu an Kademe ${G.tier||1}</small></div><b>${tk?'✓':'🔒'}</b></div><div class="row"><div class="n">${UST.g.toLocaleString('tr-TR')} altın<small>Altının: ${G.gold.toLocaleString('tr-TR')}</small></div><b>${gk?'✓':'✗'}</b></div>
 <div style="text-align:center;margin-top:10px"><button class="btn g" id="ustB" ${tk&&gk?'':'disabled'}>Üst katı aç</button></div>`+closeBtn);wire();
 const b=$('ustB');if(b)b.onclick=()=>{if((G.tier||1)<UST.t||G.gold<UST.g)return;G.gold-=UST.g;s.open=1;s.nx=NOW()+20;ustSign();sfx.fan();sfx.coin();save();hud();show(ui.modal,false);modalMode=null;toast('Üst kat açıldı!<br>Merdivene dokunup çık',2200);setTimeout(()=>ustGo(true),900)}}
/* koleksiyoner siparişleri */
function ustNewOrder(){const s=ustS(),L=ustProds();if(!L.length)return;const p=pick(L),used=new Set(s.ord.map(o=>o.ad));const nm=pick(COLN.filter(n=>!used.has(n)))||pick(COLN);
 s.ord.push({id:Date.now()+Math.floor(Math.random()*999),pid:p.id,ad:nm,budget:Math.round(p.base*(1.2+Math.random()*0.4)*payM()/50)*50,end:NOW()+5400});if(!UF)setTimeout(()=>toast(`Koleksiyoner ${nm} üst kata geldi<br><small>${p.ad} istiyor</small>`,2200),400)}
function ustTick(){try{ustFigs()}catch(e){}const s=ustS();if(!s.open||!G.started)return;const n=NOW();
 /* oyun kapalıyken geçen süre: seçkin vitrin satışını yakala (en fazla 12 saat) */
 {const gap=Math.min(43200,n-(s.lt||n));s.lt=n;if(gap>60&&s.stock.length){const p=1-Math.exp(-gap/5400);let cnt=0,sum=0;s.stock=s.stock.filter(it=>{if(Math.random()<p){cnt++;sum+=it.price;return false}return true});
  if(cnt){G.gold+=sum;if(G.st){G.st.earned+=sum;G.st.sold+=cnt}setTimeout(()=>{sfx.cash&&sfx.cash();toast(`Sen yokken seçkin vitrinden ${cnt} şaheser satıldı<br><b>+${sum.toLocaleString('tr-TR')} altın</b>`,3200)},2500);ustVitSync();save();hud()}}}const before=s.ord.length;s.ord=s.ord.filter(o=>o.end>n);if(s.ord.length<before&&UF)toast('Bir koleksiyoner beklemekten vazgeçti',1600);
 if(s.ord.length<2&&n>=(s.nx||0)){ustNewOrder();s.nx=n+3000+Math.random()*1200;save();if(UF)refresh()}
 if(s.stock.length&&Math.random()<s.stock.length*10/5400){const i=Math.floor(Math.random()*s.stock.length),it=s.stock[i];s.stock.splice(i,1);G.gold+=it.price;if(G.st){G.st.earned+=it.price;G.st.sold++}sfx.cash&&sfx.cash();toast(`Seçkin vitrinden ${pr(it).ad} satıldı<br><b>+${it.price.toLocaleString('tr-TR')} altın</b>`,2400);ustVitSync();save();hud()}}
setInterval(()=>{try{ustTick()}catch(e){}},10000);
{const r0=R.render.bind(R);R.render=(s,c)=>{if(UF&&s===S){for(let i=0;i<UHID.length;i++)UHID[i].visible=false;for(let i=0;i<UCOL.length;i++)try{sitPose(UCOL[i])}catch(e){}}return r0(s,c)}}
setInterval(()=>{if(!UF)return;S.children.forEach(c=>{if(!c.visible||c===UGRP||c===craft||c.isLight||c.isPoints||c.isLineSegments||UHID.includes(c))return;const p=c.position;if(Math.abs(p.x)<3.4&&p.z>-4.5&&p.z<4.9&&p.y<5){let sk=false;c.traverse(o=>{if(o.isSkinnedMesh)sk=true});if(sk){c.visible=false;UHID.push(c)}}})},400);
const tLeft=o=>{const m=Math.max(0,Math.round((o.end-NOW())/60));return m>=60?Math.floor(m/60)+' sa '+(m%60)+' dk':m+' dk'};
const missOf=p=>Object.entries(p.need).filter(([k,n])=>k==='boya'?!anyPaint():(G.inv[k]||0)<n).map(([k,n])=>k==='boya'?'boya':MATS[k].ad+(n>1?' ×'+n:''));
function ustBoard(){const s=ustS();let h=`<h3>Koleksiyoner siparişleri</h3><p>Koleksiyonerler 4★ ve üstü şahesere bütçenin tamamını öder, 3★ ürünü %60'a alır. Yeni koleksiyoner yaklaşık saatte bir gelir.</p>`;
 h+=s.ord.length?s.ord.map(o=>{const p=PRODS.find(x=>x.id===o.pid),ms=missOf(p);return `<div class="row"><img class="ic" src="${ICON[p.id]}" alt=""><div class="n">${o.ad} · ${p.ad}<small>Bütçe <b>${o.budget.toLocaleString('tr-TR')} altın</b> · ${tLeft(o)} kaldı · ${p.steps.length} adım</small>${ms.length?`<small class="no">Eksik: ${ms.join(', ')}</small>`:''}</div><button class="btn g" data-uo="${o.id}" ${ms.length?'disabled':''}>Yap</button></div>`}).join(''):`<p class="dem">Şu an bekleyen koleksiyoner yok. Sıradaki ${Math.max(1,Math.round(((s.nx||0)-NOW())/60))} dk içinde gelir.</p>`;
 openSheet('ustord',h+closeBtn);wire();ui.sheet.querySelectorAll('[data-uo]').forEach(b=>b.onclick=()=>{const o=s.ord.find(x=>String(x.id)===b.dataset.uo);if(!o)return;const p=PRODS.find(x=>x.id===o.pid);ustStart(p,o)})}
function ustFree(){const L=ustProds();const h='<h3>Şaheser üret</h3><p>Seçkin vitrine koy; vitrin yavaş satar ama iyi fiyat alır.</p>'+L.map(p=>{const ms=missOf(p);return `<div class="row"><img class="ic" src="${ICON[p.id]}" alt=""><div class="n">${p.ad}<small>${ms.length?'<span class="no">Eksik: '+ms.join(', ')+'</span>':'Malzemeler tamam · '+p.steps.length+' adım'}</small></div><button class="btn" data-uf="${p.id}" ${ms.length?'disabled':''}>Üret</button></div>`}).join('');
 openSheet('ustfree',h+closeBtn);wire();ui.sheet.querySelectorAll('[data-uf]').forEach(b=>b.onclick=()=>ustStart(PRODS.find(x=>x.id===b.dataset.uf),null))}
function ustStart(p,o){if(UPZ){toast('Önce yarım kalan şaheseri bitir',1500);return}if(!p||!hasNeed(p)||G.phase!=='idle')return;const s=ustS();if(!o&&s.stock.length>=UST.vcap&&(G.store||[]).length>=stoCap()){toast('Seçkin vitrin ve depo rafı dolu',1600);return}show(ui.modal,false);modalMode=null;G.order={p,color:null,style:null,budget:o?o.budget:p.base,free:true,ust:1,coll:o?o.id:null};startCraft()}
/* kraft bitince (serbest üretim yolundan) */
function ustResult(){G.phase='result';refresh();const it=K.res.item,o=G.order,s=ustS(),co=o.coll&&s.ord.find(x=>x.id===o.coll),pct=v=>'%'+Math.round(v*100);sfx.good();
 it.price=Math.round(itemVal(it)*1.1/10)*10;const ok=co&&it.stars>=4,low=co&&it.stars===3?Math.round(co.budget*0.6/10)*10:0,pay=co?Math.round(co.budget*(it.stars>=5?1:0.85)*(it.mq?1.25:1)/10)*10:0;K.res.ustPay=ok?pay:0;
 tip(null);openSheet('result',`<h3>${pr(it).ad} hazır</h3>${it.mq?'<div class="mqB">✨ Usta işi! ✨</div>':''}`+resSum(it.stars)+
 (co?(ok?`<div class="rtot"><span>${co.ad} ödüyor</span><b>${pay.toLocaleString('tr-TR')} altın</b></div>`:`<div class="uxF">${co.ad} tam ödeme için en az 4★ istiyor${low?`<br><small>3★ ürünü bütçenin %60'ına (<b>${low.toLocaleString('tr-TR')} altın</b>) alabilir ya da ürünü vitrine koyup siparişi açık bırakabilirsin</small>`:'<br><small>Ürün seçkin vitrine konur, sipariş açık kalır</small>'}</div>`):`<div class="rtot"><span>Seçkin vitrin fiyatı</span><b>${it.price.toLocaleString('tr-TR')} altın</b></div>`)+
 `<div style="text-align:center;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${low?'<button class="btn g" id="ustLow">Koleksiyonere ver</button>':''}<button class="btn ${low?'l':'g'}" id="ustOk">${ok?'Koleksiyonere teslim et':'Seçkin vitrine koy'}</button></div>`);$('ustOk').onclick=()=>ustDone(ok,co);if(low)$('ustLow').onclick=()=>{K.res.ustPay=low;ustDone(true,co)}}
function ustDone(ok,co){show(ui.modal,false);modalMode=null;const it=K.res.item,s=ustS(),w=K.work,g=K.model.g;
 if(ok){const pay=K.res.ustPay;G.gold+=pay;G.st.earned+=pay;G.st.deliv++;chDeliv();G.rep+=it.stars>=5?8:it.stars>=4?5:2;s.ord=s.ord.filter(x=>x!==co);G.st.ckol=(G.st.ckol||0)+1;sfx.cash();setTimeout(()=>gemRoll(GEM_P.bes,'Koleksiyoner elmas hediye etti!'),1500);toast(`+${pay.toLocaleString('tr-TR')} altın · +${it.stars>=5?8:it.stars>=4?5:2} itibar`,2000)}
 else if(s.stock.length<UST.vcap){s.stock.push(it);toast('Seçkin vitrine kondu',1400)}else{(G.store=G.store||[]).push(it);storeSync();toast('Seçkin vitrin dolu, ürün depo rafına kondu',1800)}
 if(it.stars>=3){const e=G.cat[it.pid]||(G.cat[it.pid]={n:0,best:0});e.n++;e.best=Math.max(e.best,it.stars)}
 tween(0.3,k=>g.scale.setScalar(Math.max(0.01,0.8*(1-k))),()=>craft.remove(w));G.phase='idle';G.order=null;ustVitSync();levelUp();save();refresh()}
/* seçkin vitrin */
function ustVitSync(){if(!UVIT)return;const ig=UVIT.userData.items;ig.clear();ustS().stock.forEach((it,i)=>{const p=pr(it);if(!p)return;try{const m0=p.build(it.col?paintOf(it.col).hex:p.sheet).g,m=new THREE.Group();m.add(m0);let b=new THREE.Box3().setFromObject(m0),z=b.getSize(V(0,0,0));if(p.vrot)m0.rotation.set(p.vrot[0],p.vrot[1],p.vrot[2]);else if(z.y<0.35*Math.max(z.x,z.z)){m0.rotation.x=z.z>z.x?-1.25:0;if(z.x>=z.z){m0.rotation.x=-1.25;m0.rotation.z=0}}m0.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(m0);z=b.getSize(V(0,0,0));const k=Math.min(UVW/Math.max(z.x,0.01),UVH/Math.max(z.y,0.01),0.34/Math.max(z.z,0.01));m.scale.setScalar(k);m0.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);{const q=UVP[i]||UVP[0];m.position.set(q[0],q[1],0.02)};ig.add(m)}catch(e){}});R.shadowMap.needsUpdate=true}
function ustVitSheet(){const s=ustS();let h=`<h3>Seçkin vitrin <small>${s.stock.length}/${UST.vcap}</small></h3><p>Buradaki şaheserler kendiliğinden, ortalama 1–1,5 saatte bir satılır.</p>`;
 h+=s.stock.length?s.stock.map((it,i)=>`<div class="row"><img class="ic" src="${ICON[it.pid]}" alt=""><div class="n">${pr(it).ad}<small>${desc(it)} · ${'★'.repeat(it.stars)} · ${it.price.toLocaleString('tr-TR')} altın</small></div><button class="btn l" data-us="${i}">Depoya al</button></div>`).join(''):'<p class="dem">Vitrin boş. "Şaheser üret" ile doldur.</p>';
 openSheet('ustvit',h+closeBtn);wire();ui.sheet.querySelectorAll('[data-us]').forEach(b=>b.onclick=()=>{const it=s.stock.splice(+b.dataset.us,1)[0];if(it){(G.store=G.store||[]).push(it);storeSync()}ustVitSync();save();ustVitSheet()})}
/* başlangıç */
setTimeout(()=>{try{ustStairs();ustSign();ustS()}catch(e){}},300);

/* koleksiyoner figürleri: bekleyen her sipariş için üst katta bir koleksiyoner (Takım elbiseli / Maceracı) durur; dokununca sipariş listesi açılır */
let UCOL=[];const UCSL=[[-1.42,-3.36,0.15],[-0.64,-3.36,-0.1]];
function ustFigs(){const s=ustS(),want=UF&&s.open?s.ord.slice(0,2):[];
 UCOL=UCOL.filter(f=>{if(want.some(o=>o.id===f.id))return true;UGRP.remove(f.w);const i=MIX.indexOf(f.mx);if(i>=0)MIX.splice(i,1);return false});
 ustKing();const src=['m_Suit','c_advent'].map(n=>CHR.find(g=>g.nm===n)).concat(UKING?[UKING]:[]).filter(Boolean);if(!src.length||!THREE.SkeletonUtils)return;
 want.forEach(o=>{if(UCOL.some(f=>f.id===o.id))return;const used=UCOL.map(f=>f.slot),slot=[0,1].find(k=>!used.includes(k));if(slot==null)return;
  const fr=src.filter(x=>!UCOL.some(f=>f.src===x));if(!fr.length)return;const g=fr[o.id%fr.length],m=THREE.SkeletonUtils.clone(g.scene),w=new THREE.Group(),sc=1.72/g.h;m.scale.multiplyScalar(sc);m.position.y=-g.y0*sc;if(Math.abs(g.cx||0)>0.3||Math.abs(g.cz||0)>0.3){m.position.x=-g.cx*sc;m.position.z=-g.cz*sc}
  m.traverse(q=>{if(q.isMesh){q.frustumCulled=false;q.castShadow=true}});w.add(m);const L=UCSL[slot];w.position.set(L[0],0,L[1]);w.rotation.y=L[2];UGRP.add(w);
  const mx=new THREE.AnimationMixer(m),cl=g.animations.find(c=>c.name==='idle')||g.animations[0];if(cl){const a=mx.clipAction(cl);a.time=Math.random()*cl.duration;a.play()}MIX.push(mx);
  const F={id:o.id,slot,src:g,w,mx,m,ry:L[2]};sitInit(F);UCOL.push(F);w.scale.setScalar(0.01);tween(0.45,k=>w.scale.setScalar(Math.max(0.01,1-Math.pow(1-k,3))))})}
let UKING=null,UKL=false;function ustKing(){if(UKL||!THREE.GLTFLoader)return;UKL=true;new THREE.GLTFLoader().load(AU('models/m_King.glb'),g=>{g.nm='m_King';prepModel(g.scene);{const hsl={};g.scene.traverse(q=>{if(!q.isMesh)return;(Array.isArray(q.material)?q.material:[q.material]).forEach(m=>{if(!m||!m.color||m.userData.sat)return;m.userData.sat=1;m.color.getHSL(hsl);m.color.setHSL(hsl.h,Math.min(1,hsl.s*1.6+0.08),hsl.l*0.92);if(m.metalness>0.5)m.metalness=0.45})})}const bb=new THREE.Box3().setFromObject(g.scene);g.h=bb.max.y-bb.min.y;g.y0=bb.min.y;g.cx=(bb.min.x+bb.max.x)/2;g.cz=(bb.min.z+bb.max.z)/2;UKING=g;try{ustFigs()}catch(e){}},undefined,()=>{})}
/* oturma: modellerde oturma animasyonu yok; aynı iskelet adlarını (UpperLeg/LowerLeg/Foot) kullanan her karakterde
   bacak kemikleri her karede dünya yönüne göre çevrilir (uyluk öne, baldır aşağı) ve figür sedire indirilir */
const _sa=new THREE.Vector3(),_sb=new THREE.Vector3(),_sq=new THREE.Quaternion(),_sw=new THREE.Quaternion(),_sp=new THREE.Quaternion();
function sitBone(m,re){let r=null;m.traverse(o=>{if(!r&&o.isBone&&re.test(o.name))r=o});return r}
function sitAim(b,dir){b.getWorldQuaternion(_sw);_sb.set(0,1,0).applyQuaternion(_sw).normalize();_sq.setFromUnitVectors(_sb,dir);_sw.premultiply(_sq);b.parent.getWorldQuaternion(_sp);b.quaternion.copy(_sp.invert().multiply(_sw));b.updateMatrixWorld(true)}
function sitInit(F){const m=F.m,L={};['L','R'].forEach(k=>{L[k]={u:sitBone(m,new RegExp('^UpperLeg\\.?'+k+'$')),l:sitBone(m,new RegExp('^LowerLeg\\.?'+k+'$')),f:sitBone(m,new RegExp('^Foot\\.?'+k+'$'))}});
 if(!L.L.u||!L.L.l||!L.L.f||!L.R.u||!L.R.l||!L.R.f)return;F.w.updateMatrixWorld(true);['L','R'].forEach(k=>{const g=L[k];g.l.getWorldPosition(_sa);g.f.getWorldPosition(_sb);g.len=_sa.distanceTo(_sb)});
 F.legs=L;L.L.u.getWorldPosition(_sa);F.hip=_sa.y-F.w.position.y;F.w.position.y=USEAT+0.08-F.hip;sitPose(F)}
/* ayak kemiği bacak zincirinin çocuğu değil (IK hedefi), bu yüzden baldırın ucuna ayrıca taşınır */
function sitPose(F){if(!F.legs||!F.w.parent)return;F.w.updateMatrixWorld(true);const s=Math.sin(F.ry),c=Math.cos(F.ry);
 ['L','R'].forEach((k,i)=>{const g=F.legs[k],sp=(i?-1:1)*0.1,th=new THREE.Vector3(s+c*sp,-0.06,c-s*sp).normalize(),sh=new THREE.Vector3(s*0.12,-1,c*0.12).normalize();sitAim(g.u,th);sitAim(g.l,sh);
  if(g.f.parent!==g.l){g.l.getWorldPosition(_sa);_sa.addScaledVector(sh,g.len);g.f.parent.worldToLocal(_sa);g.f.position.copy(_sa);g.f.updateMatrixWorld(true)}})}
/* usta tezgâhı: masa modeli tezgâh ölçüsüne (üstü Y'de, 2,4 × 1,2) gerilir, ahşap/ferforje renge boyanır */
function ustDesk(g,TZP,UMAT){glb('m_utezg',src=>{const m=src.scene.clone(),w=new THREE.Group();m.rotation.y=-Math.PI/2;w.add(m);m.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(m),z=b.getSize(V(0,0,0));
 m.scale.set(1.2/z.z,Y/z.y,2.4/z.x);m.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(m);m.position.set(-(b.min.x+b.max.x)/2,-b.min.y-0.004,-(b.min.z+b.max.z)/2);w.position.set(0,0,BC.z);g.add(w);
 m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;const ms=Array.isArray(o.material)?o.material:[o.material];o.material=ms.map(q=>/Wood/.test(q.name)?M('#5a321b',0.6):/Gray/.test(q.name)?M('#7a5a2a',0.5):M('#2b2420',0.55));if(o.material.length===1)o.material=o.material[0]}});TZP.forEach(o=>o.visible=false);
 /* L tablası ürünleri taşırıyordu: modelin tablası gizlenir, yerine tezgâhı tam kaplayan geniş ahşap tabla konur */
 m.traverse(o=>{if(o.isMesh){o.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(o);if(bb.max.y>Y-0.06&&bb.max.y-bb.min.y<0.12)o.visible=false}});
 const tw=M('#5a321b',0.6),tp=put(g,B(2.6,0.06,1.3),tw,0,Y-0.034,BC.z);tp.castShadow=tp.receiveShadow=true;put(g,B(2.64,0.025,1.34),M('#3e2213',0.6),0,Y-0.07,BC.z);
 if(UMAT){UMAT.scale.set(2.3/1.5,1,1.1/0.9);UMAT.position.set(0,Y-0.0025,BC.z)}})}
/* üst kat oda modelleri: yüklenince yerlerindeki basit parçalar gizlenir */
let USEAT=0.52,UVP=[[-0.4,1.25],[0.4,1.25],[-0.4,1.7],[0.4,1.7],[-0.4,2.12],[0.4,2.12]],UVW=0.6,UVH=0.38;
function ustModels(g,WINP,SEDP,AVP,TZP,UMAT){const hide=a=>a.forEach(o=>o.visible=false);ustDesk(g,TZP,UMAT);
 {const old=UVIT.children.filter(o=>o!==UVIT.userData.items&&!o.isLight);place('m_vitrin',{par:UVIT,h:2.6,x:-0.47,y:0,z:-0.02,cb:w=>{w.traverse(o=>{if(o.isMesh){o.material=o.material.clone();if(o.material.transparent){o.material.color.set('#dfeef2');o.material.opacity=0.22;o.material.depthWrite=false;o.castShadow=false}else if(/_1$/.test(o.material.name))o.material.color.set('#2a1a10');else o.material.color.set('#5a321b')}});hide(old);UVP=[[-0.47,1.34],[0.47,1.34],[-0.47,0.71],[0.47,0.71],[-0.47,1.97],[0.47,1.97]];UVW=0.64;UVH=0.5;ustVitSync()}});place('m_vitrin',{par:UVIT,h:2.6,x:0.47,y:0,z:-0.02,cb:w=>{w.traverse(o=>{if(o.isMesh){o.material=o.material.clone();if(o.material.transparent){o.material.color.set('#dfeef2');o.material.opacity=0.22;o.material.depthWrite=false;o.castShadow=false}else if(/_1$/.test(o.material.name))o.material.color.set('#2a1a10');else o.material.color.set('#5a321b')}});}})}
 place('m_uwin',{par:g,h:1.62,x:-1.3,y:1.36,z:-3.78,cb:w=>{w.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];o.material=ms.map(m=>/Windows/.test(m.name)?glow('#ffe6a8'):(m=m.clone(),/Wood/.test(m.name)&&m.color.set(/Light/.test(m.name)?'#6b3c1f':'#4a2a16'),/Stone/.test(m.name)&&m.color.set('#cbb894'),m));if(o.material.length===1)o.material=o.material[0]}});hide(WINP)}});
 place('m_sedir',{par:g,w:2.3,x:-1.5,y:0,z:-3.52,cb:w=>{w.updateMatrixWorld(true);const rc=new THREE.Raycaster(V(-1.5,3,-3.4),V(0,-1,0));rc.camera=cam;const h=rc.intersectObject(w,true)[0];if(h)USEAT=h.point.y;w.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];o.material=ms.map((m,i)=>{m=m.clone();m.color.set(i?'#5a1a1e':'#7e2228');m.roughness=0.8;return m});if(o.material.length===1)o.material=o.material[0]}});hide(SEDP);UCOL.forEach(f=>{if(f.legs)f.w.position.y=USEAT+0.08-f.hip})}});
 place('m_avize',{par:g,h:0.95,x:0.1,y:2.44,z:-0.4,cb:w=>{w.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];o.material=ms.map(m=>/FFEB3B/i.test(m.name)?glow('#ffd36a'):/DD9944/i.test(m.name)?M('#b8862c',0.35):/FFFFFF/i.test(m.name)?M('#f3ead8',0.6):m);if(o.material.length===1)o.material=o.material[0];o.castShadow=false}});hide(AVP)}})}
/* şaheser molası: üst kattaki kraft o adımın başına geri sarılıp bekletilir; alt katta müşteriyle ilgilenip dönünce devam edilir */
let UPZ=null;
function ustPause(){if(!UF||G.phase!=='craft'||!K||K.dead||!G.step||K.res||switching)return;hookClear();try{toolUp&&toolUp()}catch(e){}try{if(typeof TOOL!=='undefined'&&TOOL)TOOL.visible=false}catch(e){}
 K.drag=null;K.holding=false;K.rubbing=false;if(K.dot)K.dot.live=false;if(K.kids0)K.work.children.slice().forEach(c=>{if(!K.kids0.has(c))K.work.remove(c)});if(K.parts0)K.parts=K.parts0;K.pstep=-1;K.sheet=null;K.camSh=0;K.liftOn=0;
 UPZ={K,order:G.order};G.ustPz={pid:K.p.id};tip(null);craft.remove(K.work);G.step=null;K=null;G.order=null;G.phase='idle';actions([]);ui.act.innerHTML='';Q.forEach(c=>c.g.visible=true);view='home';sway=1;moveCam(VIEWS.home,0.5);save();refresh();
 setTimeout(()=>{ustGo(false);setTimeout(()=>toast('Şaheser beklemede<br><small>Üst kata çıkınca kaldığın adımdan devam edersin</small>',2200),500)},250)}
function ustResume(){if(!UPZ||!UF||G.phase!=='idle'||switching)return;const z=UPZ;UPZ=null;G.ustPz=null;K=z.K;G.order=z.order;craft.add(K.work);G.phase='craft';say(null);G.bubOn=false;actions([]);view='bench';sway=0;refresh();moveCam(VIEWS.bench,0.9,()=>{if(!K||K.dead)return;K.si-=1;nextStep()})}

/* ---------- ortam sesleri ---------- */
function vox(pts,type,vol,delay,lp){const a=AC;if(!a||!G.snd||document.hidden)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain(),d=pts[pts.length-1][0];o.type=type||'sine';o.frequency.setValueAtTime(pts[0][1],t);pts.slice(1).forEach(([q,f])=>o.frequency.linearRampToValueAtTime(f,t+q));g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(0.06,d*0.25));g.gain.setValueAtTime(vol,t+d*0.7);g.gain.exponentialRampToValueAtTime(0.0001,t+d);let n=o;if(lp){const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f);n=f}n.connect(g);g.connect(BUS('a'));o.start(t);o.stop(t+d+0.05)}
const vib8=(f0,f1,d,r,dep)=>{const P=[];for(let i=0;i<=24;i++){const q=i/24*d;P.push([q,f0+(f1-f0)*i/24+Math.sin(q*r*Math.PI*2)*dep])}return P};
const ANS={
 moo:()=>{vox([[0,135],[0.18,150],[0.9,118],[1.25,100]],'sawtooth',0.03,0,520);vox([[0,270],[0.18,300],[0.9,236],[1.25,200]],'triangle',0.008,0,900)},
 rooster:()=>vox([[0,480],[0.12,820],[0.3,860],[0.45,980],[0.8,900],[1.05,560]],'sawtooth',0.014,0,2000),
 hen:()=>{const n=3+Math.floor(Math.random()*3);for(let i=0;i<n;i++)vox([[0,640],[0.04,900],[0.09,600]],'square',0.006,i*0.14+Math.random()*0.04,1600)},
 horse:()=>vox(vib8(1150,560,1.1,11,90),'sawtooth',0.012,0,2400),
 sheep:()=>vox(vib8(390,340,0.75,7,28),'sawtooth',0.014,0,1300),
 bird:()=>{const b=2400+Math.random()*1600,n=2+Math.floor(Math.random()*4),k=Math.random();for(let i=0;i<n;i++){const d=i*(0.11+k*0.08);if(k<0.4)vox([[0,b],[0.05,b*1.35],[0.09,b*1.1]],'sine',0.011,d);else if(k<0.75)vox([[0,b*1.3],[0.07,b*0.85]],'sine',0.01,d);else vox([[0,b],[0.03,b*1.2],[0.06,b],[0.09,b*1.25]],'sine',0.009,d)}},
 hammer:()=>{tone(1900+Math.random()*200,0.14,'triangle',0.02);tone(3100,0.08,'sine',0.009);noise(0.05,0.025,900,1)},
 spin:()=>{noise(0.5,0.008,380,2.5);for(let i=0;i<4;i++)tone(260,0.025,'square',0.004,null,i*0.12)},
 boil:()=>{const n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++){const f=180+Math.random()*320;tone(f,0.07,'sine',0.018,f*1.8,i*0.09+Math.random()*0.05)}},
 slosh:()=>noise(0.45,0.012,520,1,0,280),
 press:()=>vox([[0,150],[0.35,118]],'sawtooth',0.008,0,500),
 saw:()=>{noise(0.22,0.018,2400,1.5);noise(0.22,0.016,2000,1.5,0.28)},
 wheel:()=>noise(0.9,0.008,240,3),
 loom:()=>{noise(0.05,0.03,1300,2);noise(0.05,0.025,1100,2,0.3)}};
function voice(d,f0,vol,delay){const a=AC;if(!a||!G.snd||document.hidden)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),f1=a.createBiquadFilter(),f2=a.createBiquadFilter(),g1=a.createGain(),g2=a.createGain(),g=a.createGain();o.type='sawtooth';f1.type=f2.type='bandpass';f1.Q.value=6;f2.Q.value=8;g2.gain.value=0.5;
 const VW=[[730,1090],[270,2290],[530,1840],[570,840],[440,1020],[300,870],[660,1700]];let q=0;o.frequency.setValueAtTime(f0,t);g.gain.setValueAtTime(0.0001,t);while(q<d){const sy=0.12+Math.random()*0.16,v=pick(VW),pf=f0*(0.9+Math.random()*0.25);o.frequency.linearRampToValueAtTime(pf,t+q+sy*0.5);f1.frequency.setValueAtTime(v[0],t+q);f2.frequency.setValueAtTime(v[1],t+q);g.gain.linearRampToValueAtTime(vol,t+q+sy*0.35);g.gain.linearRampToValueAtTime(vol*0.15,t+q+sy*0.95);q+=sy+(Math.random()<0.15?0.18:0)}
 g.gain.linearRampToValueAtTime(0.0001,t+q+0.1);o.connect(f1);o.connect(f2);f1.connect(g1);f2.connect(g2);g1.connect(g);g2.connect(g);g.connect(BUS('a'));o.start(t);o.stop(t+q+0.2)}
ANS.crowd=()=>{const n=2+Math.floor(Math.random()*2);for(let i=0;i<n;i++){const m=Math.random()<0.55;voice(0.9+Math.random()*1.6,m?95+Math.random()*45:175+Math.random()*60,0.05,i*0.5+Math.random()*0.6)}};
ANS.call=()=>voice(1.2+Math.random()*0.6,130+Math.random()*30,0.07,0);
{const FN={moo:'inek',rooster:'horoz',hen:'tavuk',horse:'at',sheep:'koyun',hammer:'ors_cekic',spin:'cikrik',boil:'kaynama',slosh:'fici',press:'pres',saw:'testere_tezgah',wheel:'comlek_carki',loom:'dokuma',call:'satici'},VL={crowd:0.25,call:0.2,moo:0.3,horse:0.3,rooster:0.25};Object.keys(FN).forEach(k=>{const f=ANS[k];ANS[k]=()=>{const n=FN[k],c=Object.keys(SB).filter(x=>x===n||x.startsWith(n+'_'));if(c.length&&AC){ambPlay(pick(c),VL[k]||0.35);return}if(!SB.kus||k!=='bird')f()}})}
const STF={ors:'ors_cekic',cikrik:'cikrik',kazan:'kaynama',fici:'fici',pres:'pres',testere:'testere_tezgah',cark:'comlek_carki',dokuma:'dokuma'};
const STSND={ors:['hammer',1.4],cikrik:['spin',0.9],kazan:['boil',0.7],fici:['slosh',2.6],pres:['press',2.8],testere:['saw',1.8],cark:['wheel',1.1],dokuma:['loom',1.5]};
const AMT={};function ambTick(dt){AMBF=true;try{ambTick0(dt)}finally{AMBF=false}}
function ambTick0(dt){if(!AC||!G.snd||document.hidden||G.phase==='craft'||G.phase==='result'||switching)return;
 if(view==='islik'){ST.forEach(s=>{const d=STSND[s.id];if(!d||!s.jobs||!s.jobs.length||s.ready)return;AMT[s.id]=(AMT[s.id]||Math.random()*d[1])-dt;if(AMT[s.id]<=0){const fb=SB[STF[s.id]];AMT[s.id]=Math.max(d[1],fb?fb.duration+0.4:0)*(0.75+Math.random()*0.5);ANS[d[0]]()}})}
 else if(view==='pazar'){if(SB.kalabalik)return;AMT.p=(AMT.p==null?1:AMT.p)-dt;if(AMT.p>0)return;AMT.p=1.6+Math.random()*2.2;ANS[Math.random()<0.85?'crowd':'call']()}
 else if(view==='bahce'){const z=Math.round((camCur.l.x+ZM.px-OB)/11);AMT.b=(AMT.b==null?2:AMT.b)-dt;if(AMT.b>0)return;
  if(z<0){AMT.b=4+Math.random()*6;const L=['moo','moo','hen','hen','rooster','horse','sheep'];if(gOpen('Paşa')&&SB.kopek)L.push('dog');const k=pick(L);if(k==='dog')ambPlay('kopek',0.3);else ANS[k]()}else{AMT.b=(z>0?1.5:4)+Math.random()*4;if(!SB.kus)ANS.bird()}}
 else if(view==='home'&&SB.kedi){AMT.k=(AMT.k==null?20+Math.random()*30:AMT.k)-dt;if(AMT.k<=0){AMT.k=45+Math.random()*60;ambPlay('kedi',0.3)}}}
function vib(p){if(G.vib===false||!navigator.vibrate)return;try{navigator.vibrate(p)}catch(e){}}

/* ---------- bildirim, servis çalışanı, sen yokken ---------- */
let SWR=null;try{if(!TEMEL&&'serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.host))navigator.serviceWorker.register('sw.js').then(r=>SWR=r).catch(()=>{})}catch(e){}
function notify(t,b){try{if(pdev()||!G.notif||!document.hidden||typeof Notification==='undefined'||Notification.permission!=='granted')return;if(SWR&&SWR.showNotification)SWR.showNotification(t,{body:b,icon:'icon-512.png',tag:'arasta-'+t});else new Notification(t,{body:b,icon:'icon-512.png'})}catch(e){}}
function notifToggle(){if(G.notif){G.notif=false;save();renderMenu();return}if(typeof Notification==='undefined'){toast('Bu tarayıcı bildirim desteklemiyor.<br>iPhone\'da oyunu ana ekrana ekleyip oradan aç.',2600);return}Notification.requestPermission().then(async p=>{G.notif=p==='granted';if(!G.notif){toast('Bildirim izni verilmedi',1600);save();renderMenu();return}const ok=await pushSub();toast(ok?'Bildirimler açık<br><small>Oyun kapalıyken de gelir</small>':'Bildirim açık (yalnızca oyun açıkken)',2200);save();renderMenu()})}
function awaySummary(){const A=G.away;if(!A||A.secs<120)return;const L=[];if(A.jobs)L.push(`Atölyede <b>${A.jobs}</b> üretim tamamlandı${G.cirak?' (çırak topladı)':''}`);if(A.plots)L.push(`<b>${A.plots}</b> tarla hasada hazır${G.trak?' (çiftçi hallediyor)':''}`);if(A.kervan)L.push(`Kervan döndü: <b>+${A.kervan}</b> altın`);if(A.coll)L.push(`Bahçede <b>${A.coll}</b> malzeme yeniden çıktı`);if(A.deliv)L.push(`Tedarikçi siparişin geldi`);
 if(!L.length)return;openSheet('away',`<h3>Sen yokken (${fmtT(A.secs)})</h3>`+L.map(l=>`<div class="row"><div class="n">${l}</div></div>`).join('')+closeBtn);wire();G.away=null}

const VAPID='BIAsbbWc0305EXp_j5vBzKjYVUzbh5Pgak7tYDn6tDrKtG1o_Qa8r4aR0Ju1_S0gAvwPt2ZaJ1Du_1I4txvSmxA';
const pdev=()=>{try{return localStorage.getItem('arasta-pdev')}catch(e){return null}};
function b64u(s){const p='='.repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...b].map(c=>c.charCodeAt(0)))}
let pushErr='';async function pushSub(){try{if(!('serviceWorker' in navigator)||!('PushManager' in window)){pushErr='Bu tarayıcı push desteklemiyor (ana ekrandan açtığından emin ol)';return false}if(!SWR){try{SWR=await navigator.serviceWorker.register('sw.js')}catch(e){pushErr='Servis çalışanı kurulamadı';return false}}const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID)});const id=await rpc('arasta_push_reg',{p_sub:sub.toJSON(),p_dev:pdev()});if(id){localStorage.setItem('arasta-pdev',id);pshH='';pushErr='';pushSync(true);return true}pushErr='Sunucu kaydı başarısız'}catch(e){pushErr=(e&&e.message)||String(e)}return false}
function pushItems(){const L=[],now=NOW();ST.forEach(s=>s.jobs.forEach(j=>{if(j.end>now)L.push({at:j.end,t:'Atölye',b:`${s.ad}: ${Object.keys(j.r.out).map(k=>MATS[k].ad).join(', ')} hazır`})}));
 PL.forEach(o=>{if(o.own&&o.seed&&o.w&&o.end>now&&!G.trak)L.push({at:o.end,t:'Bahçe',b:`${MATS[CROPS[o.seed].out].ad} hasada hazır`})});
 if(G.kervan&&G.kervan.trip&&G.kervan.trip.end>now)L.push({at:G.kervan.trip.end,t:'Kervan döndü',b:`${G.kervan.trip.dest} seferinden +${G.kervan.trip.gold} altın`});
 (G.deliv||[]).forEach(d=>{if(d.end>now)L.push({at:d.end,t:'Tedarikçi',b:'Siparişin geldi'})});
 ((G.ext&&G.ext.act)||[]).forEach(a=>{const p=PRODS.find(x=>x.id===a.pid);if(a.due-3600>now)L.push({at:a.due-3600,t:'Özel sipariş',b:`${a.from}: ${p?p.ad:''} için son 1 saat`})});
 L.sort((a,b)=>a.at-b.at);const out=[];L.forEach(x=>{const pr=out[out.length-1];if(pr&&pr.t===x.t&&Math.abs(pr.at-x.at)<60){if(!/ ve daha/.test(pr.b))pr.b+=' ve daha fazlası';}else out.push(x)});return out.slice(0,30).map(x=>({at:Math.round(x.at),t:x.t,b:x.b}))}
let pshH='',pshT=0;function pushSync(force,ka){if(!force&&!ka&&Date.now()-pshT<10000)return;const d=pdev();if(!d||!G.notif)return;pshT=Date.now();const it=pushItems(),h=JSON.stringify(it);if(!force&&h===pshH)return;pshH=h;rpc('arasta_push_set',{p_dev:d,p_items:it},ka).then(n=>{if(n===-1){localStorage.removeItem('arasta-pdev');pushSub()}}).catch(()=>{pshH=''})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pushSync(false,true)});

/* ---------- kullanıcı adı + şifre ---------- */
const acctLoc=()=>{try{return JSON.parse(localStorage.getItem('arasta-acct')||'null')}catch(e){return null}};
const ACM={bad_name:'Kullanıcı adı 3-20 karakter olmalı (harf, rakam, _ .)',bad_pin:'Şifre 4-8 rakam olmalı',taken:'Bu kullanıcı adı alınmış ya da şifre yanlış',locked:'Çok fazla hatalı deneme, 10 dk sonra tekrar dene',bad_code:'Bulut kaydı henüz hazır değil, biraz sonra dene',nouser:'Böyle bir kullanıcı yok',pin:'Şifre yanlış'};
async function acctLink(u,p){if(!G.cloud){G.cloud=newCode();save()}await cloudPush(true);const r=await rpc('arasta_user_set',{p_uname:u,p_pin:p,p_code:G.cloud});if(r==='created'||r==='linked'){G.acct=u.toLowerCase().trim();try{localStorage.setItem('arasta-acct',JSON.stringify({u:G.acct,p}))}catch(e){}save();return 'ok'}return r}
function acctAuto(){const a=acctLoc();if(!a||G.acct===a.u||!G.cloud)return;rpc('arasta_user_set',{p_uname:a.u,p_pin:a.p,p_code:G.cloud}).then(r=>{if(r==='created'||r==='linked'){G.acct=a.u;save()}}).catch(()=>{})}
const ACS={list:null,busy:false,del:null,acDel:false,err:''};
function acctLoad(){const a=acctLoc();if(!a||ACS.busy)return;ACS.busy=true;rpc('arasta_user_get',{p_uname:a.u,p_pin:a.p}).then(r=>{ACS.busy=false;if(r&&r.shops){ACS.list=r.shops;ACS.err=''}else ACS.err=ACM[r&&r.err]||'Dükkân listesi alınamadı';if(menuTab==='kayit'&&modalMode==='menu')renderMenu()}).catch(()=>{ACS.busy=false;ACS.err='Bağlantı yok';if(menuTab==='kayit'&&modalMode==='menu')renderMenu()})}
function acctShops(){if(!acctLoc())return `<p style="font-size:12px;opacity:.75;margin:0 0 6px">Dükkân listesini görmek için bu cihazda yeniden giriş yap.</p>`;
 if(ACS.list===null){acctLoad();return `<p style="font-size:12px;opacity:.75">${ACS.err?esc(ACS.err):'Hesabındaki dükkânlar yükleniyor…'}</p>`}
 if(!ACS.list.length)return `<p style="font-size:12px;opacity:.75">Hesabında dükkân yok.</p>`;
 return ACS.list.map(x=>{const here=x.code===G.cloud;return `<div class="row" style="flex-wrap:wrap"><div class="n">${here?'● ':''}${esc(x.ad||'Dükkânım')}<small>${esc(x.day||1)}. gün · K${esc(x.tier||1)} · ${esc(x.gold||0)} altın${here?' · şu an açık':(['1','2','3'].some(n=>{const i=slotInfo(n);return i&&i.cloud===x.code})?' · bu cihazda da var':' · sadece bulutta')}</small></div>${ACS.del===x.code?`<div class="pk" style="flex-basis:100%;justify-content:flex-end;margin-top:6px"><button class="btn l" data-au="${x.code}" data-how="un">Hesaptan çıkar</button><button class="btn r" data-au="${x.code}" data-how="all">Tamamen sil</button><button class="btn l" data-aux="1">Vazgeç</button></div>`:`<button class="btn r" data-au="${x.code}">Sil</button>`}</div>`}).join('')+`<p style="font-size:11px;opacity:.65;margin:4px 0 0">Hesaptan çıkar: dükkân bulutta ve cihazında kalır, sadece hesabından ayrılır. Tamamen sil: buluttan da silinir.</p>`}
function acctDelBox(){if(!ACS.acDel)return `<div class="pk" style="margin-top:8px"><button class="btn l" id="acOut">Bu cihazda çıkış yap</button><button class="btn r" id="acDel">Hesabı sil</button></div>`;
 return `<div style="margin-top:8px;padding:10px;border-radius:12px;background:#f3d9cf"><b style="font-size:13px">Hesabı sil</b><p style="font-size:12px;margin:4px 0 6px">Onaylamak için şifreni yaz. Geri alınamaz.</p><input id="adP" type="password" inputmode="numeric" placeholder="Şifre" autocomplete="current-password" style="width:100%;box-sizing:border-box"><div class="pk" style="margin-top:6px;flex-wrap:wrap"><button class="btn r" data-ad="keep">Sadece hesabı sil</button><button class="btn r" data-ad="all">Hesabı ve tüm dükkânlarını sil</button><button class="btn l" id="adX">Vazgeç</button></div><p style="font-size:11px;opacity:.7;margin:4px 0 0">Sadece hesabı sil: dükkânların bu cihazda ve kayıt kodlarıyla bulutta kalır.</p></div>`}
function acctLocalWipe(code,removeLocal){['1','2','3'].forEach(n=>{try{const k=SKOF(n),d=JSON.parse(localStorage.getItem(k));if(!d||d.cloud!==code||n===SSLOT)return;if(removeLocal)localStorage.removeItem(k);else{d.cloud=null;localStorage.setItem(k,JSON.stringify(d))}}catch(e){}})}
function renderAcct(){return G.acct?`<div class="grp">Hesap</div><p style="font-size:13px;margin:0 0 6px">Kullanıcı adın: <b>${esc(G.acct)}</b> ✓<br><small style="opacity:.75">Yeni telefonda giriş ekranındaki <b>Giriş yap</b> ile dükkânlarına dönebilirsin.</small></p>${acctDelBox()}`:
 `<div class="grp">Hesap</div><p style="font-size:12px;margin:0 0 6px;opacity:.8">Kullanıcı adı ve şifre belirle; uygulamayı silsen ya da telefon değiştirsen de dükkânına geri dönersin.</p><div style="display:flex;gap:6px;flex-wrap:wrap"><input id="acU" placeholder="Kullanıcı adı" autocomplete="username" autocapitalize="none" style="flex:1;min-width:120px"><input id="acP" placeholder="Şifre" aria-label="Şifre" inputmode="numeric" type="password" autocomplete="new-password" style="width:130px"></div><div class="pk" style="margin-top:6px"><button class="btn g" id="acB">Hesabı kaydet</button></div>`}
function acctWire2(){const sh=ui.sheet;shopsWire();
 sh.querySelectorAll('[data-au]').forEach(b=>b.onclick=async()=>{const c=b.dataset.au,how=b.dataset.how;if(!how){ACS.del=c;renderMenu();return}const a=acctLoc();if(!a)return;b.disabled=true;b.textContent='…';
  let r;try{r=await rpc('arasta_user_unlink',{p_uname:a.u,p_pin:a.p,p_code:c,p_del:how==='all'})}catch(e){r='net'}
  if(r!=='ok'){toast(ACM[r]||'Olmadı, bağlantını kontrol et',2200);renderMenu();return}
  ACS.del=null;SHD=null;ACS.list=ACS.list.filter(x=>x.code!==c);sfx.tap();
  if(how==='all'){acctLocalWipe(c,true);if(c===G.cloud){G.cloud=null;try{localStorage.removeItem(SK)}catch(e){}save=()=>{};toast('Dükkân silindi',1400);setTimeout(()=>location.reload(),900);return}toast('Dükkân her yerden silindi',1800)}
  else toast('Dükkân hesabından çıkarıldı',1800);renderMenu()});
 sh.querySelectorAll('[data-aux]').forEach(b=>b.onclick=()=>{ACS.del=null;renderMenu()});
 const o=$('acOut');if(o)o.onclick=()=>{try{localStorage.removeItem('arasta-acct')}catch(e){}G.acct=null;ACS.list=null;save();toast('Bu cihazda hesaptan çıkıldı. Dükkânların yerinde.',2000);renderMenu()};
 const d=$('acDel');if(d)d.onclick=()=>{ACS.acDel=true;renderMenu()};const x=$('adX');if(x)x.onclick=()=>{ACS.acDel=false;renderMenu()};
 sh.querySelectorAll('[data-ad]').forEach(b=>b.onclick=async()=>{const p=$('adP').value.trim(),all=b.dataset.ad==='all';if(!p){toast('Şifreni yaz',1400);return}
  if(all&&!b.dataset.arm){b.dataset.arm=1;b.textContent='Tüm dükkânlar silinecek, emin misin?';return}
  b.disabled=true;let r;try{r=await rpc('arasta_user_delete',{p_uname:G.acct,p_pin:p,p_saves:all})}catch(e){r='net'}
  if(r!=='ok'){b.disabled=false;toast(ACM[r]||'Olmadı, bağlantını kontrol et',2200);return}
  const codes=(ACS.list||[]).map(x=>x.code);try{localStorage.removeItem('arasta-acct')}catch(e){}G.acct=null;ACS.acDel=false;ACS.list=null;
  if(all){codes.forEach(c=>acctLocalWipe(c,true));if(codes.includes(G.cloud)){G.cloud=null;try{localStorage.removeItem(SK)}catch(e){}save=()=>{};toast('Hesabın ve dükkânların silindi',1600);setTimeout(()=>location.reload(),1100);return}}
  save();toast(all?'Hesabın ve dükkânların silindi':'Hesabın silindi. Dükkânların yerinde.',2200);renderMenu()})}
function acctWire(){acctWire2();const b=$('acB');if(b)b.onclick=async()=>{const u=$('acU').value,p=$('acP').value;b.textContent='…';b.disabled=true;let r;try{r=await acctLink(u,p)}catch(e){r='net'}if(r==='ok'){sfx.fan();toast('Hesabın kaydedildi',1600)}else toast(ACM[r]||'Bağlantı kurulamadı',2200);renderMenu()}}

function tick(){extTick();mzTick();pushSync();dqTick();decoTier();if(lastSeas!==season()||!SEASM)setTimeout(seasonLook,0);cupTick();trakTick();cirakTick();cobanTick();kervanTick();{const se=season();if(lastSeas!==se){if(lastSeas>=0&&G.started)toast(`${SEAS[se].ic} ${SEAS[se].ad} geldi!<br>Talep görenler: ${SEAS[se].p.map(id=>(PRODS.find(x=>x.id===id)||{}).ad).filter(Boolean).slice(0,4).join(', ')}`,3200);lastSeas=se}}if(G.gu)gSync();if(DOORH&&DOORH.userData.dk===undefined)decoApply();updTimers();dayTick();dayLight();hud();giftTick();plotTick();patUI();checkAch();if(++saveN>20){saveN=0;save()}
if(tt>G.mktT){restock();if(modalMode==='market')renderMarket()}
for(let i=G.deliv.length-1;i>=0;i--)if(NOW()>=G.deliv[i].end){giveAll(G.deliv[i].items);toast('Tedarikçi geldi: '+Object.entries(G.deliv[i].items).map(([k,n])=>n+' '+MATS[k].ad).join(', '),2000);G.deliv.splice(i,1);refresh();if(modalMode==='market')renderMarket()}
ST.forEach(s=>{const dn=s.jobs.filter(j=>NOW()>=j.end);if(!dn.length)return;s.jobs=s.jobs.filter(j=>NOW()<j.end);s.ready=s.ready||{};dn.forEach(j=>Object.entries(j.r.out).forEach(([k,n])=>s.ready[k]=(s.ready[k]||0)+n));sfx.ready();if(modalMode==='st:'+s.id)openStation(s);else if(view!=='islik')toast(s.ad+': üretim bitti',1400);notify('Atölye',s.ad+': üretim bitti')});
COLL.forEach(o=>{const c=o.userData.coll;if(!c.alive&&NOW()>=c.t){c.alive=true;o.visible=true;tween(0.4,k=>o.scale.copy(c.base).multiplyScalar(Math.max(0.01,k)))}})}

/* Uzun ortam kayıtları döngüde: pazar kalabalığı, orman kuşları */
const LOOPS={},AMSRC=[];let ambV=null,ambZ=0;function ambPlay(n,v){if(!AC||!SB[n])return;const o=playB(n,v,false,'a');AMSRC.push(o);o.s.onended=()=>{const i=AMSRC.indexOf(o);if(i>=0)AMSRC.splice(i,1)}}
function loopSet(n,v){if(!AC||!SB[n])return;let L=LOOPS[n];if(!L&&v>0){const o=playB(n,0,true,'a');o.g.gain.value=0.0001;L=LOOPS[n]=o}if(!L)return;const t=AC.currentTime;L.g.gain.cancelScheduledValues(t);L.g.gain.setTargetAtTime(Math.max(0.0001,v),t,0.6)}
function loopTick(){if(!AC)return;const on=G.snd&&!document.hidden&&G.started&&G.phase!=='craft'&&G.phase!=='result'&&!switching;let zc=0;if(view==='bahce')zc=Math.round((camCur.l.x+ZM.px-OB)/11);
 loopSet('kalabalik',on&&view==='pazar'?0.22:0);loopSet('cim',on&&view==='bahce'&&!!TRB?0.07:0);loopSet('kus',on&&view==='bahce'?(zc>0?0.3:zc===0?0.12:0):0);
 if(view!==ambV||zc!==ambZ){ambV=view;ambZ=zc;AMSRC.forEach(o=>{try{const t=AC.currentTime;o.g.gain.setTargetAtTime(0,t,0.08);o.s.stop(t+0.4)}catch(e){}});AMSRC.length=0}}
setInterval(loopTick,150);
/* ---------- birleşik "Dükkânlarım" listesi ---------- */
let SHD=null;
function shopRows(){const L=[],acc=G.acct&&acctLoc()&&ACS.list;if(G.acct&&acctLoc()&&ACS.list===null)acctLoad();
 ['1','2','3'].forEach(n=>{const i=slotInfo(n);if(!i)return;L.push({k:'s'+n,n,code:i.cloud,ad:i.ad,day:i.day,tier:i.tier,gold:i.gold,loc:true,cur:n===SSLOT,acc:!!(acc&&i.cloud&&ACS.list.some(x=>x.code===i.cloud))})});
 if(acc)ACS.list.forEach(x=>{if(!L.some(r=>r.code===x.code))L.push({k:'c'+x.code,code:x.code,ad:x.ad||'Dükkânım',day:x.day||1,tier:x.tier||1,gold:x.gold||0,loc:false,acc:true})});
 L.sort((a,b)=>(b.cur?1:0)-(a.cur?1:0));return L}
function shopsHTML(){const L=shopRows(),free=['1','2','3'].filter(n=>!slotInfo(n));
 const opt=(cls,attrs,t,d)=>`<button class="shopt ${cls}" ${attrs}><b>${t}</b><small>${d}</small></button>`;
 let h=`<div class="grp">Dükkânlarım</div><div class="shl">`;
 L.forEach(r=>{const tags=(r.loc?'<i class="tg">📱 Bu cihazda</i>':'')+(r.acc?'<i class="tg c">☁ Hesabında</i>':r.code?'<i class="tg g">☁ Bulut kodu var</i>':'');
  let act='';if(r.cur)act='<span class="shnow">Şu an açık</span>';else if(r.loc)act=`<button class="btn l sm" data-sl="${r.n}">Geç</button>`;else act=free.length?`<button class="btn l sm" data-sc="${r.code}">İndir</button>`:'';
  const canDel=!r.cur||r.acc;
  h+=`<div class="shp${r.cur?' on':''}"><div class="shm"><div class="shn">${esc(r.ad)}</div><div class="shs">${r.day}. gün · K${r.tier} · ${r.gold} altın</div><div class="shg">${tags}</div></div><div class="sha">${act}${canDel?`<button class="shx${SHD===r.k?' on':''}" data-shd="${r.k}" aria-label="Sil">${SHD===r.k?'✕':'🗑'}</button>`:''}</div>`;
  if(SHD===r.k){h+='<div class="shdl"><div class="shq">Bu dükkânla ne yapmak istiyorsun?</div>';
   if(r.loc&&!r.cur)h+=opt('','data-sd="'+r.n+'" data-how="loc"','Bu cihazdan kaldır',r.code?'Bulutta'+(r.acc?' ve hesabında':'')+' kalır, sonra geri indirebilirsin':'Bulut kaydı yok, kalıcı olarak gider');
   if(r.acc)h+=opt('','data-au="'+r.code+'" data-how="un"','Hesabımdan çıkar','Dükkân yerinde kalır, sadece kullanıcı adınla bağı kopar');
   if(r.acc)h+=opt('r arm','data-au="'+r.code+'" data-how="all"','Her yerden sil','Bu cihaz, bulut ve hesap · geri alınamaz');else if(r.loc&&!r.cur&&r.code)h+=opt('r arm','data-sd="'+r.n+'" data-how="all"','Her yerden sil','Bu cihaz ve bulut · geri alınamaz');
   h+='</div>'}
  h+='</div>'});
 if(free.length)h+=`<button class="shnew" data-sl="${free[0]}">＋ Yeni dükkân aç <small>${free.length} boş yer</small></button>`;
 if(G.acct&&acctLoc()&&ACS.list===null)h+=`<p class="shnote">${ACS.err?esc(ACS.err):'Hesabındaki dükkânlar yükleniyor…'}</p>`;
 return h+'</div>'}
function shopsWire(){const sh=ui.sheet;sh.querySelectorAll('[data-shd]').forEach(b=>b.onclick=()=>{sfx.tap();SHD=SHD===b.dataset.shd?null:b.dataset.shd;renderMenu()});
 sh.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{b.disabled=true;b.textContent='…';cloudLoadInto(b.dataset.sc).then(r=>{if(r!=='ok'){toast(r==='full'?'Boş yer yok':'İndirilemedi, bağlantını kontrol et',1800);renderMenu()}})});
 if(!sh.dataset.armw){sh.dataset.armw=1;sh.addEventListener('click',e=>{const b=e.target.closest('.arm');if(!b||b.dataset.ok)return;e.stopImmediatePropagation();e.preventDefault();b.dataset.ok=1;b.classList.add('armed');b.querySelector('b').textContent='Emin misin? Tekrar dokun';sfx.tap()},true)}}

/* ---------- tezgâh üretimi ---------- */
const craft=new THREE.Group();S.add(craft);let K=null;
function startCraft(){const o=G.order;crumb('kraft '+(o&&o.p&&o.p.id));if(!o||!hasNeed(o.p))return;Object.entries(o.p.need).forEach(([k,n])=>{if(k!=='boya')G.inv[k]-=n});
G.phase='craft';say(null);G.bubOn=false;actions([]);Q.forEach(c=>c.g.visible=false);K={p:o.p,si:-1,skips:0,cb:0,cbM:0,parts:{},late:false,scores:[],names:[],work:new THREE.Group(),top:Y+(o.p.wood?0.03:0.012)};craft.add(K.work);
view='bench';sway=0;refresh();moveCam(VIEWS.bench,1.1,nextStep)}
function phaseOf(i){const st=K.p.steps,isA=x=>['rhythm','asm','drag','hold'].includes(x.t);let f=st.findIndex(isA),l=-1;st.forEach((x,j)=>{if(isA(x))l=j});return f<0||i<f?'Hazırlık':i<=l?'Birleştirme':'Bitiriş'}
function tipStep(extra){const s=K.p.steps[K.si],key=stepKey(s),t=STEPTXT[key];tip(`<span class="pips">${K.p.steps.map((_,i)=>`<i class="${i<K.si?'d':i===K.si?'c':''}"></i>`).join('')}</span>${phaseOf(K.si)} · ${s.ad||t[0]}<small>${extra||t[1]}</small>`)}
function nextStep(){if(typeof TOOL!=="undefined"&&TOOL){TOOL.visible=false;toolUp()}{const pv=K.p&&K.p.steps[K.si];if(K.glue&&K.glue.length&&pv&&pv.t==='hold'){const gs=K.glue;K.glue=[];tween(0.4,q=>gs.forEach(o=>{o.scale.y=Math.max(0.05,1-q)}),()=>gs.forEach(o=>K.work.remove(o)))}}if(K.dead)return;hookClear();if(K.camSh){K.camSh=0;moveCam(VIEWS.bench,0.5)}if(K.liftOn){K.top+=K.liftOn;K.liftOn=0}if(K.st&&K.st.solid)try{solidify(K.st)}catch(e){}K.si++;try{const s=K.p.steps[K.si];crumb('adım '+K.si+' '+(s&&(s.ad||s.t)))}catch(e){}const s=K.p.steps[K.si];if(K.bkt){K.work.remove(K.bkt);K.bkt=null}if(TCH&&!(s&&s.t==='rub'&&s.k==='torch'))TCH.visible=false;if(s&&s.t==='rub'&&s.k==='torch')setTimeout(()=>{if(K.st===s&&!K.dead)torchAt(null)},60);if(s&&/dald/i.test(s.ad||'')){const w=fitM('m_bucket',{h:0.28});if(w){w.position.set(BC.x+0.5,Y,BC.z+0.05);K.work.add(w);K.bkt=w}}K.st=s;G.step=s.t;tipStep();K.tool=stepTool(s,K.p);if(K.tool)eqUse(K.tool);{const rest=K.p.steps.slice(K.si);if(!K.is3d&&K.si>0&&s.t!=='design'&&((s.t==='rub'&&s.k==='sekil')||rest.every(x=>['rub','hold','design'].includes(x.t))))to3D()}if(s.to3d&&!K.is3d)to3D(s.to3d!=='full');K.kids0=new Set(K.work.children);K.parts0=Object.fromEntries(Object.entries(K.parts).map(([k,v])=>[k,v.slice()]));({asm:bAsm,trace:bTrace,rhythm:bRhythm,drag:bDrag,hold:bHold,rub:bRub,design:bDesign,pump:bPump,blow:bStuff,grind:bGrind,split:bSplit,zig:bZig,weld:bWeld,gems:bGems,roll:bRoll,screw:bScrew,dip:bDip,forge:bForge,flip:bFlip,kakma:bInlay,akort:bTune,cekis:bDraw,tetik:bTrigger,kafes:bCage,nisan:bAlign,mount:bMount,coil:bCoil,woodbend:bWoodBend,bowheat:bBowHeat,bowbend:bBowBend,bowsand:bBowSand,bowstr:bBowString,tuft:bTuft,bend:bBend,layer:bLayer,strips:bStrips,weave:bWeave,spin:bSpin,stir:bStir,pour:bPour,stuff:bStuff,path:bPath,hammer:bHammer,fold:bFold,lace:bLace,shuttle:bShuttle,chisel:bChisel,plane:bPlane,drill:bDrill})[s.t]();
if(s.t!=='design'){const b=btn('Adımı atla','l',skipStep);b.style.cssText='min-height:34px;font-size:13px;padding:2px 10px;opacity:.85';ui.act.appendChild(b)}}
function skipStep(){const t=G.step;if(!t||t==='design')return;K.skips++;K.skipping=true;if(K.skipFn){const f=K.skipFn;hookClear();if(!f())stepDone(0);return}
if(t==='trace'){K.covP=0;eTrace()}else{if(t==='asm'){K.aq=[];if(K.drag)K.drag=null}if(t==='rhythm'){if(K.dot)K.dot.live=false;K.dot=null}else if(t==='drag'&&K.drag){K.work.remove(K.drag.obj);K.drag=null}else if(t==='hold'){K.holding=false;if(K.press){K.work.remove(K.press);K.press=null}}else if(t==='rub'){K.cells=null;K.rubbing=false}else if(t==='pump'){K.pn=K.pN;const g=K.m3&&K.m3.g;if(g)g.scale.setScalar(1.6)}stepDone(0)}}
const grade=s=>s>0.85?'Mükemmel!':s>0.6?'İyi!':s>0.35?'Fena değil':'Biraz özensiz';
function stepDone(s,msg){const s0=K.skipping?0:s;if(K.skipping){K.skipping=false;s=0;msg='Adım atlandı'}else{s=skQ(eqScore(s));if(s>0){s=Math.min(1,s+dB('q')+(K.st&&K.st.t==='trace'?dB('cut'):0))}}K.scores.push(Number.isFinite(s)?s:0.7);K.names.push(K.st.ad||STEPTXT[stepKey(K.st)][0]);G.step=null;actions([]);const cb=comboStep(s0);toast((msg||grade(s))+(cb>=2?`<br><b class="cbT">Kombo x${cb}</b>`:''),cb>=2?1000:800);setTimeout(nextStep,850)}
/* yan parça kesimi: parça ana parçanın üstüne biniyorsa yana kaydırılır, ekrandan taşıyorsa kamera o tarafa kayar */
function traceFit(c,x0,x1,y0,y1){let m=null;try{const P=K.piece;if(P&&P.visible!==false){const b=new THREE.Box3().setFromObject(P);if(!b.isEmpty())m=[b.min.x,b.max.x,b.min.z,b.max.z]}}catch(e){}
 const px0=()=>c.x+x0-0.05,px1=()=>c.x+x1+0.05,pz0=c.z-y1-0.05,pz1=c.z-y0+0.05;
 if(m&&!(px1()<m[0]||px0()>m[1]||pz1<m[2]||pz0>m[3])){if(c.x<BC.x)c.x-=px1()-(m[0]-0.03);else c.x+=(m[1]+0.03)-px0()}
 const HW=0.48;let dx=0;if(px0()<BC.x-HW)dx=Math.max(-0.35,px0()-(BC.x-HW));else if(px1()>BC.x+HW)dx=Math.min(0.35,px1()-(BC.x+HW));
 if(dx){K.camSh=1;const v=VIEWS.bench;moveCam({p:v.p.clone().add(V(dx,0,0)),l:v.l.clone().add(V(dx,0,0))},0.5)}}
function bTrace(){if(K.pstep!==K.si){K.pstep=K.si;K.pi=0;K.ps=[]}const st=K.st,c=st.hole?V(BC.x+st.at[K.pi][0],Y,BC.z+st.at[K.pi][1]):st.at?(a=>V(BC.x+a[0],Y,BC.z+a[1]))(typeof st.at==='function'?st.at(K.pi||0):st.at):BC,sh=(st.shape||K.p.shape)(K.pi||0),pts=sh.getPoints(40);K.tc=c;K.tsh=sh;if(K.pstep!==K.si){K.pstep=K.si;K.pi=0;K.ps=[]}if(st.part||st.hole)tipStep(`${st.ad} ${K.pi+1}/${st.n} · Kesik çizgiyi takip et`);let x0=9,x1=-9,y0=9,y1=-9;pts.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)});
if(st.at&&!st.hole)traceFit(c,x0,x1,y0,y1);
K.sheet=st.hole?null:put(K.work,B(x1-x0+0.1,st.thin?0.012:K.p.wood?0.03:0.012,y1-y0+0.1),st.col?(st.glass?new THREE.MeshStandardMaterial({color:st.col,transparent:true,opacity:0.75,roughness:0.15}):M(st.col)):M(K.p.sheet),c.x+(x0+x1)/2,(Y+K.top)/2,c.z-(y0+y1)/2);
K.path=shapePts(sh,110,c,K.top-Y+0.002);K.cov=new Array(110).fill(false);K.covN=new Array(110).fill(0);K.inR=new Array(110).fill(false);K.strokes=[];K.dev=0;K.devN=0;K.covP=0;K.chI=0;K.sh=0;K.sOff=0;K.sDir=0;K.sAcc=0;K.sLp=null;
const CK=cutKind(),MET=CK==='ax';K.sawM=CK==='sw';K.chopM=MET;
if(MET){const cb=btn('🪓 Bas · Kes','g',chopHit);cb.style.minWidth='55%';actions([cb,btn('Kesimi bitir','',eTrace,true)]);tipStep('Bas · Kes tuşuna art arda bas, balta çizgi boyunca ilerlesin')}else{actions([btn('Kesimi bitir','',eTrace,true)]);if(K.sawM){tipStep('Testereyi ileri geri sür · kesim çizgi boyunca ilerler');setTimeout(()=>{if(K.sawM&&K.path)sawPoint(K.path[0].clone())},50)}}}
function chopHit(){if(G.step!=='trace'||!K.cov||!K.path)return;const P=K.path,L=P.length,n=7,s0=K.chI||0;if(s0>=L){eTrace();return}const ids=[];for(let j=s0;j<Math.min(L,s0+n);j++)ids.push(j);K.chI=s0+n;ids.forEach(i=>K.cov[i]=true);const c=V(0,0,0);ids.forEach(i=>c.add(P[i]));c.divideScalar(ids.length);
 const a=P[ids[0]],b=P[ids[ids.length-1]];let tx=b.x-a.x,tz=b.z-a.z;const tl=Math.hypot(tx,tz)||1;tx/=tl;tz/=tl;if(tx<-0.2||(Math.abs(tx)<=0.2&&tz<0)){tx=-tx;tz=-tz}
 if(!K.axR){K.axR=swingRig(skA('balta','axe'),{rz:Math.PI/2,rx:Math.PI,w:0.4},0,0.05);if(K.axR)K.work.add(K.axR)}K.chM=K.chM||[];const R=K.axR,CM=K.chM;
 const hitFx=()=>{sf('balta',0.6)||sfx.punch();noise(0.07,0.09,600,0.7,0,200);puff(V(c.x,K.top+0.02,c.z),3,'#ffd27a');if(K.chM!==CM)return;ids.forEach(i=>{const q=P[i];const m=put(K.work,B(0.012,0.003,0.012),M('#3a3430',0.9),q.x,K.top+0.002,q.z);m.castShadow=false;CM.push(m)})};
 if(R){TOOL.visible=false;R.visible=true;R.position.set(c.x,K.top+0.002,c.z);R.rotation.order='YXZ';R.rotation.set(0.75,-Math.atan2(tz,tx),0);const pv=R.userData.p,sh=K.sheet;strike(a=>pv.rotation.z=a,{own:R,rest:-0.3,top:-1.5,hit:0,wind:0.1,fall:0.13,pow:3.2,reb:0.07,settle:0.3,onHit:()=>{hitFx();impactFx(1.4,sh)}})}
 else{toolSet('ax');TOOL.visible=true;TOOL.position.set(c.x,K.top+0.004,c.z);hitFx()}
 const cv=K.cov.filter(Boolean).length/K.cov.length;K.covP=cv;tipStep('Kesildi: %'+Math.round(cv*100));const bt=[...ui.act.querySelectorAll('button')].find(x=>x.textContent==='Kesimi bitir');if(bt)bt.disabled=cv<0.5;if(cv>=0.94)setTimeout(()=>{if(G.step==='trace')eTrace()},300)}
function sheetGuard(){const sh=K.sheet;if(!sh)return;if(sh.parent!==K.work)K.work.add(sh);sh.visible=true;const U=sh.userData;if(U.y0==null)U.y0=sh.position.y;if(!U.jT&&Math.abs(sh.position.y-U.y0)>0.0005)sh.position.y=U.y0;sh.scale.set(1,1,1)}
function sawPoint(p){sheetGuard();const P=K.path,L=P.length,h=Math.min(K.sh,L-1),a=P[(h+1)%L],b=P[(h-1+L)%L];let tx=a.x-b.x,tz=a.z-b.z;const tl=Math.hypot(tx,tz)||1;tx/=tl;tz/=tl;
 if(K.sLp){const d=(p.x-K.sLp.x)*tx+(p.z-K.sLp.z)*tz;K.sOff=clamp(K.sOff+d*0.8,-0.045,0.045);const dr=Math.abs(d)>0.0008?Math.sign(d):0;if(dr&&dr!==K.sDir){if(K.sAcc>0.022){const n2=Math.min(L,K.sh+5);for(let j=K.sh;j<n2;j++)K.cov[j]=true;K.sh=n2;sf('testere',0.5)||sfx.sand();puff(V(P[h].x,K.top+0.01,P[h].z),3,'#e8c890');}K.sDir=dr;K.sAcc=0}K.sAcc+=Math.abs(d)}K.sLp=p.clone();
 toolSet('sw');TOOL.visible=true;const U=TOOL.userData;U.down=true;U.last=tt;U.lp=null;const hp=P[Math.min(K.sh,L-1)];TOOL.position.set(hp.x+tx*K.sOff,K.top+0.006,hp.z+tz*K.sOff);TOOL.rotation.y=Math.atan2(-tx,-tz);{const inn=TL.sw.children[0];inn.position.z=0.08;inn.rotation.x+=((-0.25-K.sDir*0.08)-inn.rotation.x)*0.3;inn.position.y=0.03+Math.abs(K.sOff)*0.18-0.012*(K.sh/L)}
 K.devN++;K.dev+=0.008;const c=K.sh/L;K.covP=c;tipStep('Testereyi ileri geri sür · Kesildi: %'+Math.round(c*100));const bb=ui.act.querySelector('button');if(bb)bb.disabled=c<0.5;if(K.sh>=L)eTrace()}
function cutPoint(p){if(K.sawM){sawPoint(p);return}sheetGuard();if(K.chopM)return;{const ck=cutKind();if(ck==='tw')sThr(()=>{if(!sf('mala',0.7))sfx.cut()},0.4);else if(ck==='kn')sThr(sKnife,0.2);else sThr(sfx.cut,0.17);toolAt(p,ck)}const st=K.strokes[K.strokes.length-1];st.push(p);let m=9,mi=0;K.path.forEach((q,i)=>{const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<m){m=d;mi=i}if(K.sawM){const inr=d<0.035;if(inr&&!K.inR[i]){K.covN[i]++;if(K.covN[i]>=2)K.cov[i]=true}K.inR[i]=inr}else if(d<0.035)K.cov[i]=true});
if(K.sawM&&TL.sw.visible){const L=K.path.length,a=K.path[(mi+1)%L],b=K.path[(mi-1+L)%L];TOOL.rotation.y=Math.atan2(-(a.x-b.x),-(a.z-b.z));TL.sw.children[0].position.z=0.08+Math.sin(tt*28)*0.025}
K.dev+=Math.min(m,0.1);K.devN++;const c=K.cov.filter(Boolean).length/K.cov.length;K.covP=c;tipStep('Kesildi: %'+Math.round(c*100));
const b=ui.act.querySelector('button');if(b)b.disabled=c<0.5;if(c>=0.94)eTrace()}
function holeDone(s){const st=K.st,sh=K.tsh,d=K.p.wood?0.03:0.012;K.holes=K.holes||[];
 const add=i=>{const a=st.at[i];K.holes.push(new THREE.Path(sh.getPoints(40).map(p=>new THREE.Vector2(p.x+a[0],p.y-a[1]))));const ms=K.p.shape();ms.holes=K.holes.slice();K.piece.geometry.dispose();K.piece.geometry=ext(ms,d);
  const plug=flat(sh,d,K.p.sheet);plug.position.set(BC.x+a[0],Y,BC.z+a[1]);K.work.add(plug);const p0=plug.position.clone();tween(0.5,k=>{plug.position.set(p0.x+0.25*k,Y+Math.sin(k*Math.PI)*0.1,p0.z+0.3*k);plug.scale.setScalar(Math.max(0.01,1-k))},()=>K.work.remove(plug))};
 if(K.skipping){while(K.pi<st.n){add(K.pi);K.pi++}stepDone(0);return}add(K.pi);sfx.pick();K.ps.push(s);K.pi++;
 if(K.pi<st.n){toast(grade(s),600);setTimeout(()=>{if(G.step==='trace')bTrace()},650)}else stepDone(avg(K.ps),'Yuvalar açıldı!')}
function partDone(s){const st=K.st,th=K.p.wood?0.03:0.012,L=K.parts[st.part]=K.parts[st.part]||[],mk=()=>{const pc=flat(K.tsh,st.thin?0.012:th,st.col?(st.glass?new THREE.MeshStandardMaterial({color:st.col,transparent:true,opacity:0.75,roughness:0.15}):M(st.col)):K.p.sheet);pc.userData.sh=K.tsh;pc.position.copy(K.tc);K.work.add(pc);
 const bb=K.tsh.getPoints(20);let hw=0,hd=0;bb.forEach(q=>{hw=Math.max(hw,Math.abs(q.x));hd=Math.max(hd,Math.abs(q.y))});const j=L.length,N=st.n||1,tall=hd>hw*1.8;let ps,to;if(tall){ps=Math.min(1,0.15/hd,0.05/hw);const jt=L.filter(o=>o.userData.tall).length;pc.userData.tall=1;to=V(BC.x+0.42+jt*(2*hw*ps+0.025)-(N>3?0.05:0),Y+j*0.002,BC.z+0.02)}else{ps=Math.min(1,0.09/Math.max(hw,0.01),(N>1?0.27:0.3)/Math.max(hd,0.01)/(N>2?N/2:1));to=V(BC.x+0.48,Y+j*0.004,BC.z-0.24+j*Math.min(0.2,0.6/Math.max(N-1,1)))}if(st.keep){ps=1;to=K.tc.clone();to.y=Y}pc.userData.ps=ps;L.push(pc);const fr=pc.position.clone();tween(0.4,k=>{pc.position.lerpVectors(fr,to,k);pc.position.y=to.y+Math.sin(k*Math.PI)*0.06;pc.scale.setScalar(1+(ps-1)*k)})};
 if(K.skipping){while(K.pi<st.n){if(st.shape)K.tsh=st.shape(K.pi);mk();K.pi++}stepDone(0);return}if(K.pi>=(st.n||1))return;if(st.shape)K.tsh=st.shape(K.pi);mk();K.ps.push(s);K.pi++;
 if(K.pi<st.n){toast(grade(s),600);setTimeout(()=>{if(G.step==='trace')bTrace()},650)}else stepDone(avg(K.ps),'Parçalar hazır!')}
function bAsm(){const s=K.st;if(s.cyl&&K.parts[s.part]){K.parts[s.part]=K.parts[s.part].map(o=>{if(o.userData.rotor)return o;const g=revCyl();g.position.copy(o.position);g.position.y=K.top+0.03;g.scale.setScalar(0.01);K.work.add(g);const s0=o.scale.x;tween(0.35,k=>{o.scale.setScalar(Math.max(0.01,s0*(1-k)));g.scale.setScalar(Math.max(0.01,k));g.userData.rotor.rotation.x=k*Math.PI},()=>K.work.remove(o));sparkle(o.position.clone().add(V(0,0.04,0)),6);return g})}if(s.mk){const L0=K.parts[s.part]&&K.parts[s.part].length?K.parts[s.part]:[null];K.parts[s.part]=L0.map(o=>{if(o&&o.userData.t3)return o;const m=(K.p.mkPart||hkPiece)(s.mk,K.p.sheet,HKS).g,rs=s.rest||(s.mk==='hortum'?[0.5,0.0]:[0.34,0.1]);m.position.set(BC.x+rs[0],Y,BC.z+rs[1]);m.updateMatrixWorld(true);{const bb=new THREE.Box3().setFromObject(m);if(!bb.isEmpty())m.position.y=Y-(bb.min.y-Y)+0.002}m.userData.t3=1;m.userData.sh=circleShape(s.r||(s.mk==='tabla'?0.13:s.mk==='hortum'?0.035:0.06));m.userData.oy=s.oy||0.1;m.userData.oc=s.oc||[0,0];K.work.add(m);m.scale.setScalar(0.01);tween(0.4,k=>m.scale.setScalar(Math.max(0.01,1-Math.pow(1-k,3))));sparkle(m.position.clone().add(V(0,0.08,0)),6);if(o)o.visible=false;return m})}
 const L=K.parts[s.part]||[];K.aq=L.map((obj,i)=>{const q=s.slots[i%s.slots.length];return {obj,rot:q[2]||0,tgt:V(BC.x+q[0],(s.tile?Y:K.top+(s.pose==='leg'?0:0.006))+(s.stack||0)*i+(obj.userData.rotor?RV.cylR*0.55:0)-(obj.userData.t3?K.top+0.006-Y:0),BC.z+q[1])}});K.an=K.aq.length;K.as=[];nextAsm()}
function nextAsm(){if(G.step!=='asm')return;const it=K.aq.shift();if(!it){if(K.st.lift)K.liftOn=K.st.lift;stepDone(K.as.length?avg(K.as):0);return}const leg=K.st.pose==='leg';
 {const o=it.obj,s0=o.scale.x;if(s0!==1)tween(0.25,k=>o.scale.setScalar(s0+(1-s0)*k))}{const o=it.obj,r0=o.rotation.z;if(r0!==it.rot)tween(0.25,k=>o.rotation.z=r0+(it.rot-r0)*k)}const T3=it.obj.userData.t3,oc=T3?it.obj.userData.oc:[0,0];K.drag={obj:it.obj,tgt:it.tgt,asm:1,outline:shapePts(leg?circleShape(0.04):rotShape(it.obj.userData.sh,it.rot),44,T3?V(it.tgt.x+oc[0],Y+it.obj.userData.oy,it.tgt.z+oc[1]):K.st.tile?V(it.tgt.x,K.top,it.tgt.z):it.tgt,0.004)};it.obj.position.y=T3?Y+0.08:K.top+0.03;tipStep(`${STEPTXT.asm[1]} · ${K.an-K.aq.length}/${K.an}`)}
function asmDrop(){const D=K.drag,leg=K.st.pose==='leg',d=Math.hypot(D.obj.position.x-D.tgt.x,D.obj.position.z-D.tgt.z),s=clamp(1-d/(leg?0.08:0.12),0,1),ob=D.obj,tg=D.tgt.clone(),fr=ob.position.clone();K.drag=null;K.as.push(s);sfx.drop();
 tween(0.2,k=>{ob.position.lerpVectors(fr,tg,k);ob.position.y=tg.y+0.06*Math.sin(k*Math.PI)},()=>{puff(tg,6);if(leg){K.work.remove(ob);const h=0.4,lg=put(K.work,Cy(0.022,0.03,h,8),M(K.p.sheet),tg.x,K.top,tg.z);lg.rotation.z=-(tg.x-BC.x)*0.5;lg.rotation.x=(tg.z-BC.z)*0.5;lg.scale.y=0.01;
  tween(0.3,k=>{lg.scale.y=Math.max(0.01,k);lg.position.y=K.top+h*k/2});sfx.punch()}else sfx.stitch();toast(s>0.8?'Tam oturdu!':s>0.45?'İyi':'Biraz kaydı',500);setTimeout(nextAsm,450)})}
function eTrace(){if(G.step!=='trace')return;const ad=K.devN?K.dev/K.devN:0.1,s=clamp(K.covP,0,1)*clamp(1-(ad-0.01)/0.05,0.2,1);
if(K.sheet)K.work.remove(K.sheet);if(K.axR){K.work.remove(K.axR);K.axR=null}if(K.chM){K.chM.forEach(m=>K.work.remove(m));K.chM=null}K.chopM=false;K.strokes=[];K.path=null;const st=K.st;if(st.hole){holeDone(s);return}if(st.part){partDone(s);return}K.piece=flat(K.p.shape(),K.p.wood?0.03:0.012,K.p.sheet);K.piece.position.copy(BC);K.work.add(K.piece);
{const pc=K.piece;if(pc&&pc.position)tween(0.35,k=>pc.position.y=Y+Math.sin(k*Math.PI)*0.05)}stepDone(s,s>0.8?'Temiz kesim!':null)}
function puff(c,n,col){for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(0.016,5,4),new THREE.MeshBasicMaterial({color:col||'#efe4c8',transparent:true,opacity:0.85}));const a=Math.random()*Math.PI*2,r=0.12+Math.random()*0.18,w=(K&&K.work&&G.phase==='craft')?K.work:S;m.position.copy(c);w.add(m);
tween(0.45,k=>{m.position.set(c.x+Math.cos(a)*r*k,c.y+0.06*Math.sin(k*Math.PI),c.z+Math.sin(a)*r*k);m.material.opacity=0.85*(1-k);m.scale.setScalar(1+k*1.2)},()=>{w.remove(m);m.geometry.dispose();m.material.dispose()})}}
const SRC=new THREE.Raycaster();function hitTop(x,z){if(!(K&&K.is3d&&K.m3))return null;K.m3.g.updateMatrixWorld(true);SRC.set(V(x,Y+3,z),V(0,-1,0));const h=SRC.intersectObject(K.m3.g,true).find(i=>i.object.visible!==false);return h?h.point:null}
function onSurf(q){if(!(K&&K.is3d&&K.m3))return q;for(let t=1;t>=0;t-=0.08){const x=BC.x+(q.x-BC.x)*t,z=BC.z+(q.z-BC.z)*t,h=hitTop(x,z);if(h)return V(h.x,h.y+0.003,h.z)}return q}
function bRhythm(){const s=K.st;let P=[];if(s.pts)P=s.pts.map(q=>V(BC.x+q[0],K.top+0.002,BC.z+q[1]));else if(s.line)for(let i=0;i<s.n;i++)P.push(V(BC.x,K.top+0.002,BC.z-0.32+i*0.05));else P=shapePts(K.p.shape(),s.n,BC,K.top-Y+0.002,s.sc||0.86);
if(K.is3d&&K.m3&&!s.pts&&!s.line){K.m3.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(K.m3.g),C=bb.getCenter(V()),Rr=Math.min(bb.max.x-bb.min.x,bb.max.z-bb.min.z)/2*0.8;P=[];const R0=Rr/0.8;for(let i=0;i<s.n;i++){const t=i/s.n*Math.PI*2+Math.PI/2;let best=null;for(let f=0.98;f>=0.35;f-=0.04){const h=hitTop(C.x+Math.cos(t)*R0*f,C.z+Math.sin(t)*R0*f);if(h&&(!best||h.y>best.y+0.004))best=h}P.push(best?V(best.x,best.y+0.003,best.z):V(C.x+Math.cos(t)*Rr,0,C.z+Math.sin(t)*Rr))}P=P.map(q=>q.y>0?q:onSurf(q))}else if(K.is3d)P=P.map(onSurf);K.rp=P;K.ri=-1;K.rs=[];K.prev=null;const gk=s.k;K.ghost=P.map(q=>{const m=new THREE.Mesh(gk==='yapistir'?Cy(0.014,0.014,0.003,10):Cy(0.006,0.006,0.003,8),new THREE.MeshBasicMaterial({color:gk==='yapistir'?'#fff6d8':'#2a1c12',transparent:true,opacity:0.35}));m.position.copy(q);K.work.add(m);return m});setTimeout(nextDot,400)}
const ringScale=t=>3.2-t*2.4;
function nextDot(){if(G.step!=='rhythm')return;K.ri++;if(K.ri>=K.rp.length){K.dot=null;stepDone(K.rs.reduce((a,b)=>a+b,0)/K.rs.length);return}
const k=K.st.k,m=k==='yapistir'?mesh(Cy(0.016,0.016,0.006,10),M('#f4ecd0')):mesh(Cy(k==='delik'?0.012:0.007,k==='delik'?0.012:0.007,0.004,8),M('#1d1612'));
if(K.ghost&&K.ghost[K.ri])K.ghost[K.ri].visible=false;m.position.copy(K.rp[K.ri]);K.work.add(m);if(k==='yapistir')(K.glue=K.glue||[]).push(m);K.dot={m,t:0,live:true};tipStep(`${STEPTXT[k][1]} · ${K.ri+1}/${K.rp.length}`)}
function rhythmTap(){const D=K.dot;if(!D||!D.live)return;D.live=false;const e=Math.abs(ringScale(D.t)-1),s=clamp(1-e/1.3,0,1);K.rs.push(s);stab(D.m.position,K.st.k);dotDone(D,s)}
function dotDone(D,s){if(s>0)({dik:sfx.stitch,yapistir:sfx.glue,delik:sfx.punch})[K.st.k]();else sfx.bad();if(K.st.k==='yapistir'){const gm=D.m;gm.material.color.set(s>0.6?'#ffe9a8':'#d8c9a0');tween(0.25,k=>gm.scale.set(1+0.9*k,1+k,1+0.9*k))}
if(K.st.k==='delik'&&s>0){const hm=D.m;tween(0.15,k=>hm.scale.set(1+0.4*k,1,1+0.4*k));puff(hm.position,4,'#c9a37a')}
if((K.st.k==='dik'||K.st.k==='yapistir')&&K.prev&&(!K.st.pts||(K.st.seam&&K.prev.distanceTo(D.m.position)<0.1))){const gl=K.st.k==='yapistir',ln=lineSeg(K.work,K.prev,D.m.position,gl?(s>0?'#f7ecc4':'#cfc4a0'):(s>0?'#efe0b8':'#8a6a4a'),gl?0.022:0.009),_gl=gl&&(K.glue=K.glue||[]).push(ln),pz=ln.position.clone(),a=K.prev.clone();ln.scale.z=0.01;tween(0.16,k=>{ln.scale.z=Math.max(0.01,k);ln.position.lerpVectors(a,pz,k)})}if(K.st.k==='dik'||K.st.k==='yapistir')K.prev=D.m.position.clone();if(K.ri===K.rp.length-1&&!K.st.pts&&!K.st.line&&(K.st.k==='dik'||K.st.k==='yapistir')&&K.rp.length>2){const gl=K.st.k==='yapistir';const l2=lineSeg(K.work,D.m.position,K.rp[0],gl?'#f7ecc4':'#efe0b8',gl?0.022:0.009);l2.scale.z=0.01;setTimeout(()=>tween(0.2,k=>l2.scale.z=Math.max(0.01,k)),120)}
toast(s>0.8?'Tam zamanında!':s>0.4?'İyi':s>0?'Erken':'Kaçtı',450);setTimeout(nextDot,280)}
function bDrag(){const w=K.st.what;let obj,tgt,out;
if(w==='nozzle'){obj=new THREE.Group();const br=M('#c9a23a',0.25);put(obj,Cy(0.016,0.021,0.05,12),br,0,0.025,0);put(obj,Cy(0.024,0.024,0.012,12),br,0,0.056,0);put(obj,Cy(0.013,0.016,0.03,10),M('#1d1d1f',0.7),0,0.075,0);put(obj,Cy(0.006,0.006,0.04,8),M('#9aa0a8',0.25),0,-0.012,0);tgt=V(BC.x+0.03,K.top+0.03,BC.z);out=circleShape(0.035);obj.position.set(BC.x+0.3,K.top+0.05,BC.z+0.3);mkPump();K.nozObj=obj}
else if(w==='kristal'){obj=new THREE.Group();const cm=new THREE.MeshStandardMaterial({color:'#7fe0ff',emissive:'#2bb8ff',emissiveIntensity:0.9,roughness:0.15,metalness:0.1,transparent:true,opacity:0.9,flatShading:true});const c=put(obj,new THREE.OctahedronGeometry(0.045,0),cm,0,0.05,0);c.scale.set(0.8,1.6,0.8);tgt=LP([0,0.1]);tgt.y+=0.004;out=circleShape(0.03);obj.position.set(0.42,K.top+0.02,1.9)}
else if(w==='kabza'){obj=new THREE.Group();const gm=M('#2a2624',0.6),rm=M('#c9ccd0',0.25);const sl=put(obj,Cy(0.034,0.034,0.24,14),gm,0,0.034,0);sl.rotation.x=Math.PI/2;for(let i=0;i<5;i++){const r=put(obj,Cy(0.037,0.037,0.01,14),rm,0,0.034,-0.1+i*0.05);r.rotation.x=Math.PI/2}tgt=LP([0,-0.16]);out=rrect(0.075,0.25,0.02);obj.position.set(-0.47,K.top+0.02,1.95)}
else if(w==='taban'){obj=flat(soleShape(1),0.03,'#2a221d');tgt=V(BC.x,K.top+0.005,BC.z);out=soleShape(1);obj.position.set(-0.47,K.top+0.02,1.95)}
else{obj=buckle();tgt=V(BC.x,K.top+0.004,BC.z+(K.p.id==='kemer'?0.3:-0.2));out=rrect(0.12,0.09,0.015);obj.position.set(0.47,K.top+0.02,1.98)}
K.work.add(obj);K.drag={obj,tgt,outline:shapePts(out,48,tgt,0.004)}}
function eDrag(){sfx.drop();const D=K.drag,d=Math.hypot(D.obj.position.x-D.tgt.x,D.obj.position.z-D.tgt.z),s=clamp(1-d/(K.st.what==='taban'?0.16:0.1),0,1);
const fr=D.obj.position.clone(),ob=D.obj,tg=D.tgt.clone();if(K.st.what==='nozzle'){K.nozzle=ob;K.nozObj=ob}const und=K.st.what==='taban';if(und){tg.y=Y+0.001}tween(0.22,k=>{ob.position.lerpVectors(fr,tg,k);ob.position.y=tg.y+0.08*Math.sin(k*Math.PI)},()=>{puff(tg,8);if(und){const lift=0.032;K.work.children.forEach(c=>{if(c!==ob)c.position.y+=lift});K.top+=lift;if(ob.geometry)ob.geometry.scale(1.3,1,1.16)}tween(0.18,k=>ob.scale.set(1+0.08*Math.sin(k*Math.PI),1-0.25*Math.sin(k*Math.PI),1+0.08*Math.sin(k*Math.PI)))});K.drag=null;stepDone(s,s>0.85?'Tam yerinde!':null)}
function to3D(defl){K.is3d=true;const st=K.p.styles?(G.order.style||K.p.styles[0]):null,m=(K.p.craft||K.p.build)(K.p.sheet,st,K);K.work.children.forEach(c=>c.visible=false);m.g.position.copy(BC);m.g.scale.setScalar(1.6);K.work.add(m.g);m.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m.g);K.top=bb.max.y+0.002;K.piece={material:m.um,scale:{set z(v){m.g.scale.y=1.6*v;if(K.st&&K.st.tool==='kompresor'){m.g.scale.x=m.g.scale.z=1.6*v}},get z(){return m.g.scale.y/1.6}}};K.m3=m;const g=m.g;if(defl){g.scale.set(1.6*0.62,1.6*0.14,1.6*0.62);g.updateMatrixWorld(true);K.top=new THREE.Box3().setFromObject(g).max.y+0.002;K.defl=true;return}g.scale.set(1.6,0.06,1.6);sfx.drop();puff&&puff(V(BC.x,Y+0.05,BC.z),8,'#e8dcc0');tween(0.5,k=>g.scale.set(1.6,0.06+1.54*k,1.6));toast('Ürün şekillendi',900)}
function mkPump(){if(K.pDev&&K.pDev.parent)return K.pDev;const d=new THREE.Group();d.position.set(BC.x+0.4,Y,BC.z-0.26);d.rotation.y=-0.35;K.work.add(d);K.pDev=d;
 const red=M('#b8322a',0.35),dk=M('#1d1d1f',0.7),st=M('#b8bcc0',0.25),br=M('#c9a23a',0.25);
 put(d,B(0.22,0.018,0.13),M('#4a2c14'),0,0.009,0);put(d,B(0.06,0.012,0.13),dk,-0.09,0.024,0);put(d,B(0.06,0.012,0.13),dk,0.09,0.024,0);
 put(d,Cy(0.034,0.038,0.32,16),red,0,0.19,0);put(d,Cy(0.04,0.04,0.016,16),dk,0,0.358,0);put(d,Cy(0.042,0.042,0.014,16),dk,0,0.035,0);
 const ol=put(d,Cy(0.011,0.011,0.035,10),br,-0.045,0.06,0);ol.rotation.z=Math.PI/2;
 const hd=new THREE.Group();hd.position.y=0.5;d.add(hd);put(hd,Cy(0.007,0.007,0.3,8),st,0,-0.1,0);put(hd,Cy(0.016,0.016,0.2,10),dk,0,0.05,0).rotation.z=Math.PI/2;K.pH=hd;
 const gw=new THREE.Group();gw.position.set(0.0,0.27,0.04);d.add(gw);const gb=put(gw,Cy(0.032,0.032,0.012,18),st,0,0,0);gb.rotation.x=Math.PI/2;const gfc=put(gw,Cy(0.027,0.027,0.004,18),M('#f4ecd8'),0,0,0.007);gfc.rotation.x=Math.PI/2;
 K.pG=put(gw,B(0.003,0.022,0.002),M('#c0392b'),0,0,0.01);K.pG.geometry.translate(0,0.01,0);K.pG.rotation.z=1.2;
 const hm=M('#1f1f22',0.65);K.hoseM=hm;let last='';
 K.hoseF=()=>{const n=K.nozObj;if(!n||!n.visible||!d.parent){if(K.hose)K.hose.visible=false;return}d.updateMatrixWorld(true);const o=d.localToWorld(V(-0.065,0.06,0)),e=n.position.clone();e.y+=0.085;const key=o.x.toFixed(3)+e.x.toFixed(3)+e.y.toFixed(3)+e.z.toFixed(3)+(K.drag?1:0)+(K.m3?K.m3.g.scale.x.toFixed(3):'');if(key===last)return;last=key;
  const yb=Y+0.014,g=K.m3&&K.is3d?K.m3.g:null,drg=K.drag&&K.drag.obj===n;let P;
  if(g&&!drg){g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(g),C=bb.getCenter(V()),Rr=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)/2,cy=C.y,d=V(o.x-C.x,0,o.z-C.z).normalize(),at=(r,y)=>V(C.x+d.x*r,y,C.z+d.z*r);
   P=[o,V(o.x-d.x*0.06,yb+0.01,o.z-d.z*0.06),at(Rr+0.1,yb),at(Rr+0.075,cy),at(Rr*0.72+0.03,bb.max.y+0.05),V(e.x+d.x*0.035,e.y+0.07,e.z+d.z*0.035),e]}
  else{const mx=(o.x+e.x)/2,mz=(o.z+e.z)/2;P=[o,V(o.x-0.06,yb+0.01,o.z+0.02),V(mx,yb,mz+0.12),V(e.x+0.05,e.y+0.05,e.z+0.03),V(e.x+0.01,e.y+0.06,e.z),e]}
  const c=new THREE.CatmullRomCurve3(P,false,'centripetal'),tg=new THREE.TubeGeometry(c,64,0.0095,8,false);
  if(K.hose){K.hose.geometry.dispose();K.hose.geometry=tg;K.hose.visible=true}else{K.hose=new THREE.Mesh(tg,hm);K.hose.castShadow=true;K.work.add(K.hose)}};
 K.hoseF();return d}
function bPump(){const n=K.st.n||10;K.pn=0;K.pN=n;K.pS=[];K.pL=-1;mkPump();
 ui.act.innerHTML='<div class="gauge"><div class="gf" id="gf" style="width:0%"></div></div>';const b=btn('Bas, çek!','g',pumpTap);b.style.minWidth='60%';b.classList.add('beat');ui.act.appendChild(b);tipStep('Saniyede bir bas · 0/'+n)}
function pumpTap(){if(G.step!=='pump')return;const now=tt,dt=K.pL<0?1:now-K.pL;if(dt<0.35){toast('Çok hızlı! Pompa dolmadı',600);sfx.bad&&sfx.bad();return}K.pL=now;const sc=clamp(1-Math.abs(dt-1)/0.9,0.2,1);K.pS.push(sc);K.pn++;
 const hd=K.pH;tween(0.18,k=>hd.position.y=0.5-0.22*k,()=>tween(0.35,k=>hd.position.y=0.28+0.22*k));noise(0.22,0.06,900,1.2,0,300);tone(160,0.12,'sine',0.05,110);
 const k=K.pn/K.pN,g=K.m3&&K.m3.g;if(g){const f=0.14+0.86*k,fx=0.62+0.38*k;const s0=g.scale.clone(),s1=V(1.6*fx,1.6*f,1.6*fx);tween(0.3,q=>{g.scale.lerpVectors(s0,s1,q);g.updateMatrixWorld(true);K.top=new THREE.Box3().setFromObject(g).max.y+0.002;if(K.nozzle){K.nozzle.position.y=K.top+0.02;K.nozzle.position.x=BC.x+0.03}})}
 if(K.pG)K.pG.rotation.z=1.2-2.4*k;const gf=$('gf');if(gf)gf.style.width=(k*100)+'%';tipStep(`${sc>0.75?'Güzel ritim':sc>0.45?'Biraz daha düzenli':'Ritmi tut'} · ${K.pn}/${K.pN}`);
 if(K.pn>=K.pN){if(K.nozzle)K.nozzle.visible=false;if(K.hose)K.hose.visible=false;if(K.pDev)tween(0.3,q=>K.pDev.scale.setScalar(Math.max(0.001,1-q)),()=>{K.pDev.visible=false});K.hoseF=null;K.nozObj=null;K.defl=false;sfx.pick();stepDone(K.pS.reduce((a,b)=>a+b,0)/K.pS.length,'Top şişti!')}}
/* kesilen düz levhayı 3B parçaya çevirir: solid:{d,bv} kalınlaştırır, solid:{round:1} çubuğu yuvarlak namluya çevirir */
function solidify(st){const o=st.solid,L=st.part?(K.parts[st.part]||[]):[K.piece];L.forEach(m=>{if(!m||!m.isMesh)return;const sh=m.userData.sh||(st.shape||K.p.shape)(0);let g;
  if(o.fn){const G2=o.fn(),L2=st.part?K.parts[st.part]:null;G2.position.copy(m.position);G2.rotation.y=m.rotation.z?-m.rotation.z:0;G2.userData.sh=sh;K.work.add(G2);K.work.remove(m);if(L2){const ix=L2.indexOf(m);if(ix>=0)L2[ix]=G2}G2.scale.y=0.15;tween(0.4,k=>G2.scale.y=0.15+0.85*(1-Math.pow(1-k,3)));sparkle(G2.position.clone().add(V(0,0.04,0)),8,['#fff3c4','#ffffff'],0.02,true);return}
  if(o.round){const pts=sh.getPoints(8);let x0=9,x1=-9,y0=9,y1=-9;pts.forEach(q=>{x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)});const r=(y1-y0)*0.36,L2=x1-x0;
   g=new THREE.CylinderGeometry(r,r,L2,14);g.rotateZ(Math.PI/2);g.translate((x0+x1)/2,(y0+y1)/2,r);const rib=new THREE.CylinderGeometry(r*0.35,r*0.35,L2*0.92,8);rib.rotateZ(Math.PI/2);rib.translate((x0+x1)/2-L2*0.02,(y0+y1)/2,r*1.85);
   const mr=new THREE.CylinderGeometry(r*1.12,r*1.12,0.012,14);mr.rotateZ(Math.PI/2);mr.translate(x1-0.006,(y0+y1)/2,r);const sg=new THREE.BoxGeometry(0.006,0.004,0.012);sg.translate(x1-0.014,(y0+y1)/2,r*2.25);
   g=mergeG([g,rib,mr,sg])||g}
  else g=new THREE.ExtrudeGeometry(sh,{depth:o.d||0.02,bevelEnabled:true,bevelThickness:o.bv||0.003,bevelSize:(o.bv||0.003)*0.8,bevelSegments:3,curveSegments:12});
  const mt=Array.isArray(m.material)?m.material:[m.material];mt.forEach(q=>{if(!q||!q.color)return;if(o.brass){q.color.set('#8f6a22');q.metalness=0.6;q.roughness=0.3;q.needsUpdate=true}if(o.steel){q.color.set('#3a4048');q.metalness=0.75;q.roughness=0.3;if(q.map)q.map=null;q.needsUpdate=true}if(o.walnut){q.color.set('#2e180c');q.roughness=0.5;q.needsUpdate=true}});
  const oldTop=K.top;m.geometry.dispose&&m.geometry.dispose();m.geometry=g;m.castShadow=true;m.scale.z=0.15;tween(0.4,k=>m.scale.z=0.15+0.85*(1-Math.pow(1-k,3)));sparkle(m.position.clone().add(V(0,0.04,0)),6,['#ffffff','#dfe6ee'],0.02,true);
  if(!st.part){K.top=Y+(o.d||0.02)+(o.bv||0.003)*2}if(o.det==='rev')setTimeout(()=>{try{if(K&&!K.dead)revDetails()}catch(e){}},420)});noise(0.08,0.04,2200,1.5)}
function mergeG(a){try{if(THREE.BufferGeometryUtils&&THREE.BufferGeometryUtils.mergeBufferGeometries)return THREE.BufferGeometryUtils.mergeBufferGeometries(a.map(x=>x.index?x.toNonIndexed():x))}catch(e){}return null}

/* ---------- ortak alet animasyonu: vuruş, sarsıntı, geri tepme ---------- */
let SHK=0;
/* Vuruş: geri çekil -> hızlanarak in -> çarp -> sönerek geri tep. set(açı) aleti döndürür; o.own aynı aletin üst üste vuruşlarını ayırır. */
function strike(set,o){const H=o.own||{},id=H.sid=(H.sid||0)+1,t0=tt,a=o.wind==null?0.09:o.wind,b=a+(o.fall||0.11),D=b+(o.settle||0.28),r0=o.rest==null?o.top*0.5:o.rest,rb=o.reb==null?0.16:o.reb;let hit=false;
 const land=()=>{if(hit)return;hit=true;o.onHit&&o.onHit()};
 tween(D+0.02,()=>{if(H.sid!==id){land();return}const t=tt-t0;
  if(t<a){const u=t/a;set(r0+(o.top-r0)*(1-(1-u)*(1-u)))}
  else if(t<b){const u=(t-a)/(b-a);set(o.top+(o.hit-o.top)*Math.pow(u,o.pow||2.6))}
  else{if(!hit){set(o.hit);land()}const u=Math.min(1,(t-b)/(D-b));set(o.hit+(o.top-o.hit)*rb*Math.exp(-4*u)*Math.abs(Math.sin(u*Math.PI*1.5)))}},
 ()=>{land();if(H.sid===id&&o.done)o.done()})}
/* Çarpma: kamera hafif sarsılır, parça bir an çöküp geri gelir */
function jolt(obj,a){if(!obj||!obj.position)return;const U=obj.userData;if(!U.jT){U.jT=1;U.jb=obj.position.y}const y0=U.jb;tween(0.16,k=>{obj.position.y=y0-a*Math.sin(Math.min(1,k)*Math.PI)},()=>{obj.position.y=y0;U.jT=0})}
function impactFx(pw,obj){const p=pw*0.011;tween(0.24,k=>{SHK=p*(1-k)},()=>{SHK=0});if(obj)jolt(obj,0.0035*pw)}
/* Doğrusal zamanlı tween: fn(0..1), yumuşatma eğrisi olmadan */
function tweenLin(dur,fn,done){const t0=tt;tween(dur,()=>fn(Math.min(1,(tt-t0)/dur)),done)}

/* ---------- ürüne özel mekanikler ---------- */
function ellShape(rx,ry){const s=new THREE.Shape(),N=36;for(let i=0;i<=N;i++){const t=i/N*Math.PI*2;i?s.lineTo(Math.cos(t)*rx,Math.sin(t)*ry):s.moveTo(rx,0)}return s}
function grow3D(f0){K.is3d=true;const st=K.p.styles?(G.order.style||K.p.styles[0]):null,m=(K.p.craft||K.p.build)(K.p.sheet,st,K);K.work.children.forEach(c=>c.visible=false);m.g.position.copy(BC);K.work.add(m.g);K.m3=m;
 K.piece={material:m.um,scale:{set z(v){m.g.scale.y=1.6*v},get z(){return m.g.scale.y/1.6}}};m.g.scale.setScalar(1.6);m.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m.g);K.fullBB=bb;gF(f0||0.04);return m}
function gF(f){const g=K.m3.g;g.scale.set(1.6,1.6*Math.max(0.02,f),1.6);g.updateMatrixWorld(true);K.top=new THREE.Box3().setFromObject(g).max.y+0.002};
const angAt=p=>Math.atan2(p.z-BC.z,p.x-BC.x),wrapA=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};
function dashRing(r,y,n,col){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:col||'#fff6d8',transparent:true,opacity:0.85});for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=put(g,B(0.012,0.003,Math.PI*2*r/n*0.55),m,BC.x+Math.cos(a)*r,y,BC.z+Math.sin(a)*r);d.rotation.y=-a;d.castShadow=false}K.work.add(g);return g}
function hookClear(){K.pd=K.pm=K.pu=K.tick=K.skipFn=null;K.pdn=false;K.hy=null}
let exTm=0;function exitTap(){const e=$('exitC');if(!e.classList.contains('exa')){e.classList.add('exa');e.textContent=G.order&&G.order.free?'Çık? Malzeme iade':'Siparişten çık?';clearTimeout(exTm);exTm=setTimeout(()=>{e.classList.remove('exa');e.innerHTML='<b>✕</b>Çık'},4000);return}clearTimeout(exTm);cancelCraft()}
function cancelCraft(){if(G.phase!=='craft'||!K)return;const o=G.order;K.dead=true;hookClear();try{toolUp&&toolUp()}catch(e){}if(K.dot)K.dot.live=false;K.holding=false;K.rubbing=false;
 Object.entries(o.p.need).forEach(([k,n])=>{if(k!=='boya')G.inv[k]=(G.inv[k]||0)+n});craft.remove(K.work);actions([]);ui.act.innerHTML='';
 Q.forEach(c=>c.g.visible=true);view='home';sway=1;G.phase=o.free?'idle':'ordering';if(o.free)G.order=null;toast('Üretimden çıkıldı · malzemeler iade edildi',1800);save();refresh();
 moveCam(VIEWS.home,1.1,()=>{if(G.phase==='ordering'&&Q[0]&&Q[0].order===o)present(Q[0]);else if(G.phase==='ordering'){G.phase='idle';G.order=null;refresh()}else if(Q[0]&&Q[0].at&&G.phase==='idle')present(Q[0])})}
function fin(s,msg){if(K.dead)return;hookClear();toolUp&&toolUp();stepDone(s,msg)}

/* Sepet: şerit kesme */
function bStrips(){const st=K.st,n=st.n||6,Wd=st.W||0.48,L=st.L||0.46,w=Wd/n,x0=BC.x-Wd/2,SAW=!!st.saw,th=SAW?0.03:0.012;if(K.piece&&K.piece.visible!==undefined)K.piece.visible=false;K.hy=Y+th;
 const S=[];for(let i=0;i<n;i++){const sh=rrect(w-0.004,L,0.008),m=flat(sh,th,shade(K.p.sheet,i%2?-0.04:0.03));m.userData.sh=sh;m.position.set(x0+w*(i+0.5),Y,BC.z);K.work.add(m);S.push(m)}
 const lines=[];for(let i=1;i<n;i++){const x=x0+w*i,g=new THREE.Group(),dm=new THREE.MeshBasicMaterial({color:'#fff6d8'});for(let j=0;j<12;j++)put(g,B(0.006,0.002,0.022),dm,x,Y+th+0.002,BC.z-L/2+0.02+j*0.039).castShadow=false;K.work.add(g);lines.push({x,g,cov:new Array(16).fill(false),done:false,i,str:0,dir:0,acc:0,lz:null})}
 K.dev=0;K.devN=0;let snd=0;
 const cutAt=p=>{toolAt(p,SAW?'sw':'tw',Y+th+0.002);if(!SAW&&tt-snd>0.4){snd=tt;if(!sf('mala',0.7))sfx.cut()}let best=null,bd=9;lines.forEach(l=>{if(l.done)return;const d=Math.abs(p.x-l.x);if(d<bd){bd=d;best=l}});if(!best||Math.abs(p.z-BC.z)>L/2+0.03)return;K.dev+=Math.min(bd,0.08);K.devN++;
  if(SAW){if(bd>0.05){best.lz=null;return}if(best.lz!=null){const dz=p.z-best.lz,dr=Math.sign(dz);if(dr&&dr!==best.dir){if(best.acc>0.05){best.str++;sfx.sand();puff(V(best.x,Y+th,p.z),3,'#e8c890');best.g.children.forEach(d=>d.material.color.set(best.str>3?'#5a3a1a':'#c9a070'))}best.dir=dr;best.acc=0}best.acc+=Math.abs(dz)}best.lz=p.z;tipStep(`Testere: ${best.str}/6 · ${lines.filter(l=>l.done).length}/${n-1} kesim`);if(best.str>=6)best.cov.fill(true)}
  if(SAW||bd<0.035){if(!SAW){const j=Math.round((p.z-(BC.z-L/2))/L*15);if(j>=0&&j<16)best.cov[j]=true}const c=best.cov.filter(Boolean).length/16;
   if(c>=0.8){best.done=true;K.work.remove(best.g);sfx.pick();S.forEach((m,k)=>{const dx=k<best.i?-0.006:0.006,x1=m.position.x;tween(0.18,q=>m.position.x=x1+dx*q)});const left=lines.filter(l=>!l.done).length;tipStep(`${n-1-left}/${n-1} ${SAW?'kesim tamam':'şerit kesildi'}`);if(!left)done()}}};
 const done=()=>{const ad=K.devN?K.dev/K.devN:0.05,s=clamp(1-(ad-0.008)/0.04,0.3,1);K.parts[st.part||'serit']=S;
  S.forEach((m,j)=>{const fr=m.position.clone(),to=V(BC.x+0.47,Y+j*0.013,BC.z+0.02),r1=(j-(n-1)/2)*0.13;setTimeout(()=>tween(0.4,k=>{m.position.lerpVectors(fr,to,k);m.position.y=to.y+Math.sin(k*Math.PI)*0.06;m.scale.setScalar(1-0.4*k);m.rotation.z=r1*k}),j*70)});
  setTimeout(()=>{if(K.piece&&K.piece.visible!==undefined)K.piece.visible=true},300);fin(s,s>0.8?'Düzgün şeritler!':null)};
 K.pd=cutAt;K.pm=cutAt;K.skipFn=()=>{lines.forEach(l=>{if(!l.done){l.done=true;K.work.remove(l.g)}});done();return true}}

/* Sepet: örerek yükseltme */
function bWeave(){const n=K.st.n||3;const m=grow3D(0.03),bb=K.fullBB,R=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)/2*0.86,H=(bb.max.y-Y)*0.9;
 const sk=new THREE.Group(),sm=M(shade(K.p.sheet,-0.15),0.9);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,c=put(sk,Cy(0.007,0.009,H,6),sm,BC.x+Math.cos(a)*R,Y+H/2,BC.z+Math.sin(a)*R);c.position.y=Y;c.geometry.translate(0,H/2,0)}K.work.add(sk);sk.scale.y=0.01;tween(0.5,k=>sk.scale.y=Math.max(0.01,k));
 const ring=dashRing(R+0.13,Y+0.004,30);K.hy=Y;let tot=0,la=null,good=0,all=0,snd=0;
 const mv=p=>{const r=Math.hypot(p.x-BC.x,p.z-BC.z);toolAt(V(p.x,0,p.z),'cl',Y+0.02);all++;if(r<R*0.55||r>R+0.4){la=null;return}good+=r>R*0.8&&r<R+0.28?1:0.4;const a=angAt(p);if(la!=null){const d=Math.abs(wrapA(a-la));if(d<0.8)tot+=d}la=a;
  const pr=Math.min(1,tot/(n*Math.PI*2));gF(0.03+0.97*pr);if(tot-snd>0.45){snd=tot;sfx.stitch()}tipStep(`Tur ${Math.min(n,Math.floor(pr*n)+1)}/${n} · %${Math.round(pr*100)}`);if(pr>=1)end()};
 const end=()=>{K.work.remove(ring);tween(0.3,k=>sk.scale.y=Math.max(0.01,1-k),()=>K.work.remove(sk));const s=all?clamp(good/all*1.1,0.3,1):0.6;fin(s,'Sepet örüldü!')};
 K.pd=p=>{la=null;mv(p)};K.pm=mv;K.skipFn=()=>{gF(1);K.work.remove(ring);K.work.remove(sk)};tipStep(`Tur 1/${n} · Sepetin etrafında daire çiz`)}

/* Çömlek: çarkta şekillendirme */
function bSpin(){const m=grow3D(0.1),bb=K.fullBB,R=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)/2;m.g.position.y=Y+0.03;
 const wh=new THREE.Group();wh.position.copy(BC);put(wh,Cy(R+0.1,R+0.12,0.03,32),M('#6b4a2e',0.8),0,0.015,0);for(let i=0;i<4;i++){const b=put(wh,B(0.02,0.004,R+0.06),M('#3e2a18'),0,0.032,0);b.rotation.y=i*Math.PI/4;b.geometry.translate(0,0,(R+0.06)/2)}K.work.add(wh);
 K.hy=Y+0.03;K.sv=0;let pr=0,tin=0,ttot=0,la=null,lt=0;const LO=3.5,HI=11,MX=16;
 ui.act.innerHTML=`<div class="gauge"><div class="gz" style="left:${LO/MX*100}%;width:${(HI-LO)/MX*100}%"></div><div class="gf" id="gf"></div></div>`;
 const mv=p=>{toolAt(V(p.x,0,p.z),'cl',Y+0.05);const r=Math.hypot(p.x-BC.x,p.z-BC.z);if(r<0.05||r>R+0.45){la=null;return}const a=angAt(p),now=performance.now()/1000;if(la!=null){const dt=Math.max(0.006,now-lt),w=Math.abs(wrapA(a-la))/dt;K.sv=K.sv*0.75+Math.min(w,20)*0.25}la=a;lt=now};
 K.pd=p=>{la=null;mv(p)};K.pm=mv;K.pu=()=>{la=null};
 K.tick=dt=>{K.sv*=Math.exp(-dt*0.9);wh.rotation.y+=K.sv*dt;m.g.rotation.y+=K.sv*dt;const inb=K.sv>=LO&&K.sv<=HI;if(K.sv>0.5)ttot+=dt;if(inb){tin+=dt;pr=Math.min(1,pr+dt*0.3);gF(0.1+0.9*pr);if(Math.random()<dt*6)sfx.wax()}
  const gf=$('gf');if(gf)gf.style.width=clamp(K.sv/MX,0,1)*100+'%';tipStep(`${K.sv<LO?'Daha hızlı çevir':K.sv>HI?'Çok hızlı, yavaşla':'Güzel, şekilleniyor'} · %${Math.round(pr*100)}`);
  if(pr>=1){K.tick=null;const s=ttot?clamp(tin/ttot*1.25,0.3,1):0.7;tween(0.4,k=>{wh.scale.setScalar(Math.max(0.01,1-k));m.g.position.y=Y+0.03*(1-k)},()=>K.work.remove(wh));K.top=K.top-0.03;fin(s,'Çömlek şekillendi!')}};
 K.skipFn=()=>{gF(1);K.work.remove(wh);m.g.position.y=Y};}

/* Sabun: karıştırma */
/* Karıştırma döngü sesi: hareket ettikçe duyulur, durunca söner */
const MXL={};function mxOn(n){n=n||'karistir';let L=MXL[n];if(!L)L=MXL[n]={s:null,t:0,i:0};L.t=tt;if(!SB[n]||!AC||!G.snd)return;if(!L.s){try{L.s=playB(n,0,true);L.s.s.playbackRate.value=1}catch(e){L.s=null;return}}L.s.g.gain.setTargetAtTime(0.55,AC.currentTime,0.05);if(!L.i)L.i=setInterval(()=>{if(L.s&&tt-L.t>0.22)L.s.g.gain.setTargetAtTime(0,AC.currentTime,0.08)},120)}
function mxOff(n){const L=MXL[n||'karistir'];if(!L)return;if(L.i){clearInterval(L.i);L.i=0}if(!L.s)return;const z=L.s;L.s=null;try{z.g.gain.setTargetAtTime(0,AC.currentTime,0.06);z.s.stop(AC.currentTime+0.4)}catch(e){}}
function bStir(){const pc=K.piece;if(pc&&pc.visible!==undefined)pc.visible=false;const bw=new THREE.Group();bw.position.copy(BC);const bm=M('#e8dcc8',0.6);
 const lt=new THREE.LatheGeometry([[0,0],[0.17,0.005],[0.24,0.06],[0.27,0.15],[0.26,0.155]].map(q=>new THREE.Vector2(q[0],q[1])),28);const b=put(bw,lt,bm,0,0,0);b.material.side=THREE.DoubleSide;
 const lm=M('#f6f0e4',0.5),liq=put(bw,Cy(0.245,0.24,0.01,28),lm,0,0.115,0);const sp=[];for(let i=0;i<14;i++){const a=Math.random()*6.28,r=0.04+Math.random()*0.17,d=put(bw,Cy(0.014,0.014,0.004,8),M(i%2?'#8a63b8':'#b49ad6'),Math.cos(a)*r,0.122,Math.sin(a)*r);d.userData={a,r};sp.push(d)}
 K.work.add(bw);bw.scale.setScalar(0.01);tween(0.3,k=>bw.scale.setScalar(Math.max(0.01,k)));K.hy=Y+0.12;let tot=0,la=null,good=0,all=0,snd=0;const c0=new THREE.Color('#f6f0e4'),c1=new THREE.Color(K.p.sheet);
 const mv=p=>{const r=Math.hypot(p.x-BC.x,p.z-BC.z);toolAt(V(p.x,0,p.z),'mx',Y+0.1);if(r>0.02)TOOL.rotation.y=Math.atan2(p.x-BC.x,p.z-BC.z);all++;mxOn();if(r>0.3){la=null;return}good+=r>0.06&&r<0.24?1:0.5;const a=angAt(p);if(la!=null){const d=wrapA(a-la);if(Math.abs(d)<0.8){tot+=Math.abs(d);sp.forEach(s=>{s.userData.a+=d*0.7;s.position.x=Math.cos(s.userData.a)*s.userData.r;s.position.z=Math.sin(s.userData.a)*s.userData.r})}}la=a;
  const pr=Math.min(1,tot/(3*Math.PI*2));lm.color.copy(c0).lerp(c1,pr);sp.forEach(s=>s.scale.setScalar(Math.max(0.05,1-pr)));if(!SB.karistir&&tot-snd>0.5){snd=tot;noise(0.12,0.03,700,1.4,0,200)}tipStep(`Karıştır · %${Math.round(pr*100)}`);if(pr>=1)end()};
 const end=()=>{mxOff();const s=all?clamp(good/all*1.1,0.3,1):0.6;tween(0.3,k=>bw.scale.setScalar(Math.max(0.01,1-k)),()=>{K.work.remove(bw);if(pc&&pc.visible!==undefined)pc.visible=true});fin(s,'Karışım hazır!')};
 K.pd=p=>{la=null;mv(p)};K.pm=mv;K.skipFn=()=>{mxOff();K.work.remove(bw);if(pc&&pc.visible!==undefined)pc.visible=true};tipStep('Kasenin içinde daire çizerek karıştır')}

/* Sabun / mum: kalıba dökme */
function bPour(){const m=grow3D(0.02),bb=K.fullBB,sx=bb.max.x-bb.min.x+0.04,sz=bb.max.z-bb.min.z+0.04,sy=bb.max.y-Y+0.04,col=K.p.sheet;
 const mold=put(K.work,B(sx,sy,sz),new THREE.MeshStandardMaterial({color:'#cfe6ee',transparent:true,opacity:0.22,roughness:0.1,depthWrite:false}),BC.x,Y+sy/2,BC.z);mold.castShadow=false;
 const tgt=0.86,line=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(sx+0.004,0.001,sz+0.004)),new THREE.LineBasicMaterial({color:'#2f6b5a'}));line.position.set(BC.x,Y+(bb.max.y-Y)*tgt,BC.z);K.work.add(line);
 const pt=new THREE.Group();pt.position.set(BC.x+sx/2+0.13,Y+sy+0.16,BC.z);put(pt,Cy(0.07,0.06,0.18,14),M('#b9c2c8',0.3),0,0,0);const sp=put(pt,Cy(0.015,0.03,0.08,8),M('#b9c2c8',0.3),-0.075,0.07,0);sp.rotation.z=1.1;put(pt,new THREE.TorusGeometry(0.05,0.01,5,12,Math.PI),M('#8a9399'),0.07,0,0).rotation.z=-Math.PI/2;K.work.add(pt);
 const lip=new THREE.Object3D();lip.position.set(-0.11,0.09,0);pt.add(lip);
 glb('m_pot',()=>{try{const w=fitM('m_pot',{w:0.29});if(!w||!pt.parent)return;w.position.z=-0.07;const o=new THREE.Group();o.add(w);o.rotation.y=0.35;pt.position.x-=0.1;o.position.y=-0.09;o.traverse(x=>{if(x.isMesh)x.castShadow=true});pt.children.slice().forEach(c=>{if(c!==lip)pt.remove(c)});pt.add(o);const bb=new THREE.Box3().setFromObject(o);lip.position.set(-0.075,bb.max.y-0.004,0)}catch(e){}});
 const stm=put(K.work,Cy(0.009,0.012,1,8),M(col,0.4),0,0,0);stm.visible=false;stm.castShadow=false;
 const STM=!!K.st.steam;if(STM){pt.visible=false;mold.visible=false}let lv=0.02,pour=false,over=false,psnd=null;const pStop=()=>{if(!psnd)return;const z=psnd;psnd=null;try{z.g.gain.setTargetAtTime(0,AC.currentTime,0.06);z.s.stop(AC.currentTime+0.35)}catch(e){}};ui.act.innerHTML=`<div class="gauge"><div class="gz" style="left:80%;width:12%"></div><div class="gf" id="gf"></div></div>`;
 const b=btn(STM?'Basılı tut: buharla':'Basılı tut: dök','g');b.style.minWidth='60%';const st=on=>{pour=on;if(!on&&lv>=0.8&&!over)end()};b.onpointerdown=e=>{e.preventDefault();st(true)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{if(pour)st(false)};b.oncontextmenu=e=>e.preventDefault();ui.act.appendChild(b);
 K.pd=()=>st(true);K.pu=()=>st(false);K.hy=Y;
 K.tick=dt=>{pt.rotation.z+=((pour?1.0:0)-pt.rotation.z)*Math.min(1,dt*8);const flow=pour&&pt.rotation.z>0.6;if(flow){lv+=dt*0.3;if(!STM&&!psnd&&SB.dok&&AC&&G.snd){try{psnd=playB('dok',0.6,true)}catch(e){}}if(!psnd&&Math.random()<dt*10)noise(0.08,0.02,1200,0.8,0,500)}else pStop();gF(Math.min(lv,1));
  stm.visible=flow&&!STM;if(flow&&STM&&Math.random()<dt*14){const a=Math.random()*6.28;puff(V(BC.x+Math.cos(a)*0.25,Y+0.02,BC.z+Math.sin(a)*0.25),1,'#f4f4f4')}if(flow){pt.updateMatrixWorld(true);const sp0=K.work.worldToLocal(lip.getWorldPosition(V(0,0,0))),y1=K.top;sp0.z=BC.z;stm.position.set(sp0.x,(sp0.y+y1)/2,sp0.z);stm.scale.y=Math.max(0.01,sp0.y-y1)}
  const gf=$('gf');if(gf)gf.style.width=Math.min(100,lv*100)+'%';tipStep(lv<0.8?(STM?'Buharla · %':'Çizgiye kadar dök · %')+Math.round(lv*100):lv<=0.92?'Şimdi bırak!':'Taşıyor!');
  if(lv>1.02&&!over){over=true;pour=false;puff(V(BC.x+sx/2,Y+0.02,BC.z),10,col);sfx.bad();end()}};
 const end=()=>{K.tick=null;pStop();const s=over?0.25:clamp(1-Math.abs(lv-tgt)/0.12,0.3,1);gF(1);tween(0.3,k=>{pt.position.y+=0.02;pt.scale.setScalar(Math.max(0.01,1-k));mold.material.opacity=0.22*(1-k)},()=>{K.work.remove(pt);K.work.remove(mold);K.work.remove(line);K.work.remove(stm)});fin(s,over?(STM?'Fazla buhar!':'Taştı!'):(STM?'Kalıba oturdu!':'Tam kıvamında!'))};
 K.skipFn=()=>{pStop();gF(1);[pt,mold,line,stm].forEach(o=>K.work.remove(o))}}

/* Boks: yün doldurma */
function bStuff(){if(!K.is3d)to3D(true);const BLW=K.st.t==='blow',n=K.st.n||8;let pp=null;K.pn=0;K.pL=-1;K.pS=[];const bk=new THREE.Group();bk.position.set(BC.x+0.42,Y,BC.z-0.12);const bl=put(bk,new THREE.CylinderGeometry(0.11,0.08,0.08,14,1,true),M('#8a6a3a',0.9),0,0.04,0);bl.material.side=THREE.DoubleSide;
 if(BLW){bk.clear();pp=new THREE.Group();const ra=-(Math.PI/2-0.42);put(pp,Cy(0.008,0.009,0.45,8),M('#5a5e64',0.3),0.2,0.09,0).rotation.z=ra;put(pp,Cy(0.016,0.016,0.08,8),M('#3a2a20'),0.4,0.18,0).rotation.z=ra;put(pp,Cy(0.012,0.016,0.02,8),M('#5a5e64',0.3),0,0.004,0);K.work.add(pp);{const w=fitM('m_pipe',{rx:-Math.PI/2,h:0.5});if(w){pp.children[0].visible=pp.children[1].visible=false;const t=new THREE.Group();t.rotation.z=ra;w.position.y=0.012;t.add(w);pp.add(t)}}K.tick=()=>{pp.position.set(BC.x,K.top-0.006,BC.z)}}else for(let i=0;i<7;i++)put(bk,new THREE.SphereGeometry(0.04,7,5),M('#f3eee4',1),(Math.random()-0.5)*0.12,0.08+Math.random()*0.03,(Math.random()-0.5)*0.12);K.work.add(bk);
 const yk=K.p.id==='yastik',b=btn(BLW?'Üfle!':yk?'Tüy it!':'Yün it!','g',tap);b.style.minWidth='60%';b.classList.add('beat');ui.act.innerHTML='<div class="gauge"><div class="gf" id="gf"></div></div>';ui.act.appendChild(b);tipStep('Saniyede bir dokun · 0/'+n);
 function tap(){if(G.step!==K.st.t)return;const now=tt,dt=K.pL<0?1:now-K.pL;if(dt<0.35){toast('Çok hızlı!',500);return}K.pL=now;const sc=clamp(1-Math.abs(dt-1)/0.9,0.2,1);K.pS.push(sc);K.pn++;const k=K.pn/n;
  if(BLW){noise(0.3,0.05,600,0.7,0,300);const g=K.m3&&K.m3.g;if(g){const s0=g.scale.clone(),f=0.14+0.86*k,fx=0.62+0.38*k,s1=V(1.6*fx,1.6*f,1.6*fx);tween(0.3,q=>{g.scale.lerpVectors(s0,s1,q);g.updateMatrixWorld(true);K.top=new THREE.Box3().setFromObject(g).max.y+0.002})}}else{const t=new THREE.Group();for(let i=0;i<3;i++)put(t,new THREE.SphereGeometry(0.03,6,5),M('#f3eee4',1),(i-1)*0.025,0,(i%2)*0.02);t.position.set(bk.position.x,Y+0.12,bk.position.z);K.work.add(t);const fr=t.position.clone(),to=V(BC.x,K.top,BC.z);
  tween(0.35,q=>{t.position.lerpVectors(fr,to,q);t.position.y+=Math.sin(q*Math.PI)*0.18;t.scale.setScalar(1-0.8*q)},()=>{K.work.remove(t);sfx.thud();const g=K.m3&&K.m3.g;if(g){const s0=g.scale.clone(),f=0.14+0.86*k,fx=0.62+0.38*k,s1=V(1.6*fx,1.6*f,1.6*fx);tween(0.25,q=>{g.scale.lerpVectors(s0,s1,q);g.updateMatrixWorld(true);K.top=new THREE.Box3().setFromObject(g).max.y+0.002})}})}
  const gf=$('gf');if(gf)gf.style.width=k*100+'%';tipStep(`${sc>0.75?'Güzel ritim':'Ritmi tut'} · ${K.pn}/${n}`);if(K.pn>=n){K.defl=false;setTimeout(()=>{K.work.remove(bk);if(pp)K.work.remove(pp);fin(K.pS.reduce((a,b)=>a+b,0)/K.pS.length,BLW?'Cam şişti!':yk?'Yastık kabardı!':'Eldiven doldu!')},450)}}
 K.skipFn=()=>{K.work.remove(bk);if(pp)K.work.remove(pp);const g=K.m3&&K.m3.g;if(g)g.scale.setScalar(1.6);K.defl=false}}

/* ---------- ürüne özel mekanikler 2 ---------- */
const LP=q=>{const v=V(BC.x+q[0],K.top,BC.z+q[1]);return K.is3d?onSurf(v):v};
function shapeBB(){const pts=K.p.shape().getPoints(40);let x0=9,x1=-9,y0=9,y1=-9;pts.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)});return {x0,x1,z0:-y1,z1:-y0,w:x1-x0,l:y1-y0}}
function swingRig(n,o,ry,pad){const w=fitM(n,o);if(!w)return null;w.rotation.y=ry||0;const g=new THREE.Group(),piv=new THREE.Group();g.add(piv);piv.add(w);g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(w),cx=bb.min.x+(pad||0.035),cz=(bb.min.z+bb.max.z)/2,hx=bb.max.x-0.02,hy=(bb.min.y+bb.max.y)/2;piv.position.set(hx-cx,hy-bb.min.y,0);w.position.x-=hx;w.position.y-=hy;w.position.z-=cz;g.userData.p=piv;return g}
function visUp(o){while(o){if(o.visible===false)return false;o=o.parent}return true}
function surfY(x,z,def,ex){SRC.camera=cam;K.work.updateMatrixWorld(true);SRC.set(V(x,Y+3,z),V(0,-1,0));const hs=SRC.intersectObject(K.work,true).filter(h=>{const o=h.object;if(!o.isMesh||!visUp(o))return false;const m=o.material;if(!m||m.transparent||m.type==='MeshBasicMaterial')return false;let q=o;while(q){if(ex.includes(q)||q===TOOL)return false;q=q.parent}return true});return hs.length?Math.max(def,hs[0].point.y):def}
const METK=['bakir','pirinc','demir','celik','altin'];
function cutKind(){const st=K.st||{};if(st.hole)return 'kn';if(st.glass)return 'gc';if(st.metal)return 'ax';if(st.leather)return 'sc';if(st.wood)return 'sw';if(st.part&&METK.some(k=>K.p.need[k]))return 'sc';if(K.p.cut==='kn')return K.p.need.camur?'tw':'kn';if(METK.some(k=>K.p.need[k]))return 'ax';if(K.p.hard)return 'sw';return 'sc'}
function mkTool(kind){const g=new THREE.Group(),dk=M('#2a2420',0.7),st=M('#c8ccd0',0.25);
 if(kind==='havya'){const h=put(g,Cy(0.016,0.018,0.14,10),M('#3a6a8a',0.6),0,0.13,0.05);h.rotation.x=0.5;const s=put(g,Cy(0.005,0.006,0.1,8),st,0,0.05,0.012);s.rotation.x=0.5;const t=put(g,new THREE.ConeGeometry(0.006,0.025,8),M('#b06a2a',0.4),0,0.008,0);t.rotation.x=Math.PI}
 else if(kind==='hammer'){const piv=new THREE.Group();piv.position.x=0.27;g.add(piv);g.rotation.y=-0.5;const p=new THREE.Group();p.position.x=-0.27;piv.add(p);put(p,B(0.11,0.04,0.04),st,0,0,0);put(p,Cy(0.012,0.012,0.22,8),M('#7a4a2a'),0.07,0,0).rotation.z=Math.PI/2;p.children[1].position.x=0.13;g.userData.p=piv;{const R=swingRig(skA('cekic','m_hammer'),{rz:Math.PI/2,w:0.3},Math.PI/2,0.03);if(R){piv.visible=false;g.add(R);g.userData.p=R.userData.p;g.userData.rig=1}}}
 else if(kind==='drill'){put(g,B(0.06,0.12,0.05),M('#d07a2a',0.5),0,0.2,0);put(g,B(0.05,0.07,0.04),dk,0,0.12,0.03);const b=put(g,Cy(0.004,0.004,0.12,6),st,0,0.06,0);g.userData.bit=b}
 else if(kind==='plane'&&GLC.m_grater){const w=fitM('m_grater',{rx:-Math.PI/2,w:0.27});if(w){w.traverse(x=>{if(x.isMesh)x.castShadow=true});const o=new THREE.Group();o.add(w);o.rotation.x=-0.12;g.add(o)}}
 else if(kind==='plane'){put(g,B(0.09,0.035,0.2),M('#8a5a30',0.7),0,0.02,0);put(g,Cy(0.018,0.018,0.04,8),dk,0,0.055,0.06);put(g,B(0.07,0.03,0.02),st,0,0.045,-0.02)}
 else if(kind==='shuttle'){const s=put(g,new THREE.SphereGeometry(0.03,10,6),M('#a0703a',0.6),0,0.02,0);s.scale.set(2.4,0.6,0.7)}
 else if(kind==='gouge'&&GLC.m_spoon){const w=fitM('m_spoon',{w:0.24});if(w){w.rotation.y=Math.PI;const o=new THREE.Group();w.position.z=-0.1;o.add(w);o.rotation.x=0.28;g.add(o);kind='_sp'}}if(kind==='gouge'){put(g,Cy(0.012,0.014,0.13,8),M('#7a4a2a'),0,0.1,0.04).rotation.x=0.5;put(g,Cy(0.006,0.01,0.05,8),st,0,0.025,0.008).rotation.x=0.5}
 g.visible=false;K.work.add(g);return g}

/* Gözlük: havya ucunu dolaştırarak lehim */
function bPath(){const st=K.st,GV=!!st.grav,tool=mkTool(GV?'gouge':'havya'),N=36,P=[];(st.paths||[]).forEach(pp=>pp.forEach(q=>P.push({v:V(BC.x+q[0],K.top+0.002,BC.z+q[1]),on:false})));
 const dm=new THREE.MeshBasicMaterial({color:'#fff6d8'}),gh=new THREE.Group();P.forEach((q,i)=>{if(i%2)return;const d=put(gh,Cy(0.004,0.004,0.002,6),dm,q.v.x,q.v.y,q.v.z);d.castShadow=false});K.work.add(gh);
 let n=0,dev=0,dn=0,sm=0;const mv=p=>{tool.visible=true;tool.position.set(p.x,K.top+0.004,p.z);let best=null,bd=9;P.forEach(q=>{const d=Math.hypot(q.v.x-p.x,q.v.z-p.z);if(d<bd){bd=d;best=q}});dev+=Math.min(bd,0.06);dn++;
  if(best&&bd<0.03&&!best.on&&GV){best.on=true;n++;const gm=put(K.work,Cy(0.0045,0.0045,0.0015,6),M('#1e2024',0.5),best.v.x,best.v.y+0.001,best.v.z);gm.castShadow=false;if(Math.random()<0.4)sparkle(best.v.clone().add(V(0,0.01,0)),2,['#ffffff','#dfe6ee'],0.018,0.02);if(tt-sm>0.12){sm=tt;noise(0.05,0.03,6500,3);tone(5200+Math.random()*800,0.02,'triangle',0.012)}}
  else if(best&&bd<0.03&&!best.on){best.on=true;n++;const b=put(K.work,new THREE.SphereGeometry(0.008,6,5),new THREE.MeshStandardMaterial({color:'#c8ccd0',roughness:0.3,emissive:'#ff7a20',emissiveIntensity:1.6}),best.v.x,best.v.y+0.003,best.v.z);tween(1.2,k=>b.material.emissiveIntensity=1.6*(1-k));if(tt-sm>0.25){sm=tt;puff(V(p.x,K.top+0.03,p.z),2,'#d8d8d8');noise(0.1,0.02,2500,0.5,0,1200)}}
  tipStep(`${GV?'Gravür':'Lehim'} · %${Math.round(n/P.length*100)}`);if(n/P.length>=0.9)end()};
 const end=()=>{const s=clamp(1-(dev/Math.max(dn,1)-0.006)/0.03,0.35,1);K.work.remove(gh);tool.visible=false;fin(s,'Lehim tamam!')};
 K.pd=mv;K.pm=mv;K.pu=()=>{tool.visible=false};K.skipFn=()=>{K.work.remove(gh);K.work.remove(tool)};tipStep('Havyanın ucunu çizgide gezdir')}

/* Çekiçle zımba / perçin */
function bHammer(){const st=K.st,hits=st.hits||2,nail=st.kind==='nail',riv=st.kind==='rivet'||nail,P=st.at==='band'&&K.band?st.pts.map(([x,z])=>V(K.band.position.x+x,Y+0.012,K.band.position.z+z)):st.pts.map(LP),hm=mkTool('hammer');let i=0,h=0,sc=[],miss=0;
 const mk=new THREE.Mesh(new THREE.TorusGeometry(nail?0.02:riv?0.03:0.022,riv?0.005:0.003,5,20),new THREE.MeshBasicMaterial({color:'#ffd23a'}));mk.rotation.x=Math.PI/2;K.work.add(mk);
 const TY=P.map(v=>surfY(v.x,v.z,v.y,[hm,mk]));
 const ghost=P.map((v,k)=>{const m=put(K.work,Cy(riv?0.016:0.012,riv?0.016:0.012,0.002,10),new THREE.MeshBasicMaterial({color:'#fff6d8',transparent:true,opacity:riv?0.85:0.5}),v.x,TY[k]+0.002,v.z);m.castShadow=false;return m});
 let cur=null;const place=()=>{const v=P[i],ty=TY[i];mk.position.set(v.x,ty+0.005,v.z);cur=st.kind==='dent'?put(K.work,Cy(0.014,0.014,0.002,10),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:0.18}),v.x,v.y+0.001,v.z):nail?put(K.work,Cy(0.006,0.007,0.005,8),M('#3a3a3e',0.35),v.x,ty+0.003,v.z):riv?put(K.work,Cy(0.013,0.016,0.012,10),M('#c9a23a',0.3),v.x,ty+0.006,v.z):put(K.work,Cy(0.006,0.006,0.003,10),M('#1d1612'),v.x,v.y+0.001,v.z);tipStep(`${st.kind==='dent'?'Dövme':nail?'Çivi':riv?'Perçin':'Zımba'} ${i+1}/${P.length} · ${hits} kez vur`)};place();
 K.tick=()=>{mk.scale.setScalar(1+Math.sin(tt*8)*0.15)};
 K.pd=p=>{const v=P[i],d=Math.hypot(p.x-v.x,p.z-v.z);hm.visible=true;hm.position.set(v.x,(riv?TY[i]+0.012:v.y)+(hm.userData.rig?0.002:0.025),v.z);const P2=hm.userData.p,ok=d<=0.07,pc=(K.is3d&&K.m3)?K.m3.g:K.piece,hv=V(v.x,hm.position.y,v.z);
  strike(a=>P2.rotation.z=a,{own:hm,rest:-0.6,top:-1.42,hit:0,wind:0.08,fall:0.1,pow:2.8,reb:0.22,settle:0.26,onHit:()=>{if(ok){sf('cekic',0.55)||sfx.punch();puff(hv,3,'#c9a37a');impactFx(1,pc)}else impactFx(0.4)},done:()=>{const id=hm.sid;tween(0.16,k=>{if(hm.sid===id)P2.rotation.z=-0.9*k},()=>{if(hm.sid===id)hm.visible=false})}});
  if(!ok){miss++;sfx.bad();toast('Iskaladın',400);return}sc.push(clamp(1-d/0.07,0.3,1));h++;
  if(st.kind==='dent'){}else if(riv){cur.position.y=TY[i]+0.006-0.005*h/hits;cur.scale.set(1+0.25*h/hits,1,1+0.25*h/hits)}else cur.scale.set(1+h*0.6,1,1+h*0.6);
  if(h>=hits){h=0;ghost[i].visible=false;i++;if(i>=P.length){K.work.remove(mk);if(st.at==='band'&&K.band)K.band.scale.set(1.25,0.8,1.08);if(riv&&K.band&&!st.at){const bd=K.band;K.band=null;setTimeout(()=>K.work.remove(bd),600)}fin(clamp(avg(sc)-miss*0.05,0.2,1),st.kind==='dent'?'İyi dövüldü!':riv?'Perçinler sağlam!':'Delikler açıldı!');return}place()}};
 K.skipFn=()=>{K.work.remove(mk);K.work.remove(hm);ghost.forEach(g=>K.work.remove(g))}}

/* Cüzdan: katlama */
function bFold(){const bb=shapeBB(),w=bb.w,l=bb.l,th=K.p.wood?0.03:0.012,col=K.p.sheet;if(K.piece&&K.piece.visible!==undefined)K.piece.visible=false;K.work.updateMatrixWorld(true);K.work.children.forEach(c=>{if(!c.visible||c===TOOL)return;const b2=new THREE.Box3().setFromObject(c);if(b2.isEmpty())return;const cx=(b2.min.x+b2.max.x)/2,cz=(b2.min.z+b2.max.z)/2;if(Math.abs(cx-BC.x)<w/2+0.08&&Math.abs(cz-BC.z)<l/2+0.08&&b2.max.y<Y+0.08)c.visible=false});
 const bot=flat(rrect(w,l/2,0.02),th,col);bot.position.set(BC.x,Y,BC.z+l/4);K.work.add(bot);const pv=new THREE.Group();pv.position.set(BC.x,Y+th,BC.z);K.work.add(pv);const fl=flat(rrect(w,l/2,0.02),th,shade(col,0.06));fl.position.set(0,-th,-l/4);pv.add(fl);
 const ar=dashRing(0.03,Y+0.004,1);K.work.remove(ar);let ang=0,z0=null;K.hy=Y+th;
 K.pd=p=>{z0=p.z};K.pm=p=>{if(z0==null)return;ang=clamp((p.z-(BC.z-l/4))/(l/2),0,1)*Math.PI;pv.rotation.x=ang;toolAt(V(p.x,0,p.z),'cl',Y+0.04+Math.sin(ang)*l/4);tipStep(`Katla · %${Math.round(ang/Math.PI*100)}`)};
 K.pu=()=>{if(ang>=Math.PI*0.9){const a0=ang;tween(0.15,k=>pv.rotation.x=a0+(Math.PI-a0)*k,()=>{sfx.thud();puff(V(BC.x,Y+th*2,BC.z+l/4),5)});K.top=Y+th*2+0.001;fin(clamp(ang/Math.PI,0.5,1),'Düzgün katlandı!')}else{const a0=ang;tween(0.25,k=>pv.rotation.x=a0*(1-k));ang=0}};
 K.skipFn=()=>{pv.rotation.x=Math.PI;K.top=Y+th*2+0.001};tipStep('Üst yarıyı tutup aşağı katla')}

/* Bağcık geçirme */
function bLace(){const P=K.st.pts.map(LP);P.forEach(v=>v.y=surfY(v.x,v.z,v.y,[]));let i=1,miss=0;const PR=!!K.st.pairs;const ey=P.map(v=>put(K.work,new THREE.TorusGeometry(PR?0.006:0.01,0.0025,5,12),M('#8d939a',0.3),v.x,v.y+0.002,v.z));ey.forEach(e=>e.rotation.x=Math.PI/2);
 let live=null;const lm=PR?'#9aa3ad':'#f4f0e6',seg=(a,b)=>{const g=lineSeg(K.work,a,b,lm,PR?0.005:0.008);g.position.y=Math.max(a.y,b.y)+0.006;return g};
 /* hedef: sıradaki delik altın halkayla yanıp söner, başlangıç yeşil; aralarında kesik kılavuz çizgi */
 const tg=put(K.work,new THREE.RingGeometry(0.016,0.024,24),new THREE.MeshBasicMaterial({color:'#ffd24a',transparent:true,opacity:0.9,depthWrite:false,side:THREE.DoubleSide}),0,0,0);tg.rotation.x=-Math.PI/2;tg.renderOrder=6;
 const st0=put(K.work,new THREE.RingGeometry(0.012,0.018,20),new THREE.MeshBasicMaterial({color:'#4fd38a',transparent:true,opacity:0.9,depthWrite:false,side:THREE.DoubleSide}),0,0,0);st0.rotation.x=-Math.PI/2;st0.renderOrder=6;
 let guide=null;const mark=()=>{if(guide){K.work.remove(guide);guide=null}if(i>=P.length){tg.visible=st0.visible=false;return}const a=P[i-1],b=P[i];tg.position.set(b.x,b.y+0.004,b.z);st0.position.set(a.x,a.y+0.004,a.z);
  const pts=[];const n=Math.max(4,Math.round(a.distanceTo(b)/0.03));for(let k=0;k<=n;k+=2){const q=a.clone().lerp(b,k/n),r=a.clone().lerp(b,Math.min(1,(k+1)/n));pts.push(q,r)}const gg=new THREE.BufferGeometry().setFromPoints(pts);guide=new THREE.LineSegments(gg,new THREE.LineBasicMaterial({color:'#ffe9a8',transparent:true,opacity:0.8}));guide.position.y=0.004;K.work.add(guide)};mark();
 const mv=p=>{if(i>=P.length)return;const a=P[i-1],q=V(p.x,a.y,p.z);if(live)K.work.remove(live);live=seg(a,q);toolAt(V(p.x,0,p.z),'nd',a.y+0.01);const b=P[i];if(Math.hypot(p.x-b.x,p.z-b.z)<(PR?0.045:0.035)){K.work.remove(live);live=null;seg(a,b);sfx.stitch();if(PR)tone(330+i*60,0.25,'triangle',0.04);ringPulse(V(b.x,b.y+0.004,b.z),0.04,'#fff1c0');i++;if(PR&&i%2===0&&i<P.length)i++;
  tipStep(PR?`Tel ${Math.floor(i/2)}/${P.length/2} · yeşilden altın halkaya sürükle`:`Bağcık ${i-1}/${P.length-1}`);mark();if(i>=P.length){K.work.remove(tg);K.work.remove(st0);fin(clamp(1-miss*0.08,0.3,1),PR?'Teller takıldı!':'Bağcık geçti!')}}};
 K.tick=()=>{const k=0.6+0.4*Math.sin(tt*7);tg.material.opacity=k;tg.scale.setScalar(1+0.2*Math.sin(tt*7))};
 K.pd=mv;K.pm=mv;K.pu=()=>{if(live){K.work.remove(live);live=null;miss++}};K.skipFn=()=>{if(live)K.work.remove(live);K.work.remove(tg);K.work.remove(st0);if(guide)K.work.remove(guide)};tipStep(PR?'Teli yeşil halkadan altın halkaya sürükle':'Bağcığı sıradaki deliğe sürükle')}

/* Atkı: tezgâhta dokuma */
function bShuttle(){const n=K.st.n||10,bb=shapeBB(),W=bb.w,L=bb.l,sh=mkTool('shuttle'),rows=[],z0=BC.z+bb.z0;let side=0,dz=0,dn=0;K.hy=Y+0.012;
 const warp=new THREE.Group(),wm=M(shade(K.p.sheet,-0.2));for(let j=0;j<9;j++)put(warp,B(0.003,0.004,L+0.06),wm,BC.x-W/2+W*j/8,Y+0.002,BC.z+(bb.z0+bb.z1)/2);K.work.add(warp);
 const add=()=>{const k=rows.length,r=put(K.work,B(W,0.012,L/n+0.002),M(shade(K.p.sheet,k%2?-0.05:0.04),0.95),BC.x,Y+0.006,z0+L/n*(k+0.5));r.scale.x=0.01;tween(0.2,q=>r.scale.x=Math.max(0.01,q));rows.push(r);tipStep(`Sıra ${rows.length}/${n}`);sf('dokuma',0.4)||sfx.brush();if(rows.length>=n)end()};
 const mv=p=>{const zc=z0+L/n*(rows.length+0.5);sh.visible=true;sh.position.set(clamp(p.x,BC.x-W/2-0.08,BC.x+W/2+0.08),Y+0.014,zc);dz+=Math.min(Math.abs(p.z-zc),0.1);dn++;const s=p.x<BC.x-W*0.35?-1:p.x>BC.x+W*0.35?1:0;if(s&&s!==side){if(side!==0)add();side=s}};
 const end=()=>{rows.forEach(r=>K.work.remove(r));K.work.remove(warp);sh.visible=false;K.piece=flat(K.p.shape(),K.p.wood?0.03:0.012,K.p.sheet);K.piece.position.copy(BC);K.work.add(K.piece);fin(clamp(1-(dz/Math.max(dn,1)-0.03)/0.08,0.35,1),'Kumaş dokundu!')};
 K.pd=mv;K.pm=mv;K.skipFn=()=>{rows.forEach(r=>K.work.remove(r));K.work.remove(warp);K.piece=flat(K.p.shape(),K.p.wood?0.03:0.012,K.p.sheet);K.piece.position.copy(BC);K.work.add(K.piece)};tipStep('Mekiği bir uçtan diğerine kaydır')}

/* Kaşık: oyma kalemiyle oyma */
function bChisel(){const g=mkTool('gouge'),cells=[],cc=K.st.c||[0,0.2],rr2=K.st.r||[0.085,0.13];for(let x=cc[0]-rr2[0];x<=cc[0]+rr2[0];x+=0.022)for(let y=cc[1]-rr2[1];y<=cc[1]+rr2[1];y+=0.022)if(((x-cc[0])/rr2[0])**2+((y-cc[1])/rr2[1])**2<1)cells.push({p:V(BC.x+x,K.top,BC.z-y),on:false});
 const dm=new THREE.MeshBasicMaterial({color:'#5a3a1a',transparent:true,opacity:0.55});cells.forEach(c=>{c.m=put(K.work,Cy(0.005,0.005,0.002,6),dm,c.p.x,c.p.y+0.001,c.p.z);c.m.castShadow=false});
 const hol=put(K.work,Cy(0.085,0.085,0.003,24),new THREE.MeshStandardMaterial({color:shade(K.p.sheet,-0.35),transparent:true,opacity:0}),BC.x+cc[0],K.top+0.001,BC.z-cc[1]);hol.scale.x=rr2[0]/0.085;hol.scale.z=rr2[1]/0.085;let taps=0,rm=0;
 K.pd=p=>{taps++;g.visible=true;g.position.set(p.x,K.top+0.02,p.z);let got=0;cells.forEach(c=>{if(!c.on&&Math.hypot(c.p.x-p.x,c.p.z-p.z)<0.04){c.on=true;got++;rm++;K.work.remove(c.m)}});
  const fxh=()=>{if(got){sfx.skive();impactFx(0.45,K.piece);const ch=put(K.work,new THREE.TorusGeometry(0.012,0.004,4,8,Math.PI*1.3),M(shade(K.p.sheet,0.1)),p.x,K.top+0.01,p.z);const a=Math.random()*6.28;tween(0.5,k=>{ch.position.set(p.x+Math.cos(a)*0.12*k,K.top+0.01+Math.sin(k*Math.PI)*0.08,p.z+Math.sin(a)*0.12*k);ch.rotation.x+=0.3},()=>K.work.remove(ch))}else sfx.tap()};strike(a=>g.position.y=K.top+0.02+a*0.03,{own:g,rest:0.2,top:1,hit:-0.5,wind:0.06,fall:0.07,pow:2.4,reb:0.25,settle:0.2,onHit:fxh,done:()=>{g.visible=false}});
  const pr=rm/cells.length;hol.material.opacity=0.85*pr;tipStep(`Oyma · %${Math.round(pr*100)}`);if(pr>=0.9){cells.forEach(c=>{if(!c.on)K.work.remove(c.m)});fin(clamp(cells.length/(taps*3)*1.2,0.35,1),'Çukur oyuldu!')}};
 K.skipFn=()=>{cells.forEach(c=>K.work.remove(c.m));hol.material.opacity=0.85};tipStep('Kaşığın çukuruna kalemle vur')}

/* Kesme tahtası: rende */
function bPlane(){const n=K.st.n||6,bb=shapeBB(),L=bb.l,tl=mkTool('plane'),mat=K.piece&&K.piece.material;let s0=null,cnt=0,dx=0,dn=0,lx=0;const c0=mat?mat.color.clone():null,c1=new THREE.Color(shade(K.p.sheet,0.12));
 const mv=p=>{tl.visible=true;if(tl.userData.lz!=null)tl.rotation.x+=(clamp((p.z-tl.userData.lz)*7,-0.13,0.13)-tl.rotation.x)*0.3;tl.userData.lz=p.z;tl.position.set(p.x,K.top,p.z);if(Math.abs(p.z-(tl.userData.pz??p.z))>0.002)mxOn('rende');tl.userData.pz=p.z;if(s0==null){s0=p.z;lx=p.x;return}dx+=Math.min(Math.abs(p.x-lx),0.1);dn++;if(Math.abs(p.z-s0)>=L*0.7){cnt++;s0=p.z;if(!SB.rende)sfx.skive();jolt(K.piece,0.001);
  const sv=put(K.work,new THREE.TorusGeometry(0.02,0.006,4,10,Math.PI*1.6),M(shade(K.p.sheet,0.15)),p.x,K.top+0.04,p.z);tween(0.6,k=>{sv.position.y=K.top+0.04+k*0.1;sv.position.x=p.x+0.1*k;sv.rotation.z+=0.2;sv.scale.setScalar(1-0.5*k)},()=>K.work.remove(sv));
  if(mat)mat.color.copy(c0).lerp(c1,cnt/n);tipStep(`Rende ${cnt}/${n}`);if(cnt>=n){tl.visible=false;mxOff('rende');fin(clamp(1-(dx/Math.max(dn,1)-0.005)/0.03,0.35,1),'Pürüzsüz yüzey!')}}};
 K.pd=p=>{s0=null;mv(p)};K.pm=mv;K.pu=()=>{s0=null;mxOff('rende');tl.visible=false;tl.userData.lz=null;tl.rotation.x=0};K.skipFn=()=>{mxOff('rende');K.work.remove(tl)};tipStep('Rendeyi tahta boyunca baştan sona it')}

/* Matkap ile delme */
function bDrill(){const P=K.st.pts.map(LP),dr=mkTool('drill');if(K.st.hy!=null)P.forEach(v=>v.y=Y+K.st.hy);
 /* delik, altındaki parçanın yüzeyine oturur ve o parçaya bağlanır (parça taşınınca delik de gider) */
 const HT=P.map(v=>{const rc=new THREE.Raycaster(V(v.x,Y+1,v.z),V(0,-1,0));rc.camera=cam;const h=rc.intersectObjects(K.work.children.filter(o=>o!==dr&&o.visible),true).find(x=>x.object.visible&&!(x.object.material&&x.object.material.transparent&&x.object.material.opacity<0.5));if(h){v.y=h.point.y;let o=h.object;while(o.parent&&o.parent!==K.work)o=o.parent;return o}return null});
 const mkHole=(k,s)=>{const v=P[k],h=put(K.work,Cy(0.008,0.008,0.004,12),M('#1d1612',0.95),v.x,v.y+0.0015,v.z);h.castShadow=false;const r=put(K.work,new THREE.RingGeometry(0.0085,0.0115,14),M('#6b5a4a',0.9),v.x,v.y+0.0022,v.z);r.rotation.x=-Math.PI/2;r.castShadow=false;r.scale.setScalar(s);if(HT[k]){HT[k].attach(h);HT[k].attach(r)}return [h,r]};let i=0,dp=0,on=false,sc=[],sp=0,mvg=false;
 ui.act.innerHTML=`<div class="gauge"><div class="gz" style="left:75%;width:15%"></div><div class="gf" id="gf"></div></div>`;
 const b=btn('Basılı tut: del','g');b.style.minWidth='60%';const set=v=>{on=v;if(!v&&dp>0.05)rel()};b.onpointerdown=e=>{e.preventDefault();set(true)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{if(on)set(false)};b.oncontextmenu=e=>e.preventDefault();ui.act.appendChild(b);
 const show=()=>{const v=P[i];if(!dr.visible){dr.visible=true;dr.position.set(v.x,v.y+0.02,v.z)}else{const a=dr.position.clone(),b=V(v.x,v.y+0.02,v.z);mvg=true;tween(0.25,k=>{dr.position.lerpVectors(a,b,k);dr.position.y+=Math.sin(k*Math.PI)*0.05},()=>{mvg=false})}tipStep(`Delik ${i+1}/${P.length} · yeşilde bırak`)};show();let hole=null;
 const rel=()=>{impactFx(dp>1?0.9:0.25,K.piece);const v=P[i],s=dp>1?0.15:clamp(1-Math.abs(dp-0.82)/0.3,0.25,1);sc.push(s);if(dp>1){puff(v,6,'#c9a37a');sfx.bad();toast('Fazla deldin!',600)}else sfx.pick();dp=0;i++;hole=null;const gf=$('gf');if(gf)gf.style.width='0%';if(i>=P.length){dr.visible=false;K.tick=null;fin(avg(sc),'Delikler hazır!')}else show()};
 K.tick=dt=>{const bit=dr.userData.bit;sp+=((on?44:0)-sp)*Math.min(1,dt*(on?9:4));bit.rotation.y+=dt*sp;if(on&&!mvg&&P[i]){dr.position.x=P[i].x+Math.sin(tt*95)*0.0007;dr.position.z=P[i].z+Math.cos(tt*83)*0.0007}if(on){dp+=dt*0.45;const v=P[i];dr.position.y=v.y+0.02-0.015*Math.min(dp,1);if(!hole)hole=mkHole(i,0.01);const q=Math.min(dp,1.2);hole[0].scale.set(q,1,q);hole[1].scale.setScalar(Math.max(0.01,q));if(Math.random()<dt*12)puff(V(v.x,v.y+0.01,v.z),1,'#e8d8b8');if(Math.random()<dt*8)noise(0.06,0.02,3000,0.5,0,1500)}
  const gf=$('gf');if(gf)gf.style.width=Math.min(100,dp*100)+'%';if(dp>1.05&&on){on=false;rel()}};
 K.pd=()=>set(true);K.pu=()=>{if(on)set(false)};K.skipFn=()=>{K.work.remove(dr);for(let k=i+(hole?1:0);k<P.length;k++)mkHole(k,1)}}

/* Tespih: elektrikli zımparada boncuk yuvarlama */
/* Taç: zigzag kesim, kaynak, taş yerleştirme, halka kıvırma · Tornavida */
const ZZ={w:0.56,n:8,h:0.05},zzPts=()=>{const a=[];for(let i=0;i<=ZZ.n*2;i++)a.push([-ZZ.w/2+i*ZZ.w/(ZZ.n*2),i%2?ZZ.h:0]);return a};
function zigMesh(col,cut){const s=new THREE.Shape(),hw=ZZ.w/2;s.moveTo(-hw,-0.035);s.lineTo(hw,-0.035);if(cut){const p=zzPts();for(let i=p.length-1;i>=0;i--)s.lineTo(p[i][0],p[i][1])}else{s.lineTo(hw,ZZ.h);s.lineTo(-hw,ZZ.h)}s.lineTo(-hw,-0.035);
 const g=new THREE.ExtrudeGeometry(s,{depth:0.006,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,M(col,0.4));m.castShadow=true;return m}
function crownSt(){if(!K.crown){K.crown={g:new THREE.Group()};K.crown.g.position.set(BC.x,K.top-0.004,BC.z-0.07);K.work.add(K.crown.g)}return K.crown}
function pathFollow(pts,tolD,onHit,onEnd){const P=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/0.01));for(let j=0;j<n;j++)P.push({x:a[0]+(b[0]-a[0])*j/n,z:a[1]+(b[1]-a[1])*j/n,on:false})}P.push({x:pts[pts.length-1][0],z:pts[pts.length-1][1],on:false});
 const dm=new THREE.MeshBasicMaterial({color:'#fff6d8'}),gh=new THREE.Group();P.forEach((q,i)=>{if(i%2)return;put(gh,Cy(0.004,0.004,0.002,6),dm,q.x,K.top+0.006,q.z).castShadow=false});K.work.add(gh);let n=0,dev=0,dn=0;
 const mv=p=>{let best=null,bd=9;P.forEach(q=>{const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd){bd=d;best=q}});dev+=Math.min(bd,0.06);dn++;if(best&&bd<tolD){P.forEach(q=>{if(!q.on&&Math.hypot(q.x-p.x,q.z-p.z)<tolD){q.on=true;n++;onHit(q)}})}
  const k=n/P.length;tipStep(`%${Math.round(k*100)}`);if(k>=0.9){hookClear();K.work.remove(gh);onEnd(clamp(1-(dev/Math.max(dn,1)-0.006)/0.03,0.35,1))}};return {mv,gh}}
function bZig(){moveCam({p:V(0,2.2,2.05),l:V(0,Y,BC.z-0.08)},0.6);const C=crownSt(),col=K.p.sheet;if(C.zig)C.g.remove(C.zig);C.zig=zigMesh(col,false);C.g.add(C.zig);const pts=zzPts().map(q=>[BC.x+q[0],BC.z-0.07-q[1]]);let snd=0;
 const pf=pathFollow(pts,0.03,q=>{},s=>{toolUp();C.g.remove(C.zig);C.zig=zigMesh(col,true);C.g.add(C.zig);const off=zigMesh(col,false);off.material=M(col,0.4);off.position.y=-0.001;C.g.add(off);tween(0.5,k=>{off.position.z=-0.05*k;off.scale.setScalar(Math.max(0.01,1-k))},()=>C.g.remove(off));sfx.good();moveCam(VIEWS.bench,0.6);fin(s,'Zigzag kesildi!')});
 K.pd=K.pm=p=>{toolAt(p,'sc');if(tt-snd>0.17){snd=tt;sfx.cut()}pf.mv(p)};K.pu=()=>toolUp();K.skipFn=()=>{moveCam(VIEWS.bench,0.5);K.work.remove(pf.gh);C.g.remove(C.zig);C.zig=zigMesh(col,true);C.g.add(C.zig)};tipStep('Demir makasıyla zigzag çizgiyi takip et')}
let WLD=null;function weldRig(){const bp=V(BC.x+0.46,Y,BC.z+0.22),g=new THREE.Group();K.work.add(g);const TB=new THREE.Group();TB.position.copy(bp);g.add(TB);
 {const w=fitM('solder',{w:0.26});if(w){w.rotation.y=-Math.PI/2;TB.add(w)}else{put(TB,B(0.2,0.1,0.14),M('#3a6ac0',0.5),0,0.05,0)}}
 const TH=new THREE.Group(),hi=new THREE.Group();hi.rotation.x=0.6;TH.add(hi);g.add(TH);put(hi,Cy(0.004,0.006,0.06,8),M('#c8ccd0',0.25),0,0.03,0);put(hi,Cy(0.014,0.012,0.09,10),M('#2a4a9a',0.5),0,0.1,0);put(hi,Cy(0.015,0.015,0.02,10),M('#1a1a1a',0.6),0,0.155,0);
 const tip=put(hi,new THREE.SphereGeometry(0.008,8,6),new THREE.MeshBasicMaterial({color:'#ff9a40'}),0,0,0);const hose=new THREE.Mesh(new THREE.BufferGeometry(),M('#1e1e1e',0.7));g.add(hose);
 const at=(x,z,on)=>{TH.position.set(x,K.top+0.012,z);TH.rotation.y=Math.atan2(bp.x-x,bp.z-z);tip.visible=!!on;tip.scale.setScalar(on?0.8+Math.random()*0.6:1);TH.updateMatrixWorld(true);const e=hi.localToWorld(V(0,0.165,0)),a=V(bp.x-0.06,Y+0.06,bp.z),c=a.clone().add(e).multiplyScalar(0.5);c.y=Math.max(a.y,e.y)+0.08;hose.geometry.dispose();hose.geometry=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,c,e),18,0.006,6,false)};
 at(bp.x-0.14,bp.z-0.02,false);return {g,at}}
function bWeld(){const C=crownSt(),rig=weldRig(),z=BC.z-0.035,pts=[[BC.x-ZZ.w/2+0.01,z],[BC.x+ZZ.w/2-0.01,z]];let sm=0;
 const pf=pathFollow(pts,0.02,q=>{const b=put(C.g,new THREE.SphereGeometry(0.006,6,5),new THREE.MeshStandardMaterial({color:'#d8c070',roughness:0.3,emissive:'#ff7a20',emissiveIntensity:1.8}),q.x-C.g.position.x,0.004,q.z-C.g.position.z);b.scale.set(1.4,0.6,1);tween(1.4,k=>b.material.emissiveIntensity=1.8*(1-k))},
  s=>{rig.at(BC.x+0.32,BC.z+0.2,false);setTimeout(()=>{if(K.dead)return;K.work.remove(rig.g)},500);sfx.good();fin(s,'Plakalar kaynaklandı!')});
 const mv=p=>{rig.at(p.x,p.z,true);if(tt-sm>0.12){sm=tt;puff(V(p.x,K.top+0.02,p.z),3,Math.random()<0.5?'#ffd27a':'#fff2c0');noise(0.09,0.03,3200,0.5,0,1600)}pf.mv(p)};
 K.pd=K.pm=mv;K.pu=()=>{};K.skipFn=()=>{K.work.remove(pf.gh);K.work.remove(rig.g)};tipStep('Kaynak ucunu iki plakanın birleşim çizgisinde gezdir')}
function bGems(){const C=crownSt(),cols=['#c0392b','#2e8b57','#2f5fb3','#c0392b','#2e8b57','#2f5fb3','#c0392b'],N=7,top=K.top+0.01,S2=[],G2=[];let t0=tt,miss=0,cur=null;
 for(let i=0;i<N;i++){const x=BC.x-0.21+i*0.07,z=BC.z;const r=put(K.work,new THREE.TorusGeometry(0.011,0.0025,5,14),new THREE.MeshBasicMaterial({color:'#fff6d8'}),x,top,z);r.rotation.x=Math.PI/2;S2.push({x,z,r,full:false})}
 const tray=put(K.work,Cy(0.1,0.11,0.02,16),M('#6b4528'),BC.x+0.42,Y+0.01,BC.z+0.1);
 cols.forEach((c,i)=>{const a=i/N*Math.PI*2,hx=BC.x+0.42+Math.cos(a)*0.055,hz=BC.z+0.1+Math.sin(a)*0.055,m=put(K.work,new THREE.OctahedronGeometry(0.012,0),M(c,0.15),hx,Y+0.035,hz);m.scale.y=0.75;G2.push({m,hx,hz,done:false})});
 K.tick=()=>S2.forEach(s=>{if(!s.full)s.r.scale.setScalar(1+Math.sin(tt*7)*0.15)});
 K.pd=p=>{let b=null,bd=0.05;G2.forEach(g=>{if(g.done)return;const d=Math.hypot(g.m.position.x-p.x,g.m.position.z-p.z);if(d<bd){bd=d;b=g}});cur=b;if(b)sfx.pick()};
 K.pm=p=>{if(cur)cur.m.position.set(p.x,top+0.03,p.z)};
 K.pu=()=>{if(!cur)return;const g=cur;cur=null;let s=null,sd=0.045;S2.forEach(q=>{if(q.full)return;const d=Math.hypot(q.x-g.m.position.x,q.z-g.m.position.z);if(d<sd){sd=d;s=q}});const a=g.m.position.clone();
  if(!s){miss++;tween(0.25,k=>g.m.position.lerpVectors(a,V(g.hx,Y+0.035,g.hz),k));return}s.full=true;g.done=true;s.r.visible=false;sfx.punch();const b=V(s.x,top-0.002,s.z);tween(0.18,k=>g.m.position.lerpVectors(a,b,k),()=>{K.work.remove(g.m);C.g.add(g.m);g.m.position.set(s.x-C.g.position.x,0.008,s.z-C.g.position.z);(C.gems=C.gems||[]).push(g.m.material.color.getHexString())});
  const left=S2.filter(q=>!q.full).length;tipStep(`Taş ${N-left}/${N}`);if(!left){K.tick=null;hookClear();K.work.remove(tray);fin(clamp(1.2-(tt-t0)/(N*2.5)-miss*0.05,0.4,1),'Taşlar yerinde!')}};
 K.skipFn=()=>{S2.forEach(s=>K.work.remove(s.r));G2.forEach(g=>{if(!g.done)K.work.remove(g.m)});K.work.remove(tray)};tipStep('Tepsideki taşları tutup parlayan yuvalara bırak')}
function bRoll(){moveCam({p:V(0,1.95,2.5),l:V(0,Y+0.05,BC.z-0.06)},0.7);const C=crownSt(),col=K.p.sheet,L=ZZ.w,h=0.07,gems=(C.gems&&C.gems.length?C.gems:['c0392b','2e8b57','2f5fb3']);if(K.piece)K.piece.visible=false;C.g.visible=false;
 const mat=M(col,0.35);mat.side=THREE.DoubleSide;const R=new THREE.Group();K.work.add(R);let acc=0,la=null,t0=tt,ok=0,all=0;
 const draw=th=>{R.clear();const r=L/th;R.position.set(BC.x,K.top,BC.z-r+0.04);put(R,new THREE.CylinderGeometry(r,r,h,48,1,true,-th/2,th),mat,0,h/2,0);
  for(let i=0;i<ZZ.n;i++){const a=-th/2+(i+0.5)/ZZ.n*th,c=put(R,new THREE.ConeGeometry(0.016,ZZ.h,4),mat,Math.sin(a)*r,h+ZZ.h/2,Math.cos(a)*r);c.rotation.y=a}
  for(let i=0;i<7;i++){const a=-th/2+(i+1)/8*th;put(R,new THREE.OctahedronGeometry(0.011,0),M('#'+gems[i%gems.length],0.15),Math.sin(a)*(r+0.004),h/2,Math.cos(a)*(r+0.004))}};
 const th0=0.25;draw(th0);let lastDraw=0;
 K.pd=p=>{la=Math.atan2(p.z-(BC.z-0.05),p.x-BC.x)};
 K.pm=p=>{toolAt(V(p.x,0,p.z),'cl',K.top+0.05);if(la==null)return;const a=Math.atan2(p.z-(BC.z-0.05),p.x-BC.x);let d=a-la;d=Math.atan2(Math.sin(d),Math.cos(d));la=a;all++;if(Math.hypot(p.x-BC.x,p.z-BC.z)<0.4)ok++;acc+=Math.abs(d);
  const k=Math.min(1,acc/(Math.PI*2*1.3)),th=th0+(Math.PI*2-th0)*k;if(tt-lastDraw>0.05||k>=1){lastDraw=tt;draw(th)}tipStep(`Kıvırma %${Math.round(k*100)}`);if(tt-(K.rsn||0)>0.25){K.rsn=tt;noise(0.12,0.03,500,0.4,0,200)}
  if(k>=1){hookClear();toolUp();sfx.good();moveCam(VIEWS.bench,0.6);fin(clamp(1.25-(tt-t0)/8-(all?(1-ok/all)*0.3:0),0.4,1),'Taç halkası tamam!')}};
 K.pu=()=>{la=null;toolUp()};K.skipFn=()=>{draw(Math.PI*2);moveCam(VIEWS.bench,0.5)};tipStep('Parmağınla plakanın etrafında daire çizerek kıvır')}/* Ahşap kalemlik: şeridi buharla ısıt, sonra daire çizerek silindire bük */
function bWoodBend(){toolUp();const col=K.p.sheet,L=0.5,h=0.13,base=V(BC.x,K.top,BC.z);if(K.piece)K.piece.visible=false;
 const wm=M(col,0.85);wm.side=THREE.DoubleSide;const R=new THREE.Group();K.work.add(R);let heat=0,acc=0,la=null,ph='heat',t0=tt,ok=0,all=0,hold=false;
 const draw=th=>{R.clear();if(th<0.02){put(R,B(L,h,0.012),wm,0,h/2,0);return}const r=L/th;R.position.set(base.x,base.y,base.z-r+0.02);const c=put(R,new THREE.CylinderGeometry(r,r,h,48,1,true,-th/2,th),wm,0,h/2,0);c.castShadow=true;
  if(th>Math.PI*1.95){const b=put(R,Cy(r,r,0.01,32),M(col,0.85),0,0.005,0);b.castShadow=true}};
 R.position.copy(base);R.rotation.x=0;draw(0);
 const kt=new THREE.Group();kt.position.set(BC.x+0.42,Y,BC.z+0.18);K.work.add(kt);put(kt,Cy(0.07,0.09,0.12,14),M('#5a5f66',0.4),0,0.06,0);put(kt,Cy(0.015,0.02,0.09,8),M('#5a5f66',0.4),-0.07,0.1,0).rotation.z=1.1;put(kt,Cy(0.03,0.07,0.02,14),M('#3a3e44',0.4),0,0.125,0);
 ui.act.innerHTML='<div class="gauge"><div class="gf" id="gf" style="width:0%;background:linear-gradient(90deg,#bfe3f2,#e9a65a)"></div></div>';const b=btn('♨️ Buharla (basılı tut)','g',()=>{});b.style.minWidth='60%';b.onpointerdown=e=>{e.preventDefault();hold=true};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{hold=false};b.oncontextmenu=e=>e.preventDefault();ui.act.appendChild(b);
 K.tick=dt=>{dt=dt||0.016;if(ph!=='heat')return;if(Math.random()<0.35)puff(V(kt.position.x-0.13,Y+0.2,kt.position.z-0.02),1,'#f4f7f8');
  if(hold){heat=Math.min(1,heat+dt/2.2);for(let i=0;i<2;i++)if(Math.random()<0.6)puff(V(base.x+(Math.random()-0.5)*L,K.top+0.06+Math.random()*0.05,base.z+(Math.random()-0.5)*0.02),1,'#eef3f6');if(Math.random()<0.1)noise(0.3,0.015,3000,0.8)}
  wm.color.set(col).lerp(new THREE.Color('#5a3a20'),heat*0.35);const g=$('gf');if(g)g.style.width=(heat*100)+'%';tipStep(hold?`Isınıyor · %${Math.round(heat*100)}`:'Butona basılı tut, buhar tahtayı yumuşatsın');
  if(heat>=1){ph='bend';ui.act.innerHTML='';sfx.good();tween(0.4,k=>kt.scale.setScalar(Math.max(0.01,1-k)),()=>K.work.remove(kt));tipStep('Tahta yumuşadı · parmağınla daire çizerek bük')}};
 K.pd=p=>{if(ph==='bend')la=Math.atan2(p.z-base.z,p.x-base.x)};
 K.pm=p=>{if(ph!=='bend'||la==null)return;toolAt(V(p.x,0,p.z),'cl',K.top+0.08);const a=Math.atan2(p.z-base.z,p.x-base.x);let d=a-la;d=Math.atan2(Math.sin(d),Math.cos(d));la=a;all++;if(Math.hypot(p.x-base.x,p.z-base.z)<0.45)ok++;acc+=Math.abs(d);
  const k=Math.min(1,acc/(Math.PI*2*1.2));draw(0.02+(Math.PI*2-0.02)*k);tipStep(`Bükme %${Math.round(k*100)}`);if(tt-(K.rsn||0)>0.3){K.rsn=tt;noise(0.12,0.025,420,0.5,0,180)}
  if(k>=1){ph='done';K.tick=null;toolUp();sfx.punch();puff(V(base.x,K.top+0.08,base.z),4,'#d8b88a');fin(clamp(1.25-(tt-t0)/14-(all?(1-ok/all)*0.4:0),0.45,1),'Tahta büküldü, kalemlik şekillendi!')}};
 K.pu=()=>{la=null};K.skipFn=()=>{K.tick=null;K.work.remove(R);K.work.remove(kt)};tipStep('Butona basılı tut, buhar tahtayı yumuşatsın')}

let purT=0;setInterval(()=>{if(purT&&performance.now()-purT>220){purT=0;loopSet('purmuz',0)}},100);
/* Daldırma, vidalama (yerleştir + tornavida) */
/* Körük + ocak */
function mkBand(){if(K.band)return K.band;const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:'#5b5f66',roughness:0.55,metalness:0.6,emissive:'#000000'});const b=new THREE.Mesh(new THREE.BoxGeometry(0.045,0.012,0.46),m);b.position.y=0.006;b.castShadow=true;g.add(b);g.position.set(BC.x-0.36,Y,BC.z+0.02);K.work.add(g);K.band=g;g.scale.setScalar(0.01);tween(0.35,k=>g.scale.setScalar(Math.max(0.01,k)));return g}
function bForge(){const PP=K.st.part&&K.parts&&K.parts[K.st.part];const OB=K.st.band?[mkBand()]:(PP&&PP.length)?PP.slice():[(K.is3d&&K.m3)?K.m3.g:K.piece],obj=OB[OB.length-1];const bp=V(BC.x+0.3,Y,BC.z-0.12),fg=new THREE.Group();fg.position.copy(bp);K.work.add(fg);
 put(fg,B(0.3,0.07,0.6),M('#3a3430',0.9),0,0.035,0);put(fg,B(0.24,0.012,0.54),M('#1c1614'),0,0.071,0);
 const cm=new THREE.MeshStandardMaterial({color:'#2a1a12',emissive:'#ff4a10',emissiveIntensity:0.15,roughness:0.9}),coals=[];for(let i=0;i<34;i++){const c=put(fg,new THREE.DodecahedronGeometry(0.018+Math.random()*0.01,0),cm,(Math.random()-0.5)*0.22,0.078+Math.random()*0.01,(Math.random()-0.5)*0.5);c.rotation.set(Math.random()*3,Math.random()*3,0);coals.push(c)}
 const fm=new THREE.MeshBasicMaterial({color:'#ffb030',transparent:true,opacity:0.0,depthWrite:false}),fl=[];for(let i=0;i<9;i++){const f=put(fg,new THREE.ConeGeometry(0.025,0.08,6),fm,(Math.random()-0.5)*0.16,0.12,-0.22+i*0.055);fl.push(f)}
 const lt=new THREE.PointLight('#ff7a30',0,0.9);lt.position.set(0,0.2,0);fg.add(lt);
 const bw=new THREE.Group();bw.position.set(bp.x+0.02,Y,bp.z+0.56);K.work.add(bw);const bi=new THREE.Group();bi.rotation.y=Math.PI;bw.add(bi);
 {const w=fitM('m_bellow',{h:0.26});if(w){bi.add(w)}else{put(bi,B(0.14,0.05,0.2),M('#7a4a2a'),0,0.03,0);put(bi,Cy(0.012,0.018,0.1,8),M('#5a5a60',0.4),0,0.03,-0.14).rotation.x=Math.PI/2}}
 const P0=OB.map(o=>o&&o.position.clone()),R0=OB.map(o=>o&&o.rotation.clone()),p0=P0[P0.length-1],r0=R0[R0.length-1],mats=[];OB.forEach(ob=>ob&&ob.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive){o.material=o.material.clone();mats.push(o.material)}}));const c0=mats.map(m=>m.color.clone()),hot=new THREE.Color('#e0481a');
 if(obj){const AA=OB.map(o=>o.position.clone()),dl=V(bp.x-obj.position.x,0.085,bp.z-obj.position.z);try{const bb=new THREE.Box3();OB.forEach(o=>{o.updateMatrixWorld(true);bb.expandByObject(o)});const cc=bb.getCenter(new THREE.Vector3());K.work.worldToLocal(cc);dl.set(bp.x-cc.x,Y+0.085-K.work.worldToLocal(bb.min.clone()).y,bp.z-cc.z);const sz=bb.getSize(new THREE.Vector3()),kx=Math.max(1,(sz.x+0.05)/0.24),kz=Math.max(1,(sz.z+0.05)/0.54);fg.scale.set(kx,1,kz);bw.position.z+=0.27*(kz-1)}catch(e){}tween(0.5,k=>!done&&OB.forEach((o,n)=>{o.position.copy(AA[n]).addScaledVector(dl,k);o.position.y+=Math.sin(k*Math.PI)*0.15}))}
 let heat=0,lp=-1,sc=[],done=false,t0=tt,flr=0;
 ui.act.innerHTML='<div class="gauge"><div class="gf" id="gf" style="width:0%;background:linear-gradient(90deg,#f2b33a,#e0501c)"></div></div>';const b=btn('💨 Körükle','g',()=>pump());b.style.minWidth='60%';b.classList.add('beat');ui.act.appendChild(b);
 const pump=()=>{if(done)return;const dt=lp<0?0.9:tt-lp;if(dt<0.3){toast('Çok hızlı! Körük dolmadı',600);return}lp=tt;const q=clamp(1-Math.abs(dt-0.85)/0.8,0.25,1);sc.push(q);heat=Math.min(1,heat+0.08+0.07*q);
  {const pid=bi.sid=(bi.sid||0)+1;flr=1;tweenLin(0.62,u=>{if(bi.sid!==pid)return;const t=u*0.62,s=t<0.12?1-0.48*Math.pow(t/0.12,0.6):Math.min(1,0.52+0.486*(1-Math.exp(-4.5*(t-0.12)/0.5)));bi.scale.y=s;bi.scale.z=1-(1-s)*0.18;bi.position.z=-(1-s)*0.03});for(let k=0;k<3;k++)setTimeout(()=>{if(!done&&!K.dead)puff(V(bw.position.x,Y+0.09,bw.position.z-0.16-k*0.1),1,'#f4efe6')},k*45)}sf('korug',0.5)||noise(0.35,0.07,700,1.5,0,250);
  for(let i=0;i<3;i++)puff(V(bp.x+(Math.random()-0.5)*0.12,Y+0.12,bp.z+0.2-Math.random()*0.3),1,Math.random()<0.5?'#ffb040':'#ff6a20');
  tipStep(`${q>0.75?'Güzel ritim':q>0.45?'Biraz daha düzenli':'Ritmi tut'} · Isı %${Math.round(heat*100)}`);if(heat>=1)finish()};
 const finish=()=>{done=true;K.tick=null;sfx.pick();const s=clamp(sc.reduce((a,b)=>a+b,0)/sc.length*1.05,0.4,1);
  if(obj){const AA=OB.map(o=>o.position.clone());tween(0.5,k=>OB.forEach((o,n)=>{o.position.lerpVectors(AA[n],P0[n],k);o.position.y+=Math.sin(k*Math.PI)*0.15}),()=>{const e0=mats.map(m=>m.emissiveIntensity);tween(2.5,k=>mats.forEach((m,i)=>{m.emissiveIntensity=e0[i]*(1-k);m.color.copy(hot).lerp(c0[i],k)}))})}
  tween(0.4,k=>{bw.scale.setScalar(Math.max(0.01,1-k));fg.scale.setScalar(Math.max(0.01,1-k))},()=>{K.work.remove(bw);K.work.remove(fg)});fin(s,s>0.85?'Ocak harlandı, metal kıpkırmızı!':null)};
 K.tick=dt=>{dt=dt||0.016;if(done)return;if(tt-lp>1.8)heat=Math.max(0,heat-dt*0.04);const f=0.85+Math.sin(tt*13)*0.1+Math.random()*0.08;cm.emissiveIntensity=0.15+heat*1.6*f;fm.opacity=Math.min(0.85,heat*1.1)*f;flr*=Math.exp(-dt*5);fl.forEach((o,i)=>{o.scale.y=(0.4+heat*1.6*(0.7+0.3*Math.sin(tt*17+i*1.7)))*(1+flr*0.6);o.position.y=0.1+o.scale.y*0.03});lt.intensity=heat*2.2*f*(1+flr*0.7);
  mats.forEach((m,i)=>{m.color.copy(c0[i]).lerp(hot,heat);m.emissive.set('#b82200');m.emissiveIntensity=heat*0.8});const g=$('gf');if(g)g.style.width=(heat*100)+'%';if(Math.random()<heat*0.15)puff(V(bp.x+(Math.random()-0.5)*0.2,Y+0.14,bp.z+(Math.random()-0.5)*0.4),1,'#ff9a30')};
 K.pd=p=>{if(Math.hypot(p.x-bw.position.x,p.z-bw.position.z)<0.22)pump()};
 K.skipFn=()=>{done=true;K.tick=null;K.work.remove(bw);K.work.remove(fg);OB.forEach((o,n)=>{if(o){o.position.copy(P0[n]);o.rotation.copy(R0[n])}})};tipStep('Körüğe ritimle bas, ateşi harla · Isı %0')}
/* Fıçı: dövülmüş şeridi çember yap ve fıçıya geçir */
function bHoop(){const band=mkBand(),pc=(K.is3d&&K.m3)?K.m3.g:K.piece;let bb=null;try{pc.updateMatrixWorld(true);bb=new THREE.Box3().setFromObject(pc)}catch(e){}
 const cw=bb?K.work.worldToLocal(bb.getCenter(new THREE.Vector3())):V(BC.x,Y,BC.z),sz=bb?bb.getSize(new THREE.Vector3()):V(0.4,0.3,0.4),R=Math.max(0.12,Math.min(sz.x,sz.z)/2+0.01);
 const mat=band.children[0].material;let ring=null,k=0,sc=[],lp=-1,done=false;const N=6;
 const mkRing=a=>{const g=new THREE.TorusGeometry(R,0.008,4,48,Math.max(0.05,a));const m=new THREE.Mesh(g,mat);m.rotation.x=Math.PI/2;m.scale.z=2.2;return m};
 const hm=mkTool('hammer');
 const hit=()=>{if(done)return;const dt=lp<0?0.8:tt-lp;if(dt<0.25){toast('Çok hızlı',500);return}lp=tt;sc.push(clamp(1-Math.abs(dt-0.7)/0.7,0.3,1));k++;
  const p=band.position;hm.visible=true;hm.position.set(p.x+0.06,Y+0.03,p.z);const P2=hm.userData.p;if(P2)strike(a=>P2.rotation.z=a,{own:hm,rest:-0.6,top:-1.4,hit:0,wind:0.08,fall:0.1,pow:2.6,reb:0.2,settle:0.24,onHit:()=>{sf('cekic',0.55)||sfx.punch();puff(V(p.x,Y+0.03,p.z),3,'#ffb050')}});else{sf('cekic',0.55)||sfx.punch()}
  if(ring)band.remove(ring);band.children[0].visible=false;ring=mkRing(Math.PI*2*k/N);ring.position.set(0,0.008,0);ring.rotation.z=-Math.PI*k/N;band.add(ring);
  tipStep(`Bükülen: ${k}/${N}`);if(k>=N)finish()};
 const finish=()=>{done=true;const a=band.position.clone(),b=V(cw.x,Y,cw.z),y1=bb?K.work.worldToLocal(bb.max.clone()).y-Y-0.04:0.12;
  tween(0.7,u=>{band.position.lerpVectors(a,b,u);band.position.y=Y+Math.sin(u*Math.PI)*0.2+y1*u},()=>{K.work.remove(hm);fin(clamp(avg(sc),0.3,1),'Çember fıçıya oturdu!')})};
 const b=btn('Vur ve bük','g',hit);b.style.minWidth='60%';ui.act.appendChild(b);
 K.pd=p=>{if(Math.hypot(p.x-band.position.x,p.z-band.position.z)<0.3)hit()};
 K.skipFn=()=>{done=true;K.work.remove(hm);if(ring)band.remove(ring);ring=mkRing(Math.PI*2);band.add(ring);band.children[0].visible=false;band.position.set(cw.x,Y+(bb?K.work.worldToLocal(bb.max.clone()).y-Y-0.04:0.12),cw.z)};
 tipStep('Şeride ritimle vur, çember şekline gelsin')}
/* Fırça: kılları deliklere dök + uçları kırp */
function bTuft(){const st=K.st,P=st.pts.map(LP),top=K.top,hc='#3b2a1e',hm=M(hc,0.95),hm2=M('#5a4030',0.95);let phase='put',cur=null,miss=0,t0=tt;K.hy=top+0.04;
 const pile=new THREE.Group();pile.position.set(BC.x+0.4,Y,BC.z+0.1);K.work.add(pile);put(pile,Cy(0.11,0.12,0.015,18),M('#8a6a44',0.8),0,0.008,0);for(let i=0;i<70;i++){const h=put(pile,B(0.0035,0.0035,0.12+Math.random()*0.06),i%3?hm:hm2,(Math.random()-0.5)*0.12,0.018+Math.random()*0.03,(Math.random()-0.5)*0.1);h.rotation.set((Math.random()-0.5)*0.4,Math.random()*Math.PI,(Math.random()-0.5)*0.3)}
 const mkT=()=>{const g=new THREE.Group();for(let i=0;i<16;i++){const a=Math.random()*Math.PI*2,r=Math.random()*0.011,L=0.07+Math.random()*0.03,h=put(g,B(0.003,L,0.003),i%3?hm:hm2,Math.cos(a)*r,L/2,Math.sin(a)*r);h.rotation.set((Math.random()-0.5)*0.25,0,(Math.random()-0.5)*0.25);h.userData.L=L}return g};
 const H=P.map(v=>{const r=put(K.work,new THREE.TorusGeometry(0.016,0.003,5,16),new THREE.MeshBasicMaterial({color:'#ffd23a'}),v.x,top+0.004,v.z);r.rotation.x=Math.PI/2;return {v,r,t:null,trim:false}});
 K.tick=()=>{H.forEach(h=>{if(!h.t)h.r.scale.setScalar(1+Math.sin(tt*7)*0.15)})};
 K.pd=p=>{if(phase==='put'){if(Math.hypot(p.x-pile.position.x,p.z-pile.position.z)>0.16)return;cur=mkT();cur.rotation.z=Math.PI/2;cur.position.set(p.x,top+0.05,p.z);K.work.add(cur);sfx.pick&&sfx.pick();noise(0.15,0.02,3000,0.8)}else trim(p)};
 K.pm=p=>{if(phase==='put'){if(cur)cur.position.set(p.x+0.04,top+0.05,p.z)}else trim(p)};
 K.pu=()=>{if(phase!=='put'||!cur)return;const t=cur;cur=null;const q=t.position;let best=null,bd=0.06;H.forEach(h=>{if(h.t)return;const d=Math.hypot(h.v.x-(q.x-0.04),h.v.z-q.z);if(d<bd){bd=d;best=h}});
  if(!best){miss++;const a=t.position.clone();tween(0.25,k=>{t.position.lerpVectors(a,pile.position,k);t.scale.setScalar(1-k*0.8)},()=>K.work.remove(t));return}
  best.t=t;best.r.visible=false;const a=t.position.clone(),b=V(best.v.x,top-0.012,best.v.z),r0=t.rotation.z;t.children.forEach(c=>c.scale.y=0.3);
  tween(0.35,k=>{t.position.lerpVectors(a,b,k);t.position.y+=Math.sin(k*Math.PI)*0.05;t.rotation.z=r0*(1-k)},()=>{sfx.drop&&sfx.drop();noise(0.2,0.03,2600,0.7);puff(V(b.x,top+0.02,b.z),2,'#5a4030');t.children.forEach((c,i)=>{const s0=c.scale.y,o=1+(Math.random()-0.2)*0.35;tween(0.25+i*0.01,k=>c.scale.y=s0+(o-s0)*k)})});
  const left=H.filter(h=>!h.t).length;tipStep(`Kıl demeti ${P.length-left}/${P.length}`);if(!left)setTimeout(()=>{if(K.dead)return;phase='trim';tipStep('Makası kılların üstünden geçir, uçları eşitle')},500)};
 function trim(p){toolAt(V(p.x,0,p.z),'sc',top+0.1);H.forEach(h=>{if(h.trim||!h.t)return;if(Math.hypot(p.x-h.v.x,p.z-h.v.z)<0.03){h.trim=true;sThr(sfx.cut,0.1);h.t.children.forEach(c=>{const s0=c.scale.y;tween(0.15,k=>c.scale.y=s0+(0.95-s0)*k)});puff(V(h.v.x,top+0.09,h.v.z),2,hc)}});const n=H.filter(h=>h.trim).length;if(n<P.length)tipStep(`Uçları kırp ${n}/${P.length}`);else{phase='done';K.tick=null;toolUp();H.forEach(h=>{K.work.remove(h.r);if(K.piece&&K.piece.attach)K.piece.attach(h.t)});tween(0.3,k=>pile.scale.setScalar(Math.max(0.01,1-k)),()=>K.work.remove(pile));fin(clamp(1.2-(tt-t0)/25-miss*0.06,0.4,1),'Kıllar yerinde, fırça hazır!')}}
 K.skipFn=()=>{K.work.remove(pile);if(cur)K.work.remove(cur);H.forEach(h=>{K.work.remove(h.r);if(h.t)K.work.remove(h.t)})};tipStep('Kıl yığınından bir tutam al, parlayan deliğe bırak')}
function bDip(){const PPd=K.st.part&&K.parts&&K.parts[K.st.part],obj=(PPd&&PPd.length)?PPd[0]:(K.is3d&&K.m3)?K.m3.g:K.piece;if(!obj){fin(0.7,'');return}const bp=V(BC.x+0.3,Y,BC.z+0.12),bk=new THREE.Group();bk.position.copy(bp);K.work.add(bk);
 {const fw=fitM('m_fici',{h:0.24});if(fw){bk.add(fw)}else for(let k=0;k<14;k++){const a=k/14*Math.PI*2,sv=put(bk,B(0.058,0.24,0.016),M(k%2?'#8a6238':'#7a5530',0.9),Math.cos(a)*0.125,0.12,Math.sin(a)*0.125);sv.rotation.y=-a+Math.PI/2;sv.rotation.z=0}if(!fw){put(bk,Cy(0.12,0.12,0.01,16),M('#4a3420'),0,0.006,0);[0.04,0.2].forEach(y=>{const r=put(bk,new THREE.TorusGeometry(0.132,0.007,5,24),M('#3a3a3e',0.35),0,y,0);r.rotation.x=Math.PI/2});const hd=put(bk,new THREE.TorusGeometry(0.13,0.005,5,20,Math.PI),M('#3a3a3e',0.35),0,0.24,0);hd.rotation.y=0.6}}
 const WY=bk.children.length<4?0.235:0.2,WR=bk.children.length<4?0.1:0.118;const wat=put(bk,Cy(WR,WR,0.006,22),new THREE.MeshStandardMaterial({color:'#2f78ad',roughness:0.05,metalness:0.1}),0,WY,0);put(bk,new THREE.RingGeometry(WR*0.4,WR*0.85,20),new THREE.MeshBasicMaterial({color:'#9fd0ee',transparent:true,opacity:0.35}),0,WY+0.004,0).rotation.x=-Math.PI/2;
 const p0=obj.position.clone(),r0=obj.rotation.clone(),q=obj.quaternion.clone();let AX='x';{obj.updateMatrixWorld(true);const b0=new THREE.Box3().setFromObject(obj),z0=b0.getSize(V(0,0,0));if(z0.x>z0.z*1.3)AX='z'}const RS0=AX==='x'?-1.25:1.25;let st='out',t0=0,dur=0,tries=0,tw=null;const gauge=()=>{const g=$('gf');if(g)g.style.width=Math.min(100,dur/2.2*100)+'%'};
 const dipT=()=>{const rx=obj.rotation.x,ps=obj.position.clone();const rz=obj.rotation.z;obj.rotation[AX]=r0[AX]+RS0;obj.position.copy(p0);obj.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(obj);obj.rotation.x=rx;obj.rotation.z=rz;obj.position.copy(ps);obj.updateMatrixWorld(true);if(bb.isEmpty())return V(bp.x,Y+0.12,bp.z);const sz=bb.getSize(V(0,0,0)),dep=Math.min(sz.y*0.45,0.16);return p0.clone().add(V(bp.x-(bb.min.x+bb.max.x)/2,(Y+WY+0.012-dep)-bb.min.y,bp.z-(bb.min.z+bb.max.z)/2))};
 const go=(down)=>{const a=obj.position.clone(),ra=obj.rotation[AX],b=down?dipT():p0.clone(),rb=down?r0[AX]+RS0:r0[AX];tween(0.45,k=>{obj.position.lerpVectors(a,b,k);obj.position.y+=Math.sin(k*Math.PI)*0.28;obj.rotation[AX]=ra+(rb-ra)*k},()=>{if(down){st='in';t0=tt;sfx.water&&sfx.water();noise(0.5,0.08,4000,0.5,0,2500)}else{st='out';if(dur>0.35)done()}})};
 const done=()=>{K.tick=null;const s=dur<0.9?0.45+dur*0.3:dur<=2.2?1:clamp(1-(dur-2.2)*0.35,0.4,1);tween(0.3,k=>bk.scale.setScalar(Math.max(0.01,1-k)),()=>K.work.remove(bk));fin(s,s>0.9?'Tam kıvamında su verildi!':dur<0.9?'Biraz kısa kaldı':'Fazla bekledi')};
 K.tick=()=>{if(st==='in'){dur=tt-t0;gauge();if(Math.random()<0.35)puff(V(bp.x+(Math.random()-0.5)*0.08,Y+WY+0.04,bp.z+(Math.random()-0.5)*0.08),1,'#eef3f6');wat.position.y=WY+Math.sin(tt*24)*0.003}};
 const b=btn('Daldır (basılı tut)','g');b.style.minWidth='60%';b.onpointerdown=e=>{e.preventDefault();if(st==='out'){st='moving';dur=0;go(true)}};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{if(st==='in'){st='moving';dur=tt-t0;go(false)}};b.oncontextmenu=e=>e.preventDefault();
 ui.act.innerHTML='<div class="gauge"><div class="gf" id="gf"></div></div>';ui.act.appendChild(b);K.skipFn=()=>{obj.position.copy(p0);obj.rotation.copy(r0);K.work.remove(bk)};tipStep('Basılı tut: parça kovaya girsin · 1-2 saniye bekle, bırak')}
function bScrew(){const st=K.st,P=st.pts.map(LP),N=st.turns||2,top=K.top+0.004;let i=0,acc=0,la=null,t0=tt,tk=0,cur=null,phase='place',miss=0;
 const sd=new THREE.Group();K.work.add(sd);sd.visible=false;const tl=new THREE.Group();tl.rotation.x=0.6;sd.add(tl);const sdi=new THREE.Group();tl.add(sdi);let ang=0,tgt=0;{const w=fitM('m_screw',{rz:Math.PI/2,h:0.32});if(w){w.position.x=0;w.position.z=0;sdi.add(w)}else{put(sdi,Cy(0.005,0.005,0.12,6),M('#c8ccd0',0.25),0,0.06,0);put(sdi,Cy(0.02,0.017,0.12,10),M('#c0392b',0.5),0,0.18,0)}}
 const mkS=()=>{const g=new THREE.Group();put(g,Cy(0.019,0.019,0.006,14),M('#c8ccd0',0.25),0,0.034,0);put(g,B(0.028,0.003,0.004),M('#2a2a2a'),0,0.0375,0);put(g,Cy(0.006,0.004,0.034,8),M('#a8acb0',0.3),0,0.017,0);for(let k=0;k<4;k++)put(g,new THREE.TorusGeometry(0.006,0.0015,4,8),M('#a8acb0',0.3),0,0.006+k*0.007,0).rotation.x=Math.PI/2;return g};
 const S2=P.map(v=>{const r=put(K.work,new THREE.TorusGeometry(0.022,0.003,5,18),new THREE.MeshBasicMaterial({color:'#fff6d8'}),v.x,v.y+0.003,v.z);r.rotation.x=Math.PI/2;return {v,r,s:null}});
 const tray=put(K.work,Cy(0.09,0.1,0.02,16),M('#6b4528'),BC.x+0.45,Y+0.01,BC.z+0.15),T=P.map((_,k)=>{const g=mkS(),a=k/P.length*Math.PI*2;g.position.set(BC.x+0.45+Math.cos(a)*0.045,Y+0.02,BC.z+0.15+Math.sin(a)*0.045);g.rotation.z=1.3;K.work.add(g);return {g,done:false,hx:g.position.x,hz:g.position.z}});
 K.tick=()=>{S2.forEach(s=>{if(!s.s)s.r.scale.setScalar(1+Math.sin(tt*7)*0.15)})};
 let mv=false,pad=null,knob=null,adv=false;const addRot=d=>{if(mv)return;tgt=Math.min(N*Math.PI*2,tgt+Math.abs(d)*0.85);if(tgt-tk>0.5){tk=tgt;noise(0.03,0.04,2200,0.35,0,900)}};
 const mkPad=()=>{pad=document.createElement('div');pad.className='spinpad';pad.innerHTML='<div class="sp-ring"></div><div class="sp-arm"><i></i></div><b>↻</b><small>Çevir</small>';knob=pad.querySelector('.sp-arm');let pl=null;const ang2=e=>{const r=pad.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
  pad.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pad.setPointerCapture(e.pointerId);pl=ang2(e);pad.classList.add('on')});pad.addEventListener('pointermove',e=>{if(pl==null)return;e.stopPropagation();const a=ang2(e);let d=a-pl;d=Math.atan2(Math.sin(d),Math.cos(d));pl=a;addRot(d)});const up=e=>{pl=null;pad.classList.remove('on')};pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);ui.act.insertBefore(pad,ui.act.firstChild)};
 const killPad=()=>{if(pad&&pad.parentNode)pad.parentNode.removeChild(pad);pad=null};
 const startDrive=()=>{phase='drive';S2.forEach(s=>s.r.visible=false);K.work.remove(tray);mkPad();show2();K.tick=dt=>{const d=tgt-ang;ang+=d*Math.min(1,(dt||0.016)*7);sdi.rotation.y=-ang;tl.rotation.z=Math.sin(ang*2)*0.03*Math.min(1,Math.abs(d)*2.5);if(knob)knob.style.transform=`rotate(${ang}rad)`;const s=S2[i];if(!s||!s.s||mv)return;const k=Math.min(1,ang/(N*Math.PI*2));s.s.rotation.y=-ang;s.s.position.y=s.v.y+0.018-0.03*k;sd.position.y=s.s.position.y+0.038;if(!adv&&k>=0.995&&tgt>=N*Math.PI*2){adv=true;next()}}};
 const next=()=>{sfx.punch();puff(V(S2[i].v.x,top+0.02,S2[i].v.z),2,'#e8d8b8');impactFx(0.5);tl.rotation.z=0;tk=0;i++;if(i>=P.length){K.tick=null;killPad();sd.visible=false;hookClear();K.work.remove(sd);fin(clamp(1.3-(tt-t0)/(P.length*5)-miss*0.05,0.4,1),'Vidalar sıkıldı!');return}show2()};
 const show2=()=>{const v=S2[i].v,a=sd.visible?sd.position.clone():V(v.x,v.y+0.25,v.z);sd.visible=true;mv=true;ang=tgt=0;tk=0;acc=0;const b=V(v.x,S2[i].s.position.y+0.038,v.z);tween(0.35,k=>{sd.position.lerpVectors(a,b,k);sd.position.y+=Math.sin(k*Math.PI)*0.06},()=>{mv=false;adv=false});tipStep(`Vida ${i+1}/${P.length} · aşağıdaki çarkta ya da vidanın etrafında parmağınla daire çiz`)};
 K.pd=p=>{if(phase==='place'){let b=null,bd=0.06;T.forEach(t=>{if(t.done)return;const d=Math.hypot(t.g.position.x-p.x,t.g.position.z-p.z);if(d<bd){bd=d;b=t}});cur=b;if(b){sfx.pick();b.g.rotation.z=0}}else if(phase==='drive'&&S2[i]){const v=S2[i].v;la=Math.atan2(p.z-v.z,p.x-v.x)}};
 K.pm=p=>{if(phase==='place'){if(cur)cur.g.position.set(p.x,top+0.03,p.z);return}if(phase!=='drive'||!S2[i])return;const v=S2[i].v;if(Math.hypot(p.x-v.x,p.z-v.z)<0.012)return;const a=Math.atan2(p.z-v.z,p.x-v.x);if(la==null){la=a;return}let d=a-la;d=Math.atan2(Math.sin(d),Math.cos(d));la=a;addRot(d)};
 K.pu=()=>{la=null;if(phase!=='place'||!cur)return;const t=cur;cur=null;let s=null,sd2=0.05;S2.forEach(q=>{if(q.s)return;const d=Math.hypot(q.v.x-t.g.position.x,q.v.z-t.g.position.z);if(d<sd2){sd2=d;s=q}});
  if(!s){miss++;const a=t.g.position.clone();tween(0.25,k=>t.g.position.lerpVectors(a,V(t.hx,Y+0.02,t.hz),k),()=>t.g.rotation.z=1.3);return}t.done=true;s.s=t.g;s.r.visible=false;sfx.drop();const a=t.g.position.clone(),b=V(s.v.x,s.v.y+0.018,s.v.z);tween(0.15,k=>t.g.position.lerpVectors(a,b,k));
  const left=S2.filter(q=>!q.s).length;tipStep(`Vida yerleştir ${P.length-left}/${P.length}`);if(!left)setTimeout(startDrive,300)};
 K.skipFn=()=>{killPad();K.work.remove(sd);K.work.remove(tray);S2.forEach(s=>K.work.remove(s.r))};tipStep('Tepsideki vidaları tutup parlayan noktalara bırak')}
function bSplit(){const pts=(K.p.steps.find(x=>x.t==='drill')||{pts:[[-0.15,0],[-0.075,0],[0,0],[0.075,0],[0.15,0]]}).pts;if(K.piece&&K.piece.visible!==undefined)K.piece.visible=false;const col=K.p.sheet,top=Y+0.03;K.hy=top;
 const g=new THREE.Group();K.work.add(g);const W=pts.length>1?Math.abs(pts[1][0]-pts[0][0]):0.075,pc=pts.map(q=>{const m=put(g,B(W,0.04,0.04),M(col,0.6),BC.x+q[0],top,BC.z+q[1]);return m});
 const L=[];for(let i=0;i<pts.length-1;i++){const x=BC.x+(pts[i][0]+pts[i+1][0])/2,mk=put(g,B(0.004,0.002,0.07),new THREE.MeshBasicMaterial({color:'#fff8e0'}),x,top+0.022,BC.z);L.push({x,mk,cut:false,i})}
 let lp=null,t0=tt,miss=0;const cut=l=>{l.cut=true;l.mk.visible=false;sfx.pick();noise(0.12,0.05,1800,0.5,0,600);puff(V(l.x,top+0.02,BC.z),3,'#e8d8b8');
  pc.forEach((m,j)=>{const d=j<=l.i?-1:1,x0=m.position.x;tween(0.2,q=>m.position.x=x0+d*0.006*q)});const left=L.filter(x=>!x.cut).length;tipStep(`Parça ${L.length-left+1}/${pts.length}`);
  if(!left){hookClear();pc.forEach(m=>{const s0=m.scale.x,t=0.04/W;tween(0.3,q=>m.scale.x=s0+(t-s0)*q)});setTimeout(()=>{if(K.dead)return;K.work.remove(g);fin(clamp(1.25-(tt-t0)/(L.length*3)-miss*0.05,0.4,1),'Kare parçalar hazır!')},450)}};
 K.pd=p=>{lp={x:p.x,z:p.z}};K.pm=p=>{if(!lp)return;L.forEach(l=>{if(!l.cut&&(lp.z-BC.z)*(p.z-BC.z)<=0&&lp.z!==p.z&&Math.abs((lp.x+p.x)/2-l.x)<0.03)cut(l)});lp={x:p.x,z:p.z}};K.pu=()=>{lp=null};
 K.skipFn=()=>K.work.remove(g);tipStep('Beyaz çizgiler boyunca yukarıdan aşağı kes · Parça 1/'+pts.length)}
function bGrind(){const pts=(K.p.steps.find(x=>x.t==='drill')||{pts:[[-0.15,0],[-0.075,0],[0,0],[0.075,0],[0.15,0]]}).pts;if(K.piece&&K.piece.visible!==undefined)K.piece.visible=false;const col=K.p.sheet,top=Y+0.03;K.hy=top;
 const gr=new THREE.Group();gr.position.set(BC.x+0.36,Y,BC.z-0.18);put(gr,B(0.16,0.1,0.12),M('#3a6a8a',0.5),0,0.05,0);const wh=new THREE.Group();wh.position.set(-0.09,0.1,0);gr.add(wh);const wd=put(wh,Cy(0.08,0.08,0.03,20),M('#8a8478',0.9),0,0,0);wd.rotation.z=Math.PI/2;put(wh,B(0.032,0.012,0.16),M('#6a645a'),0,0,0);K.work.add(gr);{const w=fitM('m_fan',{h:0.3});if(w){gr.children.forEach(c=>c.visible=false);w.rotation.y=-Math.PI/2;w.position.set(-0.015,0,0);gr.add(w);const sd=put(gr,Cy(0.052,0.052,0.006,24),M('#b8a27a',0.95),-0.075,0.185,0);sd.rotation.z=Math.PI/2;wh.visible=true;wh.children.forEach(c=>c.visible=false);wh.position.set(-0.078,0.185,0);wh.add(sd);sd.position.set(0,0,0)}}
 const cp=()=>V(gr.position.x-0.09-0.02,top+0.03,gr.position.z);
 const beads=pts.map(q=>{const home=V(BC.x+q[0],top,BC.z+q[1]),m=put(K.work,B(0.04,0.04,0.04),M(col,0.6),home.x,home.y,home.z);m.rotation.y=Math.random();return {m,home,p:0,done:false}});let cur=null,lt=0,t0=tt,spk=0;
 K.tick=dt=>{wh.rotation.x+=dt*30};
 K.pd=p=>{let b=null,bd=0.08;beads.forEach(x=>{if(x.done)return;const d=Math.hypot(x.m.position.x-p.x,x.m.position.z-p.z);if(d<bd){bd=d;b=x}});cur=b;lt=performance.now();if(b)sfx.pick()};
 K.pm=p=>{if(!cur)return;cur.m.position.set(p.x,top+0.03,p.z);const c=cp(),d=Math.hypot(p.x-c.x,p.z-c.z),now=performance.now(),dt=Math.min(0.1,(now-lt)/1000);lt=now;
  if(d<0.08){cur.p+=dt/1.2;cur.m.rotation.x+=0.4;cur.m.rotation.z+=0.3;if(tt-spk>0.06){spk=tt;puff(V(c.x,c.y,c.z),2,'#ffb030');noise(0.06,0.03,2600,0.6,0,900)}const k=Math.min(1,cur.p);if(k>=1){const b=cur;cur=null;b.done=true;const mp=b.m.position.clone();K.work.remove(b.m);b.m=put(K.work,new THREE.SphereGeometry(0.024,12,9),M(col,0.35),mp.x,mp.y,mp.z);const h=b.home;tween(0.35,q=>b.m.position.lerpVectors(mp,h,q));sfx.good();const left=beads.filter(x=>!x.done).length;tipStep(`Boncuk ${beads.length-left}/${beads.length}`);if(!left){K.tick=null;tween(0.3,q=>gr.scale.setScalar(Math.max(0.01,1-q)),()=>K.work.remove(gr));fin(clamp(1.3-(tt-t0)/(beads.length*4),0.4,1),'Boncuklar yuvarlandı!')}}else{const s=1-0.3*k;cur.m.scale.setScalar(s)}}};
 K.pu=()=>{if(cur){const b=cur,mp=b.m.position.clone();tween(0.25,q=>b.m.position.lerpVectors(mp,b.home,q));cur=null}};
 K.skipFn=()=>{K.work.remove(gr);beads.forEach(b=>{if(!b.done){K.work.remove(b.m);b.m=put(K.work,new THREE.SphereGeometry(0.024,12,9),M(col,0.35),b.home.x,b.home.y,b.home.z)}})};tipStep('Boncuğu tutup dönen zımparaya bastır')}
/* Pürmüz aleti */
let TCH=null;function torchAt(p){if(!TCH||TCH.parent!==K.work){TCH=new THREE.Group();const st=M('#c8ccd0',0.25),bp=V(BC.x+0.42,Y,BC.z-0.14);
 const TB=new THREE.Group();TB.position.copy(bp);TCH.add(TB);{const w=fitM('m_torch',{rz:Math.PI/2,h:0.3});if(w){TB.add(w);TB.userData.h=0.3}else{put(TB,Cy(0.05,0.05,0.2,12),M('#c0392b',0.4),0,0.1,0);put(TB,Cy(0.012,0.012,0.04,8),st,0,0.22,0);TB.userData.h=0.24}}put(TB,Cy(0.07,0.08,0.015,16),M('#3a3a3a',0.6),0,0.007,0);
 const TH=new THREE.Group(),hi=new THREE.Group();hi.rotation.x=0.55;TH.add(hi);TCH.add(TH);put(hi,Cy(0.007,0.009,0.1,8),st,0,0.06,0);put(hi,Cy(0.016,0.016,0.06,10),M('#2a2a2a',0.6),0,0.13,0);
 const f=put(hi,new THREE.ConeGeometry(0.018,0.07,8),new THREE.MeshBasicMaterial({color:'#5ab0ff',transparent:true,opacity:0.85}),0,0.0,0);f.rotation.x=Math.PI;const f2=put(hi,new THREE.ConeGeometry(0.01,0.04,6),new THREE.MeshBasicMaterial({color:'#ffd27a'}),0,-0.005,0);f2.rotation.x=Math.PI;
 const hose=new THREE.Mesh(new THREE.BufferGeometry(),M('#1e1e1e',0.7));TCH.add(hose);TCH.userData={f,f2,TB,TH,hi,hose,bp};K.work.add(TCH)}
 const U=TCH.userData,bp=U.bp,rest=!p;if(rest)p={x:bp.x-0.12,z:bp.z+0.06,y:Y+0.02};U.f.visible=U.f2.visible=!rest;
 TCH.visible=true;if(!rest){purT=performance.now();loopSet('purmuz',0.3)}const py=(p.y||K.top)+0.035;U.TH.position.set(p.x,py,p.z);U.TH.rotation.y=Math.atan2(bp.x-p.x,bp.z-p.z);U.f.scale.y=0.8+Math.random()*0.5;{const q=U.lp,sv=q&&!rest?Math.hypot(p.x-q.x,p.z-q.z):0;U.f.scale.y+=Math.min(0.7,sv*25);U.f2.scale.y=0.8+Math.random()*0.4;U.lp=rest?null:{x:p.x,z:p.z};if(!rest&&Math.random()<0.12)puff(V(p.x,(p.y||K.top)+0.005,p.z),1,Math.random()<0.5?'#ffb040':'#ffe08a')}
 U.TH.updateMatrixWorld(true);const e=U.hi.localToWorld(V(0,0.16,0)),a=V(bp.x,bp.y+U.TB.userData.h,bp.z),c=a.clone().add(e).multiplyScalar(0.5);c.y=Math.max(a.y,e.y)+0.1;
 U.hose.geometry.dispose();U.hose.geometry=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,c,e),20,0.008,6,false);if(rest)return;
 if(Math.random()<0.5)puff(V(p.x,(p.y||K.top)+0.01,p.z),1,Math.random()<0.5?'#ff8a30':'#ffd27a');if(Math.random()<0.3)noise(0.08,0.02,900,0.4,0,300);
 const m=K.piece&&K.piece.material;if(m&&m.emissive){const cv=K.cells?K.rubN/K.cells.length:0;m.emissive.set('#ff4a10');m.emissiveIntensity=0.15+cv*0.55}}

/* ters çevirme: parçayı ve üstüne takılı parçaları arka yüzü üste gelecek şekilde çevirir */
function bFlip(){const pc=K.piece;if(!pc){stepDone(1);return}const L=[pc];Object.values(K.parts||{}).forEach(a=>(a||[]).forEach(o=>{if(o&&o.parent===K.work&&!L.includes(o)&&Math.hypot(o.position.x-BC.x,o.position.z-BC.z)<0.36)L.push(o)}));
 let done=false;const go=()=>{if(done)return;done=true;actions([]);const t0=K.top,y0=(Y+t0)/2,pv=new THREE.Group();pv.position.set(BC.x,y0,BC.z);K.work.add(pv);L.forEach(o=>pv.attach(o));sfx.drop();
  tween(0.7,k=>{pv.rotation.z=Math.PI*k;pv.position.y=y0+Math.sin(k*Math.PI)*0.2},()=>{pv.rotation.z=Math.PI;pv.position.y=y0;pv.updateMatrixWorld(true);let lift=0;try{const bb=new THREE.Box3().setFromObject(pv);lift=Math.max(0,Y-K.work.worldToLocal(bb.min.clone()).y)}catch(e){}pv.position.y+=lift;K.top=t0+lift;sfx.thud&&sfx.thud();puff(V(BC.x,Y,BC.z),8);stepDone(1,'Arka yüz üstte!')})};
 K.skipFn=()=>{go();return true};actions([btn('🔄 Ters çevir','g',go)]);tipStep(K.st.ad||'Ters çevir')}

/* At nalı: bükme */
function fiStage(){if(K.barrel)return;K.hid=[];K.work.children.slice().forEach(c=>{if(c.isMesh&&c.visible&&c!==K.band){c.visible=false;K.hid.push(c)}});if(K.band)K.band.visible=false;
 const H=0.3,Rb=0.148,pts=[];for(let k=0;k<=12;k++){const y=k/12*H;pts.push(new THREE.Vector2(Rb*(0.86+0.14*Math.sin(Math.PI*y/H)),y))}
 const g=new THREE.Group(),wm=new THREE.MeshStandardMaterial({color:'#a8743f',roughness:0.85,flatShading:true});const body=new THREE.Mesh(new THREE.LatheGeometry(pts,14),wm);body.castShadow=true;g.add(body);
 const lid=new THREE.Mesh(new THREE.CircleGeometry(Rb*0.86,14),new THREE.MeshStandardMaterial({color:'#c08a52',roughness:0.9}));lid.rotation.x=-Math.PI/2;lid.position.y=H-0.004;g.add(lid);
 for(let k=0;k<14;k++){const a=k/14*Math.PI*2;const ln=put(g,B(0.003,0.002,Rb*0.84),M('#7a5230'),Math.cos(a)*0.001,H-0.002,0);ln.rotation.y=a;ln.position.set(Math.sin(a)*Rb*0.42,H-0.002,Math.cos(a)*Rb*0.42);ln.castShadow=false}
 g.position.set(BC.x+0.53,Y,BC.z+0.08);g.scale.setScalar(0.7);K.work.add(g);K.barrel=g;K.barrelH=H;K.hoops=[]}
function bBend(){const st=K.st,full=!!st.full,N=st.n||1;if(full)fiStage();else if(K.piece&&K.piece.visible!==undefined)K.piece.visible=false;
 const R=0.15,L=full?2*Math.PI*R:0.5,AM=full?2*Math.PI:1.35*Math.PI,y=Y+0.02,TR=full?0.011:0.018;let mat,b=0,mesh=null,la=null,tot=0,made=0;
 const heat=()=>{mat=M('#8a8e94',0.35);mat.emissive=new THREE.Color('#ff4a10');mat.emissiveIntensity=0.45};heat();
 const build=()=>{const A=Math.max(0.001,b*AM),Rr=L/A,pts=[];for(let i=0;i<=40;i++){const f=i/40;if(b<0.01)pts.push(V(BC.x+(f-0.5)*L,y,BC.z));else{const t=(f-0.5)*A;pts.push(V(BC.x+Rr*Math.sin(t),y,BC.z-Rr*Math.cos(t)+(full?Rr:Rr*0.35)))}}const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,full&&b>=1),64,TR,6,full&&b>=1);if(mesh){mesh.geometry.dispose();mesh.geometry=g}else{mesh=new THREE.Mesh(g,mat);mesh.castShadow=true;K.work.add(mesh)}};build();
 const ring=dashRing(0.16,Y+0.004,26);K.hy=Y;const ctr=m=>{m.geometry.translate(-BC.x,-y,-(BC.z+R));m.position.set(BC.x,y,BC.z+R)};
 const lbl=()=>tipStep(full?`${N>1?(made+1)+'. çember · ':''}Bük · %${Math.round(b*100)}`:`Bük · %${Math.round(b*100)}`);
 const mv=p=>{toolAt(V(p.x,0,p.z),'cl',Y+0.05);const a=angAt(p);if(la!=null){const d=Math.abs(wrapA(a-la));if(d<0.8)tot+=d}la=a;b=Math.min(1,tot/(Math.PI*(full?2.2:1.6)));build();if(Math.random()<0.25)noise(0.05,0.02,500,0.5,0,200);lbl();if(b>=1)end()};
 const end=()=>{const m=mesh,mm=mat;tween(1,q=>mm.emissiveIntensity=0.45*(1-q));sf('cekic',0.5)||sfx.punch();
  if(full){ctr(m);K.hoops.push(m);made++;const a=m.position.clone(),to=V(BC.x-0.4,y+(made-1)*0.03,BC.z+0.05);tween(0.45,q=>{m.position.lerpVectors(a,to,q);m.scale.setScalar(1-0.45*q)});
   if(made<N){mesh=null;b=0;tot=0;la=null;heat();build();toast('Bir çember hazır, ikincisini bük',1300);lbl();return}}
  K.work.remove(ring);K.pd=K.pm=null;fin(1,full?'Çemberler hazır!':'Nal büküldü!')};
 K.pd=p=>{la=null;mv(p)};K.pm=mv;
 K.skipFn=()=>{K.work.remove(ring);if(full){while(made<N){b=1;build();const m=mesh;m.material.emissiveIntensity=0;ctr(m);K.hoops.push(m);made++;m.position.set(BC.x-0.4,y+(made-1)*0.03,BC.z+0.05);m.scale.setScalar(0.55);mesh=null;b=0;heat()}}else{b=1;build()}};lbl();tipStep(full?'Çubuğun etrafında daire çizerek tam çember yap':'Çubuğun etrafında daire çizerek bük')}
function bMount(){fiStage();const bar=K.barrel,H=K.barrelH,hs=K.hoops||[],lv=[H*0.8,H*0.22];let i=0,cur=null,off=null,sc=[];
 const a=bar.position.clone(),to=V(BC.x,Y,BC.z),s0=bar.scale.x;tween(0.5,q=>{bar.position.lerpVectors(a,to,q);bar.scale.setScalar(s0+(1-s0)*q)});
 hs.forEach(m=>{m.userData.home=m.position.clone();m.userData.hsc=m.scale.x});K.hy=Y+H;
 const tip=()=>tipStep(`Çember ${i+1}/${hs.length} · fıçının üstüne sürükle`);tip();
 K.pd=p=>{const m=hs[i];if(!m)return;if(Math.hypot(m.position.x-p.x,m.position.z-p.z)<0.22){cur=m;off=V(m.position.x-p.x,0,m.position.z-p.z);m.scale.setScalar(0.95);sfx.pick()}};
 K.pm=p=>{if(!cur)return;cur.position.set(p.x+off.x,Y+H+0.05,p.z+off.z)};
 K.pu=()=>{if(!cur)return;const m=cur;cur=null;const d=Math.hypot(m.position.x-BC.x,m.position.z-BC.z);
  if(d<0.1){sc.push(clamp(1-d/0.1,0.4,1));const fr=m.position.clone(),tg=V(BC.x,Y+lv[i],BC.z);tween(0.35,q=>m.position.lerpVectors(fr,tg,q));sf('cekic',0.4)||sfx.drop();puff(V(BC.x,Y+H,BC.z),4,'#c9a37a');i++;if(i>=hs.length){K.pd=K.pm=K.pu=null;setTimeout(()=>fin(avg(sc),'Çemberler fıçıya geçti!'),450)}else tip()}
  else{const fr=m.position.clone();tween(0.25,q=>m.position.lerpVectors(fr,m.userData.home,q));m.scale.setScalar(m.userData.hsc);toast('Fıçının tam üstüne bırak',800)}};
 K.skipFn=()=>{bar.position.copy(to);bar.scale.setScalar(1);hs.forEach((m,k)=>{m.scale.setScalar(0.95);m.position.set(BC.x,Y+(lv[k]||lv[0]),BC.z)})}}
/* Kupa: kilden kulp yuvarla, kupaya tak */
function bCoil(){const m=K.m3,ku=m&&m.kulp,cm=M(K.p.sheet||'#d9c8b0',0.75),N=6;let rolls=0,dir=0,run=0,lx=null,phase='roll',cur=null,off=null,sc=[],t0=tt;
 const c=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,12),cm);c.rotation.z=Math.PI/2;c.castShadow=true;const home=V(BC.x-0.05,K.top>Y+0.1?Y+0.02:K.top,BC.z+0.36);
 const grp=new THREE.Group();grp.add(c);grp.position.copy(home);K.work.add(grp);
 const shape=()=>{const k=rolls/N,r=0.04-0.026*k,L=0.07+0.17*k;c.scale.set(r,L,r);c.position.y=r};shape();K.hy=home.y;
 const tw=()=>ku?ku.getWorldPosition(new THREE.Vector3()):V(BC.x+0.17,Y,BC.z);
 const mark=dashRing(0.06,Y+0.004,20);mark.visible=false;
 tipStep(`Kili ileri geri yuvarla · 0/${N}`);
 K.pd=p=>{if(phase==='roll'){lx=p.x;run=0;dir=0;toolAt(V(p.x,0,p.z),'cl',home.y+0.05)}else if(Math.hypot(p.x-grp.position.x,p.z-grp.position.z)<0.16){cur=1;off=V(grp.position.x-p.x,0,grp.position.z-p.z);sfx.pick()}};
 K.pm=p=>{if(phase==='roll'){if(lx==null)return;toolAt(V(p.x,0,p.z),'cl',home.y+0.05);const d=p.x-lx;lx=p.x;if(Math.abs(p.z-home.z)>0.2)return;const sg=Math.sign(d);if(sg&&sg!==dir){if(Math.abs(run)>0.07){rolls++;sc.push(clamp(Math.abs(run)/0.15,0.4,1));shape();noise(0.12,0.03,400,0.35,0,180);tipStep(`Kili ileri geri yuvarla · ${rolls}/${N}`);if(rolls>=N)toAttach()}run=0;dir=sg}run+=d;c.rotation.x+=d*12;return}
  if(cur){grp.position.set(p.x+off.x,home.y+0.06,p.z+off.z)}};
 K.pu=()=>{if(phase==='roll'){lx=null;return}if(!cur)return;cur=null;const t=tw(),d=Math.hypot(grp.position.x-t.x,grp.position.z-t.z);
  if(d<0.1){sc.push(clamp(1-d/0.1,0.4,1));K.work.remove(grp);K.work.remove(mark);if(ku){ku.visible=true;ku.scale.setScalar(0.3);tween(0.3,q=>ku.scale.setScalar(0.3+0.7*q))}puff(V(t.x,Y+0.12,t.z),6,K.p.sheet||'#d9c8b0');sfx.drop();K.pd=K.pm=K.pu=null;fin(clamp(avg(sc)-(tt-t0>40?0.15:0),0.3,1),'Kulp kupaya yapıştı!')}
  else{const fr=grp.position.clone();tween(0.25,q=>grp.position.lerpVectors(fr,home,q));toast('Kulbu kupanın yanındaki halkaya bırak',900)}};
 const toAttach=()=>{phase='att';toolUp&&toolUp();const k0=c.scale.clone();tween(0.35,q=>{c.scale.set(k0.x,k0.y*(1-0.35*q),k0.z)});const t=tw();mark.position.set(t.x-BC.x,0,t.z-BC.z);mark.visible=true;tipStep('Kulbu kupanın yanına sürükle')};
 K.skipFn=()=>{K.work.remove(grp);K.work.remove(mark);if(ku)ku.visible=true}}
/* Nazar: cam katmanları */
function bLayer(){const L=[{r:0.112,c:'#ffffff',ad:'Beyaz'},{r:0.072,c:'#7fc8f0',ad:'Açık mavi'},{r:0.036,c:'#151313',ad:'Siyah'}];let i=0,cur=null,off=null,sc=[];const NZ=K.p.id==='nazar';if(NZ&&!K.m3)grow3D(1);const EY=NZ&&K.m3?K.m3.g.children.slice(1):[];EY.forEach(c=>c.visible=false);const top=K.top;
 const EYon=()=>{if(!EY.length)return;D.forEach(m=>K.work.remove(m));EY.forEach(c=>c.visible=true)};K.hy=top+0.02;
 const D=L.map((l,k)=>{const m=put(K.work,Cy(l.r,l.r,0.008,24),M(l.c,0.15),BC.x+0.42,top+0.01,BC.z-0.18+k*0.17);m.userData.home=m.position.clone();return m});
 const ring=new THREE.Mesh(new THREE.TorusGeometry(L[0].r,0.003,4,32),new THREE.MeshBasicMaterial({color:'#ffd23a'}));ring.rotation.x=Math.PI/2;ring.position.set(BC.x,top+0.006,BC.z);K.work.add(ring);
 const tip=()=>{if(i<L.length){ring.geometry.dispose();ring.geometry=new THREE.TorusGeometry(L[i].r,0.003,4,32);tipStep(`${L[i].ad} katmanı ${i+1}/${L.length} · ortaya sürükle`)}};tip();
 K.pd=p=>{const m=D[i];if(m&&Math.hypot(m.position.x-p.x,m.position.z-p.z)<0.14){cur=m;off=V(m.position.x-p.x,0,m.position.z-p.z);sfx.pick()}};
 K.pm=p=>{if(!cur)return;cur.position.set(p.x+off.x,top+0.03,p.z+off.z)};
 K.pu=()=>{if(!cur)return;const m=cur;cur=null;const d=Math.hypot(m.position.x-BC.x,m.position.z-BC.z);if(d<0.07){sc.push(clamp(1-d/0.07,0.3,1));const fr=m.position.clone(),to=V(BC.x,top+0.004+i*0.004,BC.z);tween(0.2,q=>m.position.lerpVectors(fr,to,q));sfx.drop();puff(to,4,L[i].c);i++;if(i>=L.length){K.work.remove(ring);setTimeout(EYon,260);fin(avg(sc),'Nazar katmanları tamam!')}else tip()}else{const fr=m.position.clone();tween(0.25,q=>m.position.lerpVectors(fr,m.userData.home,q));toast('Ortadaki halkaya bırak',700)}};
 K.skipFn=()=>{K.work.remove(ring);D.forEach((m,k)=>m.position.set(BC.x,top+0.004+k*0.004,BC.z));EYon()}}

function bHold(){K.hv=0;K.holding=false;const P=new THREE.Group(),wd=M('#5a3519');[-0.44,0.44].forEach(x=>{put(P,B(0.06,0.74,0.06),wd,x,0.37,0);put(P,B(0.13,0.04,0.13),M('#4a2c14'),x,0.02,0)});put(P,B(1.0,0.07,0.1),wd,0,0.75,0);
const sc=put(P,Cy(0.017,0.017,0.9,8),M('#9a9aa0',0.35),0,0,0),wh=new THREE.Group(),tr=put(wh,new THREE.TorusGeometry(0.1,0.012,6,20),M('#8a5530'),0,0,0);tr.rotation.x=Math.PI/2;for(let i=0;i<2;i++)put(wh,B(0.22,0.014,0.014),M('#8a5530'),0,0,0).rotation.y=i*Math.PI/2;P.add(wh);
const pl=new THREE.Group();put(pl,B(0.62,0.04,0.72),M('#8a5530'),0,0,0);put(pl,B(0.64,0.012,0.74),M('#7a7a80',0.35),0,0.026,0);P.add(pl);P.userData={sc,wh,pl};P.position.set(BC.x,K.top+0.6,BC.z);K.press=P;K.work.add(P);K.dev=null;if(K.st.tool){P.visible=false;const d=new THREE.Group();d.position.set(BC.x+0.42,Y,BC.z-0.05);K.work.add(d);K.dev=d;if(K.st.tool==='kompresor'){put(d,Cy(0.09,0.09,0.26,14),M('#c0392b',0.4),0,0.13,0);put(d,Cy(0.035,0.035,0.01,12),M('#f4ecd8'),0,0.2,0.09).rotation.x=Math.PI/2;const ho=put(d,new THREE.TorusGeometry(0.16,0.01,5,16,Math.PI),M('#222'),-0.2,0.12,0);ho.rotation.y=Math.PI/2}else{place('solder',{par:d,w:0.28});const f=put(d,new THREE.ConeGeometry(0.025,0.09,8),new THREE.MeshBasicMaterial({color:'#4aa8ff'}),-0.35,0.08,0.05);f.rotation.z=Math.PI/2;d.userData.flame=f}}pressPos(0);tween(0.35,k=>P.position.y=K.top+0.6*(1-k));
ui.act.innerHTML='<div class="gauge"><div class="gz"></div><div class="gf" id="gf"></div></div>';const b=btn('Basılı tut','g');b.style.minWidth='60%';
b.onpointerdown=e=>{e.preventDefault();K.holding=true};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{if(K.holding)eHold()};b.oncontextmenu=e=>e.preventDefault();ui.act.appendChild(b)}
function pressPos(v){const P=K&&K.press;if(!P)return;const k=Math.min(1,v/100),py=0.38-0.34*k,U=P.userData;U.pl.position.y=py;U.sc.position.y=py+0.47;U.wh.position.y=py+0.92;U.wh.rotation.y=k*9;if(K.piece)K.piece.scale.z=K.st&&K.st.tool==='kompresor'?0.55+0.45*k:1-0.35*Math.max(0,k-0.8)/0.2;if(K.dev&&K.dev.userData.flame)K.dev.userData.flame.scale.setScalar(0.5+k*1.5)}
function eHold(){if(G.step!=='hold')return;sfx.thud();K.holding=false;const v=K.hv,s=v>=100?0.15:clamp(1-Math.abs(v-74)/38,0,1),P=K.press,w=K.work;if(P){puff(V(BC.x-0.3,K.top,BC.z),5);puff(V(BC.x+0.3,K.top,BC.z),5);K.press=null;const tmpK={press:P,piece:K.piece};tween(0.3,k=>{const U=P.userData,kk=Math.min(1,v/100)*(1-k),py=0.38-0.34*kk;U.pl.position.y=py;U.sc.position.y=py+0.47;U.wh.position.y=py+0.92;U.wh.rotation.y=kk*9;if(tmpK.piece)tmpK.piece.scale.z=1},()=>tween(0.3,k=>P.position.y=K.top+0.7*k,()=>w.remove(P)))}
stepDone(s,v>=100?'Fazla bastın!':v<50?'Az bastın':null)}
function bRub(){const sh=K.p.shape(),poly=sh.getPoints(40);let x0=9,x1=-9,y0=9,y1=-9;poly.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)});
const cells=[];for(let x=x0;x<=x1;x+=0.03)for(let y=y0;y<=y1;y+=0.03)if(pip(x,y,poly))cells.push({p:V(BC.x+x,K.top,BC.z-y),on:false});
if(K.is3d&&K.m3){const cs=[],bb=new THREE.Box3().setFromObject(K.m3.g),yMin=bb.min.y+(bb.max.y-bb.min.y)*0.3;cells.forEach(c=>{const h=hitTop(c.p.x,c.p.z);if(h&&h.y>yMin){c.p=V(h.x,h.y+0.002,h.z);cs.push(c)}});if(cs.length<=8){cs.length=0;for(let x=bb.min.x;x<=bb.max.x;x+=0.018)for(let z=bb.min.z;z<=bb.max.z;z+=0.018){const h=hitTop(x,z);if(h)cs.push({p:V(h.x,h.y+0.002,h.z),on:false})}}if(cs.length)cells.splice(0,cells.length,...cs)}K.cells=K.st.k==='oy'?cells.filter(c=>{const x=c.p.x-BC.x,y=-(c.p.z-BC.z);return (x/0.085)**2+((y-0.2)/0.13)**2<1}):cells;K.rubN=0;K.rubT0=-1;K.rubbing=false}
function pip(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){if(((p[i].y>y)!==(p[j].y>y))&&(x<(p[j].x-p[i].x)*(y-p[i].y)/(p[j].y-p[i].y)+p[i].x))c=!c}return c}
function rubAt(p){if(K.rubT0<0)K.rubT0=tt;if(K.st.k==='torch')torchAt(p);else toolAt(p,({sekil:'cl',karistir:'mx',zimpara:'blk',incelt:'kz',oy:'sp'})[K.st.k]||'cl');sThr(({zimpara:sfx.sand,incelt:sfx.skive,oy:sfx.skive})[K.st.k]||sfx.wax,0.14);K.cells.forEach(c=>{if(!c.on&&Math.hypot(c.p.x-p.x,c.p.z-p.z)<0.05*eqMul(K.tool)){c.on=true;K.rubN++}});const cv=K.rubN/K.cells.length;tipStep('Tamamlandı: %'+Math.round(cv*100));if(cv>=0.92)eRub()}
function eRub(){if(G.step!=='rub')return;K.rubbing=false;const s=clamp(1.2-(tt-K.rubT0)/7,0.4,1),m=K.piece.material;
const rk=K.st.k;if(rk==='cila'){m.roughness=0.3;m.color.set(shade(K.p.sheet,-0.1));K.cila=true}else if(rk==='parlat')m.roughness=0.35;else if(rk==='zimpara')m.color.set(shade(K.p.sheet,0.1));else if(rk==='oy'||rk==='sekil')m.color.set(shade(K.p.sheet,-0.06));else if(rk==='karistir')m.color.set(shade(K.p.sheet,0.08));else if(rk==='torch'){if(TCH)TCH.visible=false;if(m.emissive){const e0=m.emissiveIntensity;tween(1.2,q=>m.emissiveIntensity=e0*(1-q))}m.color.set(shade(K.p.sheet,-0.04))}K.cells=null;stepDone(s,rk==='torch'?'Ateşte pişti!':null)}
function paintHex(){if(!K.color||!K.color.id)return K.p.sheet;if(K.painted)return K.color.hex;return '#'+new THREE.Color(K.p.sheet).lerp(new THREE.Color(K.color.hex),K.pn/K.pcN).getHexString()}
function mkPaint(){const bb=new THREE.Box3().setFromObject(K.model.g),cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2,rx=(bb.max.x-bb.min.x)/2,rz=(bb.max.z-bb.min.z)/2,c=[];
for(let x=-rx;x<=rx;x+=0.045)for(let z=-rz;z<=rz;z+=0.045)if((x/rx)**2+(z/rz)**2<=1)c.push({p:V(cx+x,Y+0.12,cz+z),on:false});K.pc=c;K.ptop=bb.max.y+0.005;TL.br.userData.tip.material.color.set(K.color.hex);K.pcN=c.length||1;K.pn=0}
function paintAt(p){sThr(sfx.brush,0.3);toolAt(p,'br',K.ptop);K.pc.forEach(c=>{if(!c.on&&Math.hypot(c.p.x-p.x,c.p.z-p.z)<0.085*eqMul('firca')){c.on=true;K.pn++}});const cv=K.pn/K.pcN;K.model.um.color.set(paintHex());K.model.um.roughness=0.45;tipStep('Boyandı: %'+Math.round(cv*100));
if(cv>=0.9){K.pc=null;K.painted=true;K.rubbing=false;sfx.good();build(false);renderDesign();tipStep('Boya tamam · Sürükleyip çevir, sonra Bitir')}}
function bDesign(){K.work.clear();if(TOOL)TOOL.visible=false;K.painted=false;K.pc=null;K.pn=0;K.pcN=1;K.nat={hex:K.p.sheet,ad:'Doğal'};K.color=K.p.need.boya?null:K.nat;K.rx=K.ry=0;K.style=K.p.styles?(G.order.style||K.p.styles[0]):null;build(true);renderDesign()}
function build(pop){if(K.model)K.work.remove(K.model.g);K.model=K.p.build(paintHex(),K.style,K);K.model.g.position.copy(BC);K.model.g.scale.setScalar(1.6);K.work.add(K.model.g);{let b=new THREE.Box3().setFromObject(K.model.g),z=b.getSize(V(0,0,0));const mx=Math.max(z.x,z.y*1.25,z.z);if(mx>0.7){K.model.g.scale.multiplyScalar(0.7/mx);b=new THREE.Box3().setFromObject(K.model.g);z=b.getSize(V(0,0,0))}K.mR=Math.max(z.x,z.z)/2;K.mH=z.y;K.mS=K.model.g.scale.x}applySpin();
if(pop){const g=K.model.g,S=K.mS||1.6;g.scale.set(S,0.05*S,S);tween(0.45,k=>g.scale.set(S,S*(0.05+0.95*k),S))}}
function applySpin(){if(!K||!K.model)return;const g=K.model.g;g.rotation.set(K.rx||0,K.ry||0,0);g.position.y=BC.y+(K.mR||0.2)*Math.abs(Math.sin(K.rx||0))+(K.mH||0)*(1-Math.cos(K.rx||0))*0.5+0.01}
function renderDesign(){const L=[];if(K.p.wood)L.push(btn('Doğal','l'+(K.color===K.nat?' sel':''),()=>{K.color=K.nat;K.pc=null;K.painted=false;build(false);renderDesign()}));
if(K.p.need.boya||K.p.wood)PAINTS.filter(p=>G.inv['boya_'+p.id]>0).forEach(p=>{const b=btn('','col'+(K.color===p?' sel':''),()=>{if(K.color===p)return;K.color=p;K.painted=false;K.pn=0;K.pcN=1;K.rx=K.ry=0;sfx.drop();build(false);mkPaint();renderDesign();tipStep('Parmağınla boyayı ürüne sür')});b.style.background=p.hex;b.setAttribute('aria-label',p.ad);L.push(b)});
if(K.p.styles)K.p.styles.forEach(st=>L.push(btn(st,'l'+(K.style===st?' sel':''),()=>{K.style=st;build(false);renderDesign()})));
L.push(btn('Bitir','g',finish,!K.color||(!!K.color.id&&!K.painted)));actions(L);tipStep((G.order.free?'Serbest tasarım':G.order.color||G.order.style?`Sipariş: ${[G.order.color&&G.order.color.ad,G.order.style].filter(Boolean).join(' · ')}`:K.p.wood?'İster boya, ister doğal bırak':'Tasarım')+' · Çevirmek için sürükle')}
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
function finish(){if(!K.color||(K.color.id&&!K.painted))return;const o=G.order;if(K.color.id)G.inv['boya_'+K.color.id]--;K.rx=K.ry=0;applySpin();G.step=null;actions([]);tip(null);
if(o.rep){repFinish(o);return}
if(o.free){const work=avg(K.scores),stars=qcCap(clamp(Math.round(work*5)-(K.skips?1:0),1,5)),it={id:++G.sid,pid:K.p.id,col:K.color.id||null,style:K.style,stars};if(mqRoll(stars)){it.mq=1;G.st.mq=(G.st.mq||0)+1}it.price=sugg(it);K.res={item:it,ux:uxCheck(stars)};
Q.forEach(x=>x.g.visible=true);const g=K.model.g,fr=g.position.clone();view='home';finCam(()=>{sway=1;showFree()});tween(1.1,k=>{g.position.lerpVectors(fr,V(2.3,1.6,-1.0),k);g.scale.setScalar((K.mS||1.6)*(1-0.5*k))});return}
const work=avg(K.scores),colorOk=!o.color||K.color.id===o.color.id,styleOk=!o.style||K.style===o.style,late=K.late,B0=o.budget,L=[];let pay=B0;
const cut=(t,f)=>{const v=Math.round(B0*f);if(v>0){L.push([t,-v]);pay-=v}};
if(work<0.85)cut('İşçilik kusuru',(0.85-work)*0.6);if(K.skips)cut(`Eksik adım ×${K.skips}`,0.12*K.skips);if(!colorOk)cut('Yanlış renk',0.3);if(!styleOk)cut('Yanlış model',0.2);if(late)cut('Geç teslim',0.25);
const stars=qcCap(clamp(Math.round((0.7*work+0.3*((colorOk?0.6:0)+(styleOk?0.4:0)))*5)-(late?1:0)-(K.skips?1:0),1,5));
if(o.hurry&&!late){const v=Math.round(B0*0.2);L.push(['Acele bonusu',v]);pay+=v}if(stars===5){L.push(['Bahşiş',15]);pay+=15}{const cb=comboPct();if(cb>0&&stars>=4){const v=Math.round(B0*cb);L.push([`Kombo x${K.cbM}`,v]);pay+=v}}let mq=0;if(mqRoll(stars)){mq=1;const v=Math.round(B0*0.5);L.push(['✨ Usta işi',v]);pay+=v}
pay=Math.max(Math.round(B0*0.15),pay);K.res={stars,pay,L,colorOk,styleOk,late,mq};
Q.forEach(x=>x.g.visible=true);const g=K.model.g,fr=g.position.clone();view='home';finCam(()=>{sway=1;showResult()});tween(1.1,k=>{g.position.lerpVectors(fr,V(0.25,Y,1.35),k);g.scale.setScalar((K.mS||1.6)*(1-0.375*k))})}
function showFree(){if(G.order&&G.order.ust){ustResult();return}G.phase='result';refresh();const it=K.res.item,pct=v=>'%'+Math.round(v*100);sfx.good();
tip(null);openSheet('result',`<h3>${pr(it).ad} vitrine kondu</h3>${uxHtml(K.res.ux)}${it.mq?'<div class="mqB">✨ Usta işi! Değeri %50 fazla ✨</div>':''}`+resSum(it.stars)+
`<div class="rtot"><span>Vitrin fiyatı · Vitrin'de değiştirebilirsin</span><b>${it.price} altın</b></div><div style="text-align:center"><button class="btn g" id="freeOk">Tamam</button></div>`);$('freeOk').onclick=freeDone}
function freeDone(){show(ui.modal,false);modalMode=null;const it=K.res.item,w=K.work,g=K.model.g;if(G.stock.length<vitCap())G.stock.push(it);else{G.store=G.store||[];G.store.push(it);storeSync();setTimeout(()=>toast('Vitrin dolu, ürün depo rafına kondu',1800),600)}
cupRec(it.pid,it.stars);if(it.stars>=3){const e=G.cat[it.pid]||(G.cat[it.pid]={n:0,best:0});e.n++;e.best=Math.max(e.best,it.stars)}
tween(0.3,k=>g.scale.setScalar(Math.max(0.01,0.8*(1-k))),()=>craft.remove(w));G.phase='idle';G.order=null;vitrinSync();levelUp();save();refresh();if(Q[0]&&Q[0].at)present(Q[0])}
function showResult(){G.phase='result';refresh();const r=K.res,o=G.order;G.bubOn=true;if(r.stars>=4){sfx.good();anim(Q[0],'clap',true)}else sfx.bad();
say(r.late?'Çok geç kaldınız ama...':r.stars>=5?'Muhteşem olmuş, elinize sağlık!':r.stars>=4?'Çok güzel, teşekkürler!':!r.colorOk?'Bu renk istediğim değildi!':!r.styleOk?'Ben başka bir model istemiştim...':K.skips?'Bu yarım kalmış gibi...':r.stars>=3?'Fena değil.':'Hmm, biraz özensiz...');
const pct=v=>'%'+Math.round(v*100);
tip(null);let h=`<h3>${o.p.ad} hazır</h3>${r.mq?'<div class="mqB">✨ Usta işi! ✨</div>':''}`+resSum(r.stars)+`<div class="rl"><div class="brk"><span>Anlaşılan fiyat</span><b>${o.budget}</b></div>`+r.L.map(l=>`<div class="brk"><span>${l[0]}</span><b class="${l[1]<0?'cutc':'bonc'}">${l[1]>0?'+':'−'}${Math.abs(l[1])}</b></div>`).join('')+
`</div><div class="rtot"><span>Ödeme</span><b>${r.pay} altın</b></div><div style="text-align:center"><button class="btn g" id="deliver">Teslim et</button></div>`;
openSheet('result',h);$('deliver').onclick=deliver}
function deliver(){show(ui.modal,false);modalMode=null;const r=K.res,c=Q[0],pid=G.order.p.id,ord=G.order;cupRec(pid,r.stars);G.reg=G.reg||[];if(ord.reg){const rg=G.reg.find(x=>x.ad===ord.reg);if(rg)rg.vis++;if(r.stars>=4){const tip=Math.round(r.pay*0.15);G.gold+=tip;setTimeout(()=>toast(`${ord.reg} bahşiş bıraktı: +${tip}`,1600),1400)}}else if(r.stars>=5&&G.reg.length<8&&Math.random()<0.5&&Q[0]&&Q[0].sex){const sx=Q[0].sex,nm=(sx==='f'?RN_F:RN_M).filter(n=>!G.reg.some(x=>x.ad===n));if(nm.length){const ad=pick(nm);G.reg.push({ad,fav:pid,vis:1,sex:sx});setTimeout(()=>toast(`${ad} müdavimin oldu!`,1800),1500)}}G.gold+=r.pay;G.st.earned+=r.pay;sfx.cash();G.st.deliv++;chDeliv();if(r.stars>=4&&dB('tip')){const tp=Math.round(r.pay*dB('tip'));if(tp>0){G.gold+=tp;setTimeout(()=>toast(`Müzik keyfi bahşişi: +${tp} altın`,1500),2600)}}if(r.stars>=3&&Math.random()<dB('rep'))G.rep+=1;if(r.stars===5)G.st.five++;if(r.mq)G.st.mq=(G.st.mq||0)+1;setTimeout(()=>gemRoll(r.stars===5?GEM_P.bes:GEM_P.teslim,'Müşteri elmas hediye etti!'),1800);G.rep=Math.max(0,G.rep+({5:3,4:2,3:1}[r.stars]||-2));if(ord.vip&&r.stars>=3){const vr=Math.round(20*r.stars/5);G.rep+=vr;setTimeout(()=>toast('Usta müşteri memnun kaldı: +'+vr+' itibar',2000),1300)}
if(r.stars>=3){const e=G.cat[pid]||(G.cat[pid]={n:0,best:0});e.n++;e.best=Math.max(e.best,r.stars)}
if(G.first){G.first=false;spawnT=5}G.phase='leaving';G.order=null;G.n++;
levelUp();
refresh();actions([]);const g=K.model.g,w=K.work;tween(0.4,k=>g.scale.setScalar(Math.max(0.01,1-k)),()=>craft.remove(w));toast('+'+r.pay+' altın',1200);sfx.coin();if(r.stars===5)sfx.fan();save();
setTimeout(()=>{G.bubOn=false;say(null);leave(c)},1300)}

/* Ahşap yay: ısıt-yağla, elle ger, zımparala, kiriş bağla */
const BOWL=0.62;
function bowSt(){if(K.bow&&K.bow.g.parent)return K.bow;if(K.piece&&K.piece.visible!==undefined)K.piece.visible=false;
 const g=new THREE.Group();g.position.set(BC.x+0.07,K.top+0.016,BC.z);K.work.add(g);
 const mat=new THREE.MeshStandardMaterial({color:'#b98552',roughness:0.85,flatShading:true});K.bow={g,mat,b:0,s:0,mesh:null,str:null};bowBuild();return K.bow}
function bowCurve(){const w=K.bow,A=Math.max(0.0001,w.b*0.55*Math.PI),pts=[];
 for(let i=0;i<=40;i++){const f=i/40;let x=0,z=(f-0.5)*BOWL;if(w.b>0.01){const R=BOWL/A,t=(f-0.5)*A;x=-(R*Math.cos(t)-R*Math.cos(A/2));z=R*Math.sin(t)}
  const e=Math.max(0,Math.abs(2*f-1)-0.82)/0.18;x+=w.s*0.03*e*e;pts.push(V(x,0,z))}
 return new THREE.CatmullRomCurve3(pts)}
function bowBuild(){const w=K.bow,c=bowCurve(),T=48,RS=6,geo=new THREE.TubeGeometry(c,T,1,RS,false),pa=geo.attributes.position,P=V(0,0,0),v=V(0,0,0);
 for(let i=0;i<=T;i++){const f=i/T;c.getPointAt(f,P);const u=Math.abs(2*f-1);let r=0.013*(1-w.s*0.5*Math.pow(u,1.5))+w.s*0.004*Math.exp(-Math.pow((f-0.5)/0.07,2));
  for(let j=0;j<=RS;j++){const k=i*(RS+1)+j;v.fromBufferAttribute(pa,k).sub(P);v.multiplyScalar(r);v.y*=0.75;pa.setXYZ(k,P.x+v.x,P.y+v.y,P.z+v.z)}}
 pa.needsUpdate=true;geo.computeVertexNormals();if(w.mesh){w.mesh.geometry.dispose();w.mesh.geometry=geo}else{w.mesh=new THREE.Mesh(geo,w.mat);w.mesh.castShadow=true;w.g.add(w.mesh)}}
function bowTips(){const c=bowCurve(),g=K.bow.g;return [c.getPointAt(0).add(g.position),c.getPointAt(1).add(g.position)]}
function bowNear(p){const c=bowCurve(),g=K.bow.g;let best=9,bf=0;for(let i=0;i<=20;i++){const q=c.getPointAt(i/20).add(g.position),d=Math.hypot(p.x-q.x,p.z-q.z);if(d<best){best=d;bf=i/20}}return [best,bf]}

function bBowHeat(){const w=bowSt();let heat=0,hold=false,ph='heat',seg=new Set(),t0=tt;const base=new THREE.Color('#b98552');
 ui.act.innerHTML='<div class="gauge"><div class="gf" id="gf" style="width:0%;background:linear-gradient(90deg,#f2c46a,#d0542a)"></div></div>';
 const b=btn('🔥 Isıt (basılı tut)','g',()=>{});b.style.minWidth='60%';b.onpointerdown=e=>{e.preventDefault();hold=true};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{hold=false};b.oncontextmenu=e=>e.preventDefault();ui.act.appendChild(b);
 K.tick=dt=>{dt=dt||0.016;if(ph!=='heat')return;
  if(hold){heat=Math.min(1,heat+dt/2.4);if(Math.random()<0.7){const z=(Math.random()-0.5)*BOWL;puff(V(w.g.position.x+(Math.random()-0.5)*0.03,K.top+0.02,BC.z+z),1,Math.random()<0.5?'#ffb24a':'#ff7a2a')}if(Math.random()<0.08)noise(0.25,0.012,2400,0.7)}
  w.mat.color.copy(base).lerp(new THREE.Color('#7a4a26'),heat*0.45);w.mat.emissive=new THREE.Color('#ff5a10');w.mat.emissiveIntensity=heat*0.18*(hold?1:0.6);
  const g=$('gf');if(g)g.style.width=(heat*100)+'%';tipStep(hold?`Isınıyor · %${Math.round(heat*100)}`:'Butona basılı tut, çıta ısınsın');
  if(heat>=1){ph='oil';ui.act.innerHTML='';sfx.good();tween(0.8,q=>w.mat.emissiveIntensity=0.18*(1-q));tipStep('Fırçayı çıta boyunca gezdirip yağla')}};
 const oil=p=>{if(ph!=='oil')return;toolAt(V(p.x,0,p.z),'br');const [d,f]=bowNear(p);if(d<0.07){seg.add(Math.min(11,Math.floor(f*12)));if(Math.random()<0.3)puff(V(p.x,K.top+0.03,p.z),1,'#e8b84a')}
  const k=seg.size/12;w.mat.roughness=0.85-0.5*k;w.mat.color.copy(base).lerp(new THREE.Color('#7a4a26'),0.45).lerp(new THREE.Color('#a8642a'),k*0.4);tipStep(`Yağlama %${Math.round(k*100)}`);
  if(seg.size>=11){ph='done';K.pd=K.pm=null;fin(clamp(1.2-(tt-t0)/16,0.5,1),'Çıta ısındı ve yağlandı, esnemeye hazır!')}};
 K.pd=oil;K.pm=oil;K.skipFn=()=>{K.tick=null;w.mat.emissiveIntensity=0;w.mat.roughness=0.4};tipStep('Butona basılı tut, çıta ısınsın')}

function bBowBend(){const w=bowSt();w.mat.emissiveIntensity=0;let la=null,tot=0,t0=tt;
 const mv=p=>{toolAt(V(p.x,0,p.z),'cl',K.top+0.05);const a=Math.atan2(p.z-BC.z,p.x-BC.x);if(la!=null){const d=Math.abs(wrapA(a-la));if(d<0.8)tot+=d}la=a;
  w.b=Math.min(1,tot/(Math.PI*1.4));bowBuild();if(tt-(K.rsn||0)>0.25){K.rsn=tt;noise(0.14,0.025,380,0.5,0,160)}tipStep(`Germe %${Math.round(w.b*100)}`);
  if(w.b>=1){K.pd=K.pm=null;sfx.punch();puff(V(w.g.position.x-0.1,K.top+0.05,BC.z),4,'#d8b88a');fin(clamp(1.2-(tt-t0)/14,0.5,1),'Çıta yay şeklini aldı!')}};
 K.pd=p=>{la=null;mv(p)};K.pm=mv;K.pu=()=>{la=null};K.skipFn=()=>{w.b=1;bowBuild()};tipStep('Parmağınla yarım daireler çizerek çıtayı ger')}

function bBowSand(){const w=bowSt();if(w.b<1){w.b=1;bowBuild()}let dist=0,lp=null,t0=tt;
 const mv=p=>{toolAt(V(p.x,0,p.z),'blk');const [d]=bowNear(p);if(lp&&d<0.08){dist+=Math.hypot(p.x-lp.x,p.z-lp.z);w.s=Math.min(1,dist/2.6);bowBuild();if(Math.random()<0.35)puff(V(p.x,K.top+0.03,p.z),1,'#e2c79a');if(tt-(K.rsn||0)>0.12){K.rsn=tt;noise(0.08,0.02,1800,0.6,0,900)}}lp=p.clone();
  w.mat.color.lerp(new THREE.Color('#b0703a'),0.004);tipStep(`Zımpara %${Math.round(w.s*100)}`);
  if(w.s>=1){K.pd=K.pm=null;fin(clamp(1.2-(tt-t0)/14,0.5,1),'Uçlar inceldi, kabza belirdi!')}};
 K.pd=p=>{lp=null;mv(p)};K.pm=mv;K.pu=()=>{lp=null};K.skipFn=()=>{w.s=1;bowBuild()};tipStep('Zımparayı yay boyunca ileri geri sür')}

function bBowString(){const w=bowSt();if(w.s<1){w.s=1;w.b=Math.max(w.b,1);bowBuild()}const tips=bowTips(),done=[false,false],wm=M('#efe3c8',0.6),mk=[];
 tips.forEach((q,i)=>{const r=dashRing(0.045,K.top+0.02,14,'#ffe08a');r.position.set(q.x-BC.x,0,q.z-BC.z);K.work.add(r);mk.push(r)});
 let line=null;const lineTo=(a,b,slack)=>{const m=a.clone().lerp(b,0.5);m.x-=slack;const c=new THREE.QuadraticBezierCurve3(a,m,b),g=new THREE.TubeGeometry(c,16,0.0025,5,false);if(line){line.geometry.dispose();line.geometry=g}else{line=new THREE.Mesh(g,wm);K.work.add(line)}};
 const wrap=(i,cb)=>{const q=tips[i],G0=new THREE.Group();G0.position.copy(q);K.work.add(G0);let n=0;const iv=setInterval(()=>{if(K.dead){clearInterval(iv);return}const t=put(G0,new THREE.TorusGeometry(0.009,0.0025,5,10),wm,0,0.004+n*0.0035,(i?-1:1)*n*0.004);t.rotation.y=Math.PI/2;t.scale.setScalar(0.01);tween(0.15,k=>t.scale.setScalar(Math.max(0.01,k)));noise(0.05,0.02,900,0.5,0,400);if(++n>=6){clearInterval(iv);cb&&cb()}},120)};
 const tap=p=>{for(let i=0;i<2;i++){if(done[i])continue;const q=tips[i];if(Math.hypot(p.x-q.x,p.z-q.z)<0.09){done[i]=true;tween(0.3,k=>mk[i].scale.setScalar(Math.max(0.01,1-k)),()=>K.work.remove(mk[i]));
   wrap(i,()=>{if(done[0]&&done[1]){const a=tips[0].clone(),b=tips[1].clone();a.y=b.y=K.top+0.02;tween(0.5,k=>lineTo(a,b,0.06*(1-k)),()=>{sfx.good();noise(0.2,0.04,220,0.4,0,140);fin(1,'Kiriş bağlandı, yay hazır!')})}
    else{const a=tips[i].clone();a.y=K.top+0.02;const o=tips[1-i].clone();o.y=a.y;lineTo(a,a.clone().lerp(o,0.55),0.04);tipStep('Şimdi öbür ucu bağla')}});return}}};
 K.pd=tap;K.skipFn=()=>{mk.forEach(m=>K.work.remove(m));const a=tips[0].clone(),b=tips[1].clone();a.y=b.y=K.top+0.02;lineTo(a,b,0)};tipStep('Yayın iki ucuna dokunup kirişi bağla')}

/* ---------- Kraft kombo + usta işi ---------- */
/* kusursuz adım (%90+) art arda gelirse kombo büyür; kombo ödeme bonusu ve usta işi şansı getirir */
const CBOK=0.9;
function comboStep(s){if(!K||!K.st||K.st.t==='flip'||K.st.t==='design')return K?K.cb:0;if(s>=CBOK){K.cb=(K.cb||0)+1;K.cbM=Math.max(K.cbM||0,K.cb);if(G.st)G.st.cbMax=Math.max(G.st.cbMax||0,K.cb);if(K.cb>=2){if(!sf('kombo',K.cb>=5?0.32:0.22))try{sfx.coin()}catch(e){}cbPop(K.cb)}}else K.cb=0;return K.cb}
/* x3'ten itibaren her kombo adımı +%5, en fazla +%25 */
const comboPct=()=>K&&K.cbM>=3?Math.min(0.25,(K.cbM-2)*0.05):0;
/* usta işi: sadece 5 yıldız; temel %4, her kombo adımı +%2, en fazla %20 */
function mqRoll(stars){if(stars<5||!K||K.skips)return false;const p=Math.min(0.2,0.04+0.02*(K.cbM||0));return Math.random()<p}
function cbPop(n){let el=document.getElementById('cbPop');if(!el){el=document.createElement('div');el.id='cbPop';document.body.appendChild(el)}
 const lv=n>=8?3:n>=5?2:1,ry=Array.from({length:12},(_,i)=>`<path d="M50 50 L${(50+48*Math.cos((i/12)*6.283-0.13)).toFixed(1)} ${(50+48*Math.sin((i/12)*6.283-0.13)).toFixed(1)} L${(50+48*Math.cos((i/12)*6.283+0.13)).toFixed(1)} ${(50+48*Math.sin((i/12)*6.283+0.13)).toFixed(1)}Z"/>`).join('');
 el.className='cl'+lv;el.innerHTML=`<svg class="cbR" viewBox="0 0 100 100" aria-hidden="true"><g>${ry}</g></svg><svg class="cbS" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="25" class="in"/></svg><div class="cbM"><b>x${n}</b><small>KOMBO</small></div>`+Array.from({length:8},(_,i)=>`<i style="--a:${i*45+22}deg;--d:${0.05*i}s"></i>`).join('');
 void el.offsetWidth;el.classList.add('on');
 try{if(K&&K.work&&typeof sparkle==='function'){const p=V(BC.x,(typeof Y!=='undefined'?Y:1)+0.08,BC.z);sparkle(p,6+lv*4,lv===3?['#e9d2ff','#ffffff','#c79bff']:lv===2?['#fff2a8','#ffffff','#ffd25a']:['#ffd9a0','#ffffff','#ffb86b'],0.04,true);if(lv>1)ringPulse(p,0.16,lv===3?'#d9b8ff':'#ffe08a')}}catch(e){}}
/* kraft sonucu özeti: yıldız, ortalama, adım sayısı, kombo, adım çubukları, zayıf adımlar; tüm liste açılır */
/* kalite kontrolü (akort, çekiş, tetik): düşük puan yıldızı sınırlar */
function qcCap(st){if(!K||K.qc==null)return st;return Math.min(st,K.qc<0.6?3:K.qc<0.85?4:5)}
function resSum(stars){const sc=K.scores||[],nm=K.names||[],n=sc.length,av=n?Math.round(avg(sc)*100):0,col=v=>v>=0.9?'#3f9a7c':v>=0.7?'#d9a23a':'#d0503c';
 const weak=sc.map((v,i)=>[v,nm[i]]).filter(x=>x[0]<0.8).sort((a,b)=>a[0]-b[0]).slice(0,2);
 return `<div class="rsum"><div class="stars">${'★'.repeat(stars)}<i>${'★'.repeat(5-stars)}</i></div><div class="rsg"><div><b>%${av}</b><small>ortalama</small></div><div><b>${n}</b><small>adım</small></div><div><b>${K.cbM>=2?'x'+K.cbM:'–'}</b><small>en uzun kombo</small></div></div>
 ${K.qc!=null?`<div class="rqc ${K.qc>=0.85?'ok':K.qc>=0.6?'md':'no'}">Kalite kontrolü: <b>%${Math.round(K.qc*100)}</b>${K.qc<0.6?' · en fazla 3★':K.qc<0.85?' · en fazla 4★':' · geçti'}</div>`:''}<div class="rsb${n>12?' rsn':''}">${sc.map((v,i)=>`<i title="${esc(nm[i]||'')}" style="height:${Math.max(10,Math.round(v*100))}%;background:${col(v)}"><em>${n>12?'':'%'}${Math.round(v*100)}</em><u>${i+1}</u></i>`).join('')}</div><div class="rsl">Çubuklar adım sırası · üstteki sayı o adımın puanı</div>
 ${weak.length?`<div class="rsw">Geliştirilebilir: ${weak.map(w=>`<b>${esc(w[1])}</b> %${Math.round(w[0]*100)}`).join(' · ')}</div>`:'<div class="rsw" style="color:#2f7a63">Bütün adımlar temiz!</div>'}
 <details class="rsd"><summary>Tüm adımlar</summary>${sc.map((v,i)=>`<div class="brk"><span>${esc(nm[i]||'')}</span><b style="color:${col(v)}">%${Math.round(v*100)}</b></div>`).join('')}</details></div>`}

/* ---------- Üst kat adımları: kakma (sedef yerleştirme) ve akort ---------- */
/* ortak: parıltı efekti (yıldız sprite, toplamalı karışım) */
let STARTX=null;
function starTex(){if(STARTX)return STARTX;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(0.25,'rgba(255,250,220,0.85)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
 x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,255,255,0.9)';x.beginPath();x.moveTo(32,2);x.lineTo(35,29);x.lineTo(62,32);x.lineTo(35,35);x.lineTo(32,62);x.lineTo(29,35);x.lineTo(2,32);x.lineTo(29,29);x.closePath();x.fill();STARTX=new THREE.CanvasTexture(c);return STARTX}
function sparkle(pos,n,cols,sz,up){const par=(K&&K.work&&G.phase==='craft')?K.work:S;cols=cols||['#ffffff','#fff2c0','#bff3ff'];for(let i=0;i<n;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:starTex(),color:cols[i%cols.length],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));const s0=(sz||0.035)*(0.6+Math.random()*0.8);m.scale.set(s0,s0,1);m.position.copy(pos);par.add(m);
 const a=Math.random()*Math.PI*2,r=0.02+Math.random()*0.07,vy=(up==null?0.06:up)*(0.5+Math.random()),d=0.45+Math.random()*0.4,dl=Math.random()*0.12,p0=pos.clone(),sp=(Math.random()-0.5)*8;
 m.material.opacity=0;setTimeout(()=>tween(d,k=>{m.position.set(p0.x+Math.cos(a)*r*k,p0.y+vy*k-0.02*k*k,p0.z+Math.sin(a)*r*k);m.material.rotation=sp*k;const f=k<0.2?k/0.2:1-(k-0.2)/0.8;m.material.opacity=f;m.scale.set(s0*(0.6+f*0.6),s0*(0.6+f*0.6),1)},()=>par.remove(m)),dl*1000)}}
/* ince parlama halkası */
function ringPulse(pos,r,col){const par=(K&&K.work&&G.phase==='craft')?K.work:S;const m=new THREE.Mesh(new THREE.RingGeometry(r*0.8,r,28),new THREE.MeshBasicMaterial({color:col||'#fff3c4',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.copy(pos);par.add(m);tween(0.5,k=>{m.scale.setScalar(1+k*1.6);m.material.opacity=0.9*(1-k)},()=>par.remove(m))}
/* ---- KAKMA: sedef parçalarını aynı şekilli yuvalara yerleştir ---- */
function inlayShape(k,s){s=s||1;const sh=new THREE.Shape();if(k==='c'){sh.absarc(0,0,0.03*s,0,Math.PI*2,false)}else if(k==='r'){const a=0.032*s,b=0.022*s;sh.moveTo(0,a);sh.lineTo(b,0);sh.lineTo(0,-a);sh.lineTo(-b,0);sh.lineTo(0,a)}
 else if(k==='d'){const r=0.019*s;sh.moveTo(0,0.04*s);sh.bezierCurveTo(0.008*s,0.02*s,r,0.004*s,r,-0.008*s);sh.absarc(0,-0.008*s,r,0,Math.PI,true);sh.bezierCurveTo(-r,0.004*s,-0.008*s,0.02*s,0,0.04*s)}
 else{const R=0.034*s,r=0.015*s;for(let i=0;i<10;i++){const t=Math.PI/2+i*Math.PI/5,q=i%2?r:R;i?sh.lineTo(Math.cos(t)*q,Math.sin(t)*q):sh.moveTo(Math.cos(t)*q,Math.sin(t)*q)}sh.closePath()}return sh}
function bInlay(){const S0=K.st.slots||[{p:[0,0],k:'c',s:1.4},{p:[-0.1,-0.05],k:'d',r:-2.2},{p:[0.1,-0.05],k:'d',r:2.2},{p:[-0.1,0.05],k:'d',r:-0.9},{p:[0.1,0.05],k:'d',r:0.9},{p:[-0.18,0],k:'r'},{p:[0.18,0],k:'r'}];
 const y0=K.top,pearl=i=>new THREE.MeshStandardMaterial({color:'#f3f8f9',roughness:0.18,metalness:0.15,emissive:'#223344',emissiveIntensity:0.6,flatShading:true});
 const surf=p=>{const rc=new THREE.Raycaster(V(p.x,Y+1,p.z),V(0,-1,0));rc.camera=cam;const h=rc.intersectObjects(K.work.children.filter(o=>o.visible),true)[0];return h?h.point.y:y0};const sl=S0.map((d,i)=>{const p=LP(d.p),sy=surf(p),g=flat(inlayShape(d.k,(d.s||1)*1.12),0.0015,M('#24140a',0.9),0);g.position.set(p.x,sy+0.0006,p.z);g.rotation.z=d.r||0;K.work.add(g);
  const rim=flat(inlayShape(d.k,(d.s||1)*1.3),0.0008,new THREE.MeshBasicMaterial({color:'#ffd77a',transparent:true,opacity:0,depthWrite:false}),0);rim.position.set(p.x,sy+0.0003,p.z);rim.rotation.z=d.r||0;K.work.add(rim);p.y=sy;return {d,p,g,rim,done:false}});
 const TOPY=Math.max(y0,...sl.map(q=>q.p.y));/* boş yuvalar altın çerçeveyle yanıp söner, nereye kakılacağı belli olsun */
 const pulse=()=>{const k=0.3+0.25*Math.sin(tt*5);sl.forEach(q=>{if(q.done)q.rim.material.opacity=0;else if(q!==near)q.rim.material.opacity=k})};
 const ord=S0.map((d,i)=>i).sort(()=>Math.random()-0.5),tx=BC.x-0.47,tz=BC.z-0.15;
 const tray=put(K.work,B(0.2,0.012,0.4),M('#4a1f3a',0.95),tx+0.04,y0+0.003,tz+0.15);const rail=put(K.work,B(0.21,0.02,0.01),M('#c9a23a',0.4),tx+0.04,y0+0.006,tz-0.05);const trayOff=()=>{[tray,rail].forEach(o=>{const s0=o.scale.x;tween(0.35,k=>o.scale.setScalar(Math.max(0.01,s0*(1-k))),()=>K&&K.work.remove(o))})};
 const pc=ord.map((si,j)=>{const d=S0[si],m=flat(inlayShape(d.k,d.s||1),0.005,pearl(j),0.0012);const h=V(tx+(j%2)*0.085,y0+0.011,tz+Math.floor(j/2)*0.1);m.position.copy(h);m.rotation.z=d.r||0;K.work.add(m);return {m,d,home:h,done:false,ph:Math.random()*6}});
 K.inl={pc,sl};let drag=null,off=V(0,0,0),miss=0,errs=[],placed=0,near=null;
 const tip=()=>tipStep(`Sedefi aynı şekilli yuvaya sürükle · ${placed}/${pc.length}`);tip();
 const back=q=>{const a=q.m.position.clone();tween(0.25,k=>{q.m.position.lerpVectors(a,q.home,k);q.m.position.y+=Math.sin(k*Math.PI)*0.03},()=>q.m.scale.setScalar(1))};
 const findSlot=(x,z,r)=>{let b=null,bd=r;sl.forEach(s=>{if(s.done)return;const d=Math.hypot(s.p.x-x,s.p.z-z);if(d<bd){bd=d;b=s}});return b};
 K.pd=p=>{let b=null,bd=0.05;pc.forEach(q=>{if(q.done)return;const d=Math.hypot(q.m.position.x-p.x,q.m.position.z-p.z);if(d<bd){bd=d;b=q}});if(!b)return;drag=b;off.set(b.m.position.x-p.x,0,b.m.position.z-p.z);b.m.position.y=TOPY+0.03;b.m.scale.setScalar(1.18);sfx.pick&&sfx.pick();tone(1500,0.04,'triangle',0.05)};
 K.pm=p=>{if(!drag)return;drag.m.position.x=p.x+off.x;drag.m.position.z=p.z+off.z;const s=findSlot(drag.m.position.x,drag.m.position.z,0.06);if(near&&near!==s)near.rim.material.opacity=0;near=s;if(s)s.rim.material.opacity=s.d.k===drag.d.k?0.85:0.25};
 K.pu=()=>{if(!drag)return;const q=drag;drag=null;if(near)near.rim.material.opacity=0;const s=findSlot(q.m.position.x,q.m.position.z,0.055);near=null;
  if(s&&s.d.k===q.d.k&&(s.d.s||1)===(q.d.s||1)){const e=Math.hypot(s.p.x-q.m.position.x,s.p.z-q.m.position.z);errs.push(e);s.done=q.done=true;placed++;const a=q.m.position.clone(),b=V(s.p.x,y0-0.0015,s.p.z);q.m.rotation.z=s.d.r||0;
   tween(0.18,k=>{q.m.position.lerpVectors(a,b,k);q.m.scale.setScalar(1.18-0.18*k)},()=>{tone(2100,0.05,'triangle',0.08);tone(3150,0.25,'sine',0.05,null,0.03);impactFx(0.2,K.piece);sparkle(V(b.x,b.y+0.01,b.z),9);ringPulse(V(b.x,b.y+0.003,b.z),0.05);s.g.visible=false;
    if(placed>=pc.length){K.tick=null;const L=pc.slice();L.forEach((z,i)=>setTimeout(()=>{sparkle(V(z.m.position.x,y0+0.012,z.m.position.z),6,['#ffffff','#c9f2ff','#ffe9b0'],0.045,0.09);tone(1400+i*180,0.3,'sine',0.04)},120*i));
     setTimeout(()=>{trayOff();fin(clamp(1-miss*0.12-avg(errs.length?errs:[0])*3,0.3,1),'Kakma tamam!')},120*L.length+450)}else tip()})}
  else{if(s){miss++;sfx.bad();toast('Bu yuvaya uymuyor',700);jolt(q.m,0.004)}back(q)}};
 K.tick=dt=>{pulse();pc.forEach(q=>{if(q===drag)return;q.m.material.emissive.setHSL((tt*0.08+q.ph*0.1)%1,0.55,q.done?0.06:0.1)});if(drag)drag.m.material.emissive.setHSL((tt*0.3)%1,0.7,0.16)};
 K.skipFn=()=>{trayOff();pc.forEach(q=>{if(q.done)return;const s=sl.find(z=>!z.done&&z.d.k===q.d.k&&(z.d.s||1)===(q.d.s||1));if(s){s.done=q.done=true;q.m.position.set(s.p.x,y0-0.0015,s.p.z);s.g.visible=false}})}}
/* ---- AKORT: burguyu çevirip teli doğru notaya getir ---- */
let KSB=null;
function pluck(f,vol){const a=AC;if(!a||!G.snd)return;try{const sr=a.sampleRate,P=100,f0=sr/P;if(!KSB){const N=Math.floor(sr*1.4),buf=a.createBuffer(1,N,sr),d=buf.getChannelData(0),r=new Float32Array(P);for(let i=0;i<P;i++)r[i]=Math.random()*2-1;let ix=0;for(let i=0;i<N;i++){const nx=(ix+1)%P;d[i]=r[ix];r[ix]=(r[ix]+r[nx])*0.5*0.9975;ix=nx}KSB=buf}
 const s=a.createBufferSource(),g=a.createGain(),lp=a.createBiquadFilter();s.buffer=KSB;s.playbackRate.value=f/f0;lp.type='lowpass';lp.frequency.value=Math.min(9000,f*7);g.gain.value=vol||0.35;s.connect(lp);lp.connect(g);g.connect(BUS('e'));s.start();s.stop(a.currentTime+1.4)}catch(e){}}
function bTune(){const NT=K.st.notes||[['La',220],['Re',293.66],['Sol',392]],x0=K.st.x||[-0.012,0,0.012],za=K.st.z||[0.15,-0.56],pg=K.st.pegs||[[-0.035,-0.575],[0.035,-0.575],[-0.035,-0.62]];
 const yb=surfY(BC.x,BC.z+za[0],K.top,[])+0.014,yn=surfY(BC.x,BC.z+za[1],K.top,[])+0.014,sm=M('#e6e0cf',0.3),gm=new THREE.MeshStandardMaterial({color:'#ffd77a',emissive:'#a06a10',emissiveIntensity:0.8,roughness:0.3});
 const str=x0.map((x,i)=>{const a=V(BC.x+x,yb,BC.z+za[0]),b=V(BC.x+x+(pg[i][0]-x)*0.15,yn,BC.z+za[1]);const g=lineSeg(K.work,a,b,'#e6e0cf',0.0038);g.material=sm.clone();return {g,a,b,amp:0,x0:g.position.x}});
 const pegs=pg.map(q=>{const p=LP(q),y=surfY(p.x,p.z,K.top,[])+0.012,o=new THREE.Group();o.position.set(p.x,y,p.z);put(o,Cy(0.012,0.012,0.03,8),M('#3a2213',0.6),0,0.015,0);const w=put(o,B(0.055,0.016,0.012),M('#5c3520',0.6),0,0.036,0);put(o,new THREE.SphereGeometry(0.007,8,6),M('#e9eef0',0.2),0,0.045,0);K.work.add(o);return o});
 const halo=new THREE.Mesh(new THREE.RingGeometry(0.03,0.04,28),new THREE.MeshBasicMaterial({color:'#ffd77a',transparent:true,opacity:0.6,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));halo.rotation.x=-Math.PI/2;K.work.add(halo);
 let busy=false,i=0,c=0,on=false,lastX=null,lastPl=0,lastC=0,good=0,idle=0,sc=[],hold=0,t0=0;
 ui.act.innerHTML=`<div class="tune"><div class="tnL"><b id="tnN"></b><small id="tnS"></small></div><div class="tg"><div class="tz"></div><div class="tnc"></div><div class="tnd" id="tnd"></div></div></div>`;
 const bL=btn('◀','l'),bR=btn('▶','l');[bL,bR].forEach((b,k)=>{b.style.minWidth='22%';b.style.touchAction='none';b.oncontextmenu=e=>e.preventDefault();b.onpointerdown=e=>{e.preventDefault();hold=k?1:-1;on=true};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{hold=0;on=false};ui.act.appendChild(b)});
 const start=()=>{busy=false;c=(Math.random()<0.5?-1:1)*(120+Math.random()*180);lastC=c;t0=tt;good=0;idle=0;$('tnN').textContent=NT[i][0];$('tnS').textContent=`Tel ${i+1}/${NT.length}`;tipStep(`${NT[i][0]} teli · sürükle ya da ◀ ▶ ile burguyu çevir, ibreyi ortaya getir`);pegs.forEach((p,k)=>p.scale.setScalar(k===i?1.25:1));halo.position.copy(pegs[i].position).add(V(0,0.002,0));str.forEach((s,k)=>{s.g.material.emissive&&s.g.material.emissive.set(k===i?'#6a5a2a':'#000000')});pl()};
 const fr=()=>NT[i][1]*Math.pow(2,c/1200);const pl=()=>{pluck(fr(),0.32);str[i].amp=0.004;lastPl=tt;lastC=c};
 const lock=()=>{busy=true;const e=Math.abs(c),s=clamp(1-e/30-Math.max(0,tt-t0-12)*0.01,0.35,1);sc.push(s);const fT=NT[i][1];pluck(fT,0.4);setTimeout(()=>tone(fT*2,0.6,'sine',0.05),60);const S1=str[i];S1.g.material=gm;sparkle(pegs[i].position.clone().add(V(0,0.04,0)),10);ringPulse(V(S1.a.x,yb,S1.a.z),0.04,'#ffe9b0');
  for(let k=0;k<6;k++){const p=S1.a.clone().lerp(S1.b,k/5);setTimeout(()=>sparkle(p,2,['#ffe9b0','#ffffff'],0.025,0.03),k*50)}pegs[i].scale.setScalar(1);toast(e<4?'Tam akort!':'Akort oldu',700);i++;if(i>=NT.length){K.tick=null;K.work.remove(halo);setTimeout(()=>{NT.forEach((n,k)=>setTimeout(()=>{pluck(n[1],0.35);str[k].amp=0.004},k*220));setTimeout(()=>{K.qc=avg(sc);fin(K.qc,'Saz akortlu!')},NT.length*220+700)},400)}else setTimeout(start,550)};
 K.pd=p=>{on=true;lastX=p.x};K.pm=p=>{if(lastX==null)return;c+=(p.x-lastX)*900;lastX=p.x};K.pu=()=>{on=false;lastX=null};
 K.tick=dt=>{if(i>=NT.length||busy){str.forEach(s=>{s.amp*=Math.pow(0.04,dt);s.g.position.x=s.x0+Math.sin(tt*90)*s.amp});return}halo.material.opacity=0.35+0.3*Math.sin(tt*6);halo.scale.setScalar(1+0.12*Math.sin(tt*6));if(hold)c+=hold*70*dt;c=clamp(c,-400,400);pegs[i].rotation.y=c/90;
  if(on&&(Math.abs(c-lastC)>22||tt-lastPl>0.5))pl();if(!on&&tt-lastPl>1.6)pl();
  str.forEach(s=>{s.amp*=Math.pow(0.04,dt);s.g.position.x=s.x0+Math.sin(tt*90)*s.amp});
  const nd=$('tnd');if(nd){nd.style.left=(50+clamp(c,-100,100)/2)+'%';nd.classList.toggle('ok',Math.abs(c)<6)}
  if(Math.abs(c)<6){good+=dt;if(!on)idle+=dt;if(idle>0.35||good>0.9){lock();return}}else{good=0;idle=0}};
 K.skipFn=()=>{str.forEach(s=>s.g.material=gm)};K.tun={get c(){return c},set c(v){c=v}};start()}

/* ---------- Kalite kontrol oyunları ---------- */
function qcUI(lbl,btnTxt){ui.act.innerHTML=`<div class="qcm"><div class="qcl"><b id="qcN">${lbl}</b><small id="qcS"></small></div><div class="qcb"><i class="qcz" id="qcZ"></i><i class="qcf" id="qcF"></i><i class="qcn" id="qcP"></i></div></div>`;
 const b=btn(btnTxt,'g qch');b.style.touchAction='none';b.oncontextmenu=e=>e.preventDefault();ui.act.appendChild(b);return b}
function qcSkip(){K.qc=0.55}
/* Nargile çekiş kontrolü: basılı tutup çek; kaçak varsa duman çıkar ve çekiş tıkanır, duman çıkan contaya dokunup sık */
function bDraw(){const D3=!!K.is3d,J=[{n:'Lüle',q:[0,0],h:HKY(3.3)},{n:'Tabla contası',q:[0.8*HKS,0],h:HKY(2.55)},{n:'Hortum ağzı',q:[-1.08*HKS,1.08*HKS],h:HKY(-0.1)}].map(j=>{const p=LP(j.q);p.y=D3?Y+j.h:K.top+0.02;const r=put(K.work,new THREE.RingGeometry(0.026,0.036,24),new THREE.MeshBasicMaterial({color:'#ffd77a',transparent:true,opacity:0.0,depthWrite:false,side:THREE.DoubleSide}),p.x,p.y+0.004,p.z);r.rotation.x=-Math.PI/2;r.renderOrder=5;const hs=put(K.work,new THREE.SphereGeometry(0.06,10,8),new THREE.MeshBasicMaterial({visible:false}),p.x,p.y,p.z);return Object.assign(j,{p,r,hs,leak:false})});
 const lk=J.map((_,i)=>i).sort(()=>Math.random()-0.5).slice(0,2);lk.forEach(i=>J[i].leak=true);
 let hold=false,flow=0,t0=tt,wrong=0,seen=false,lastP=0,lastB=0,lastG=0,done=false;const bub=[];
 const b=qcUI('Çekiş','Çek · basılı tut');b.onpointerdown=e=>{e.preventDefault();hold=true};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{hold=false};
 const z=$('qcZ');if(z){z.style.left='88%';z.style.width='12%'}
 const fix=j=>{j.leak=false;sfx.drop&&sfx.drop();tone(520,0.05,'square',0.03);setTimeout(()=>tone(700,0.05,'square',0.03),70);ringPulse(j.p.clone(),0.05,'#bff3ff');sparkle(j.p.clone().add(V(0,0.02,0)),6);j.r.material.color.set('#7fe0b0');j.r.material.opacity=0.8;
  const left=J.filter(x=>x.leak).length;toast(left?`${j.n} sıkıldı · bir kaçak daha var`:`${j.n} sıkıldı · tekrar çek`,1100)};
 K.pd=p=>{if(done)return;let best=null;const hit=ray.intersectObjects(J.map(j=>j.hs),false)[0];if(hit)best=J.find(j=>j.hs===hit.object);
  if(!best){/* ekran üzerinde en yakın conta (yükseklik farkı yüzünden masa düzlemindeki nokta kayabiliyor) */let bd=9;const c=ray.ray.origin,dv=ray.ray.direction;J.forEach(j=>{const d=ray.ray.distanceToPoint(j.p);if(d<bd){bd=d;best=j}});if(bd>0.08)best=null}
  if(!best)return;if(best.leak)fix(best);else{wrong++;sfx.tap();toast(`${best.n} sağlam`,800)}};
 const lbl=()=>{const s=$('qcS');if(!s)return;const L=J.filter(x=>x.leak).length;s.textContent=!seen?'Basılı tutup çek':L?'Kaçak var · duman çıkan yere dokun':'Çekiş açık · dolana kadar tut'};lbl();
 tipStep('Basılı tutup çek · duman çıkarsa o contaya dokunup sık');
 K.tick=dt=>{if(done)return;const L=J.filter(x=>x.leak);
  if(hold){const cap=L.length?0.42+Math.sin(tt*11)*0.06:1;flow=Math.min(cap,flow+dt*(L.length?0.9:0.42));
   if(tt-lastB>(L.length?0.22:0.07)){lastB=tt;const a=Math.random()*6.28,r=Math.random()*0.11,m=put(K.work,new THREE.SphereGeometry(0.006+Math.random()*0.006,6,5),new THREE.MeshBasicMaterial({color:'#eaf7ff',transparent:true,opacity:0.9}),BC.x+Math.cos(a)*r*(D3?0.8:1),D3?Y+HKY(-1.3)+Math.random()*HKY(-0.6):K.top+0.005,BC.z+Math.sin(a)*r*(D3?0.8:1));bub.push({m,v:0.06+Math.random()*0.05,t:0})}
   if(tt-lastG>(L.length?0.3:0.13)){lastG=tt;noise(0.09,L.length?0.025:0.05,260+Math.random()*120,1.6)}
   if(L.length&&tt-lastP>0.25){lastP=tt;L.forEach(j=>puff(j.p.clone().add(V(0,0.01,0)),1,'#d6d6d6'));noise(0.12,0.015,5200,1.2);if(!seen){seen=true;lbl();toast('Kaçak var! Duman çıkan yeri bul',1300)}}}
  else flow=Math.max(0,flow-dt*0.6);
  J.forEach(j=>{if(j.leak&&seen){j.r.material.opacity=0.55+0.35*Math.sin(tt*8);j.r.scale.setScalar(1+0.15*Math.sin(tt*8))}else if(!j.leak&&j.r.material.color.getHex()!==0x7fe0b0&&seen){j.r.material.opacity=0.18}});
  for(let i=bub.length-1;i>=0;i--){const q=bub[i];q.t+=dt;q.m.position.y+=q.v*dt;q.m.material.opacity=Math.max(0,0.9-q.t*1.4);if(q.t>0.65){K.work.remove(q.m);bub.splice(i,1)}}
  const f=$('qcF'),pp=$('qcP');if(f)f.style.width=Math.round(flow*100)+'%';if(pp)pp.style.left=Math.round(flow*100)+'%';lbl();
  if(!L.length&&flow>=0.999){done=true;hold=false;const sc=clamp(1-wrong*0.12-Math.max(0,tt-t0-15)*0.015,0.35,1);K.qc=sc;J.forEach(j=>{K.work.remove(j.r);K.work.remove(j.hs)});bub.forEach(q=>K.work.remove(q.m));for(let k=0;k<5;k++)setTimeout(()=>noise(0.1,0.05,300,1.4),k*110);sparkle(V(BC.x,K.top+0.05,BC.z),14);setTimeout(()=>fin(sc,'Çekiş tertemiz!'),700)}};
 K.skipFn=()=>{qcSkip();J.forEach(j=>{K.work.remove(j.r);K.work.remove(j.hs)});bub.forEach(q=>K.work.remove(q.m))};
 K.drw={fixAll(){J.filter(x=>x.leak).forEach(fix)},get flow(){return flow},set hold(v){hold=v},get leaks(){return J.filter(x=>x.leak).length}}}
/* Tabanca tetik kontrolü: basılı tutunca tetik direnci artar; yeşil bölgede bırak (klik, top döner). Kaçırırsan ayar vidasını sık. 3 temiz tetik gerekir */
/* tabanca ayrıntıları: horoz ve tetik korkuluğu + tetik (gövde 3B olunca eklenir, tetik testinde kullanılır) */
function revDetails(){if(K.revD)return K.revD;const top=Y+0.03,hm=new THREE.Group(),hp=LP([RV.cyl[0]-RV.cylL*0.62,RV.cyl[1]-RV.cylR*0.55]);hm.position.set(hp.x,top,hp.z);K.work.add(hm);
 {const sm=M('#2b2e33',0.35);sm.metalness=0.5;const a=put(hm,B(0.012,0.014,0.05),sm,-0.004,0,0.0);a.rotation.y=0.25;put(hm,B(0.02,0.012,0.012),sm,-0.014,0.002,-0.026)}
 const tg=new THREE.Group(),tq=LP([RV.cyl[0]-0.008,RV.cyl[1]+RV.cylR*1.75]);tg.position.set(tq.x,Y+0.022,tq.z);K.work.add(tg);{const gm=M('#3a3f46',0.35);gm.metalness=0.5;const r=put(tg,new THREE.TorusGeometry(0.03,0.005,6,18,Math.PI*1.2),gm,0,0,0.012);r.rotation.x=Math.PI/2;r.rotation.z=Math.PI*0.9;const tr=put(tg,B(0.008,0.006,0.032),M('#2b2e33',0.35),0.004,0.004,0.004);tr.rotation.y=-0.35;tg.userData.tr=tr}
 [hm,tg].forEach(o=>{o.scale.setScalar(0.01);tween(0.35,k=>o.scale.setScalar(Math.max(0.01,k)))});K.revD={hm,hp,tg};return K.revD}
function bTrigger(){const tp=(K.parts.top||[])[0],ro=tp&&tp.userData.rotor,RD=revDetails(),hm=RD.hm,hp=RD.hp,tg=RD.tg;hm.position.y=K.top+0.03;
 const sp=LP([RV.grip[0]+0.04,RV.grip[1]-0.115]);sp.y=K.top+0.015;const scr=put(K.work,Cy(0.009,0.009,0.006,10),M('#c9a23a',0.3),sp.x,sp.y,sp.z),sr=put(K.work,new THREE.RingGeometry(0.018,0.025,22),new THREE.MeshBasicMaterial({color:'#ffd77a',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}),sp.x,sp.y+0.003,sp.z);sr.rotation.x=-Math.PI/2;
 let hold=false,pr=0,zc=0.66,zw=0.12,ok=0,att=0,miss=0,need=false,busy=false,cocked=false,turn=0;const sc=[];
 const b=qcUI('Tetik','Tetiği çek · basılı tut');b.onpointerdown=e=>{e.preventDefault();if(need||busy){if(need)toast('Önce ayar vidasını sık',900);return}hold=true;cocked=false};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{if(hold)rel();hold=false};
 const zone=()=>{zc=0.55+Math.random()*0.25;zw=Math.max(0.08,0.12-ok*0.015);const z=$('qcZ');if(z){z.style.left=((zc-zw/2)*100)+'%';z.style.width=(zw*100)+'%'}};
 const lbl=t=>{const s=$('qcS');if(s)s.textContent=t||`Temiz tetik ${ok}/3 · mermisiz deneme`};
 const click=()=>{noise(0.025,0.16,3200,2);tone(1500,0.03,'square',0.06);setTimeout(()=>tone(2400,0.02,'square',0.03),25);setTimeout(()=>{noise(0.04,0.05,1800,3);tone(900,0.02,'square',0.02)},140)};
 const setP=v=>{hm.rotation.y=0.9*Math.min(1,v);hm.position.y=K.top+0.03+0.012*Math.min(1,v);if(tg.userData.tr)tg.userData.tr.position.x=0.004-0.014*Math.min(1,v);if(ro)ro.rotation.x=turn+Math.min(1,v)*0.12};
 const rel=()=>{if(busy)return;att++;const e=Math.abs(pr-zc);if(e<=zw/2){busy=true;ok++;sc.push(1-e/(zw/2)*0.35);click();const p0=pr;tween(0.07,k=>setP(p0*(1-k)));if(ro){const t0=turn,t1=turn+Math.PI/3;turn=t1;tween(0.3,k=>ro.rotation.x=t0+(t1-t0)*k)}ringPulse(V(hp.x,K.top+0.04,hp.z),0.05,'#fff1c0');sparkle(V(hp.x,K.top+0.05,hp.z),5);toast(ok>=3?'Tetik pürüzsüz!':'Klik! Horoz düştü, top bir yuva döndü',900);lbl();
   if(ok>=3){K.tick=null;const s0=clamp(avg(sc)-miss*0.1,0.35,1);K.qc=s0;setTimeout(()=>fin(s0,'Tetik ayarı kusursuz!'),900);return}setTimeout(()=>{busy=false;pr=0;zone()},700)}
  else{miss++;need=true;const p0=pr;tween(0.25,k=>setP(p0*(1-k)));sfx.tap();toast(pr<zc?'Erken bıraktın: tetik ağır kaldı':'Geç bıraktın: tetik boşa düştü',1300);lbl('Ayar vidasını sık (parlayan vida)');sr.material.opacity=0.8;pr=0}};
 K.pd=p=>{if(!need)return;if(Math.hypot(p.x-sp.x,p.z-sp.z)<0.06){need=false;sr.material.opacity=0;const r0=scr.rotation.y;tween(0.35,k=>scr.rotation.y=r0+Math.PI*k);tone(620,0.05,'square',0.03);setTimeout(()=>tone(820,0.05,'square',0.03),90);zone();lbl();toast('Ayarlandı · tekrar dene',800)}};
 K.tick=dt=>{if(need){sr.material.opacity=0.45+0.35*Math.sin(tt*8)}if(hold&&!busy){pr=Math.min(1.02,pr+dt*(0.32+pr*0.35));setP(pr);if(!cocked&&pr>0.3){cocked=true;tone(900,0.02,'square',0.03)}if(pr>=1.02){hold=false;rel()}}
  const p2=$('qcP'),f=$('qcF');if(p2)p2.style.left=Math.round(Math.min(1,pr)*100)+'%';if(f)f.style.width=Math.round(Math.min(1,pr)*100)+'%'};
 zone();lbl();tipStep('Mermisiz deneme: basılı tut, horoz kalkar · ibre yeşildeyken bırak');setTimeout(()=>{if(G.step==='tetik'&&!att)toast('Kuru tetik testi: silah ateşlenmez, sadece mekanizma denenir',2400)},400);
 K.skipFn=()=>{qcSkip();K.work.remove(sr)};K.trg={get pr(){return pr},set pr(v){pr=v},get zc(){return zc},rel,fixScrew(){K.pd(sp)},get need(){return need},get ok(){return ok}}}
/* Kuş kafesi kalite kontrolü: kuş kafeste dolaşır, açılmış tellere yönelir; kuş varmadan açık tele dokunup düzelt */
function bCage(){const tel=(K.parts.tel||[])[0],bars=tel&&tel.userData.bars;if(!bars||!bars.length){K.qc=0.6;fin(0.6,'Kafes hazır');return}
 const kus=kfPart('kus',null,1).g,bird=kus.userData.bird;kus.position.copy(tel.position);K.work.add(kus);
 const pick=bars.map((b,i)=>i).filter(i=>{const a=bars[i].userData.a;return Math.abs(Math.sin(a)-1)>0.15}).sort(()=>Math.random()-0.5).slice(0,3);
 const bent=pick.map(i=>{const b=bars[i],a=b.userData.a,p0=b.position.clone(),r0=b.rotation.clone();const h=put(tel,Cy(0.022,0.022,KF.H,8),new THREE.MeshBasicMaterial({visible:false}),p0.x,p0.y,p0.z);
  const ax=V(-Math.sin(a),0,Math.cos(a));const q=new THREE.Quaternion().setFromAxisAngle(ax,-0.32);b.quaternion.premultiply(q);b.position.x+=Math.cos(a)*0.02;b.position.z+=Math.sin(a)*0.02;b.material=b.material.clone();b.material.emissive=new THREE.Color('#ff9a3a');b.material.emissiveIntensity=0.0;
  return {b,h,a,p0,r0,ok:false}});
 let tgt=null,tT=0,esc=0,wrong=0,done=false,t0=tt;const LIM=4.2;
 const b=qcUI('Kafes','Kuş kaçmadan açık teli düzelt');b.style.display='none';const lbl=()=>{const s=$("qcS"),f=$("qcF"),n=bent.filter(x=>x.ok).length;if(s)s.textContent=`Düzeltilen tel ${n}/${bent.length} · kaçış ${esc}`;if(f)f.style.width=Math.round(n/bent.length*100)+"%"};lbl();
 const next=()=>{const L=bent.filter(x=>!x.ok);if(!L.length)return end();tgt=L[Math.floor(Math.random()*L.length)];tT=0;const a=tgt.a,from=bird.position.clone(),to=V(Math.cos(a)*0.07,bird.position.y,Math.sin(a)*0.07);bird.rotation.y=-a;tween(0.6,k=>{bird.position.lerpVectors(from,to,k);bird.position.y=KF.H0+0.112+Math.sin(k*Math.PI)*0.03});tone(2600,0.05,'sine',0.03);setTimeout(()=>tone(3100,0.05,'sine',0.03),80)};
 const fix=x=>{x.ok=true;x.b.quaternion.setFromEuler(x.r0);const pa=x.b.position.clone();tween(0.2,k=>x.b.position.lerpVectors(pa,x.p0,k));x.b.material.emissiveIntensity=0;noise(0.04,0.08,3000,2);tone(1400,0.04,'square',0.03);sparkle(tel.position.clone().add(x.p0).add(V(0,0.05,0)),6);lbl();if(x===tgt)setTimeout(next,250)};
 const end=()=>{if(done)return;done=true;K.tick=null;const sc=clamp(1-esc*0.2-wrong*0.06-Math.max(0,tt-t0-20)*0.01,0.3,1);K.qc=sc;const fr=bird.position.clone();tween(0.5,k=>{bird.position.lerpVectors(fr,V(0,KF.H0+0.095,0),k);bird.position.y+=Math.sin(k*Math.PI)*0.03});
  for(let i=0;i<4;i++)setTimeout(()=>tone(2400+i*300+Math.random()*200,0.08,'sine',0.04),300+i*140);setTimeout(()=>fin(sc,'Kafes sağlam, kuş mutlu!'),1100)};
 K.pd=()=>{if(done)return;const hit=ray.intersectObjects(bent.filter(x=>!x.ok).map(x=>x.h),false)[0];if(hit){fix(bent.find(x=>x.h===hit.object))}else{wrong++;sfx.tap()}};
 K.tick=dt=>{if(done||!tgt)return;tT+=dt;bent.forEach(x=>{if(!x.ok)x.b.material.emissiveIntensity=0.35+0.3*Math.sin(tt*8)});
  if(tT>LIM&&!tgt.ok){esc++;lbl();toast('Kuş aralıktan kafasını uzattı!',1100);const a=tgt.a,fr=bird.position.clone();tween(0.25,k=>bird.position.lerpVectors(fr,V(Math.cos(a)*0.12,fr.y,Math.sin(a)*0.12),k),()=>{const f2=bird.position.clone();tween(0.35,k=>bird.position.lerpVectors(f2,V(0,KF.H0+0.112,0),k))});tone(3600,0.06,'sine',0.05);setTimeout(()=>tone(3200,0.06,'sine',0.05),90);tT=-0.4;setTimeout(()=>{if(!done)next()},700)}};
 tipStep('Kuş açık tele yöneliyor · parlayan teli dokunarak düzelt');setTimeout(next,700);
 K.skipFn=()=>{qcSkip();bent.forEach(x=>{if(!x.ok){x.ok=true;x.b.quaternion.setFromEuler(x.r0);x.b.position.copy(x.p0);x.b.material.emissiveIntensity=0}})};K.cg={fixAll(){bent.filter(x=>!x.ok).forEach(fix)},get esc(){return esc}}}
/* Usturlap kalibrasyonu: ağı merkez çevresinde döndürüp kırmızı yıldız işaretçisini altın nişana hizala; üç yıldız */
function bAlign(){const rt=(K.parts.rete||[])[0];if(!rt){K.qc=0.6;fin(0.6,'Usturlap hazır');return}const c=rt.position.clone(),STARS=['Vega','Sirius','Altair'],ang=a=>{a=(a+Math.PI)%(Math.PI*2);if(a<0)a+=Math.PI*2;return a-Math.PI};
 const mk=new THREE.Group();put(mk,new THREE.ConeGeometry(0.009,0.022,4),M('#ffd24a',0.3),0,0,0).rotation.z=Math.PI/2;mk.position.y=c.y+0.02;K.work.add(mk);const halo=put(K.work,new THREE.RingGeometry(0.012,0.017,20),new THREE.MeshBasicMaterial({color:'#ffe08a',transparent:true,opacity:0.8,depthWrite:false,side:THREE.DoubleSide}),0,c.y+0.021,0);halo.rotation.x=-Math.PI/2;
 let round=0,th=0,drag=null,sc=[],t1=tt,done=false;
 const b=qcUI('Nişan','Ağı çevir · yıldızı nişana getir');b.style.display='none';
 const setT=()=>{th=(Math.random()*2-1)*Math.PI;const r=0.152;mk.position.x=c.x+Math.cos(th)*r;mk.position.z=c.z+Math.sin(th)*r;mk.rotation.y=-th+Math.PI;halo.position.x=c.x+Math.cos(th)*0.132;halo.position.z=c.z+Math.sin(th)*0.132;
  rt.rotation.y=-(th+(Math.random()<0.5?1:-1)*(1+Math.random()*1.6));t1=tt;const s=$('qcN');if(s)s.textContent=STARS[round];toast(`${STARS[round]} yıldızını nişana hizala`,1200)};
 const err=()=>Math.abs(ang(-rt.rotation.y-th));
 const ui2=()=>{const e=err(),f=$('qcF'),p=$('qcP'),s=$('qcS');const k=Math.max(0,1-e/(Math.PI/2));if(f)f.style.width=Math.round(k*100)+'%';if(p)p.style.left=Math.round(k*100)+'%';if(s)s.textContent=`Yıldız ${round+1}/3 · sapma ${Math.round(e*180/Math.PI)}°`};
 {const z=$('qcZ');if(z){z.style.left='94%';z.style.width='6%'}}
 K.pd=p=>{if(done)return;drag={a0:Math.atan2(p.z-c.z,p.x-c.x),r0:rt.rotation.y}};
 K.pm=p=>{if(!drag||done)return;const a=Math.atan2(p.z-c.z,p.x-c.x);rt.rotation.y=drag.r0-(ang(a-drag.a0));ui2();if(err()<0.05&&!drag.tk){drag.tk=1;tone(1800,0.03,'square',0.03)}else if(err()>=0.05)drag.tk=0};
 K.pu=()=>{if(!drag||done)return;drag=null;const e=err();if(e<0.07){const s0=clamp(1-e/0.07*0.25-Math.max(0,tt-t1-6)*0.03,0.4,1);sc.push(s0);rt.rotation.y=-th;tone(1320,0.08,'triangle',0.06);setTimeout(()=>tone(1980,0.18,'sine',0.05),70);ringPulse(mk.position.clone(),0.05,'#fff1c0');sparkle(mk.position.clone().add(V(0,0.02,0)),8,['#ffffff','#fff3c4','#cfe8ff']);
   round++;if(round>=3){done=true;K.tick=null;K.work.remove(mk);K.work.remove(halo);const q=avg(sc);K.qc=q;setTimeout(()=>fin(q,'Usturlap ayarlandı!'),700)}else setTimeout(setT,700)}else{sfx.tap();toast('Biraz daha · işaretçi altın nişanın tam üstüne gelmeli',1100)}};
 K.tick=()=>{halo.material.opacity=0.5+0.35*Math.sin(tt*6);ui2()};
 tipStep('Ağı merkez çevresinde sürükleyerek çevir · kırmızı işaretçiyi altın nişana getir');setT();ui2();
 K.skipFn=()=>{qcSkip();K.work.remove(mk);K.work.remove(halo)};K.aln={solve(){rt.rotation.y=-th;drag={};K.pu()}}}

let hzN=0;
/* ---------- dokunma ---------- */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),hv=V(0,0,0);
function setRay(e){const r=canvas.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,cam)}
function hit(e,h){setRay(e);return ray.ray.intersectPlane(new THREE.Plane(V(0,1,0),-h),hv)?hv.clone():null}
function hitW(e){if(K&&K.is3d&&K.m3){setRay(e);const h=ray.intersectObject(K.m3.g,true)[0];if(h)return h.point.clone()}return hit(e,K.top)}
let dragging=null,drawing=false,tap=null,pinch=null;const RZ={z:1,t:1},V2T=new THREE.Vector2(),DP=new Map();
const PT=new Map(),ZM={z:1,t:1,px:0,pz:0};
const zoomable=()=>view==='bahce'||view==='islik'||view==='pazar'||view==='depo'||(view==='home'&&G.phase!=='craft'&&G.phase!=='result');
function clampPan(){const r=view==='home'?0.4:Math.max(0.3,0.3+(ZM.t-1)*2.4);ZM.px=clamp(ZM.px,-r,r);ZM.pz=clamp(ZM.pz,-r*1.3,r*1.3)}
function setZoom(t){ZM.t=view==='home'?clamp(t,cam.aspect<1?0.55:0.75,1.35):clamp(t,0.72,2.5);clampPan()}
$('zi').onclick=()=>setZoom(ZM.t*1.35);$('zo').onclick=()=>setZoom(ZM.t/1.35);
canvas.addEventListener('wheel',e=>{if(G.phase==='result'||(G.phase==='craft'&&G.step==='design')){RZ.t=clamp(RZ.t*(e.deltaY<0?1.12:0.89),1,3.2);return}if(zoomable()){e.preventDefault();setZoom(ZM.t*(e.deltaY<0?1.12:0.89))}},{passive:false});
function floatTxt(cx,cy,html){const r=frame.getBoundingClientRect(),d=document.createElement('div');d.className='flt';d.innerHTML=html;d.style.left=(cx-r.left)+'px';d.style.top=(cy-r.top)+'px';$('ui').appendChild(d);setTimeout(()=>d.remove(),900)}
function stationTap(s){if(G.phase==='craft'||G.phase==='result'||switching)return;if(!stOwned(s)){buyStation(s);return}
if(s.ready&&G.tier>=s.tier){if(depoFull(Object.values(s.ready).reduce((a,b)=>a+b,0)))return;giveAll(s.ready);G.st.proc++;sfx.pick();toast('+ '+Object.entries(s.ready).map(([k,n])=>n+' '+MATS[k].ad).join(', '),1400);s.ready=null;refresh()}else openStation(s)}
function worldTap(e){if(SPL)return;setRay(e);if(view==='home'&&ustTap())return;
if(view==='islik'){if(CIR&&G.cirak&&ray.intersectObject(CIR.g,true)[0]){otoNow('cirak');return}const h=ray.intersectObjects(ST.map(s=>s.g),true)[0];if(h){let o=h.object;while(o&&!o.userData.st)o=o.parent;if(o)stationTap(o.userData.st)}}
else if(view==='pazar'){const h=ray.intersectObjects(STALLS,true)[0];if(h){let o=h.object;while(o&&!o.userData.tab)o=o.parent;if(o)marketTab(o.userData.tab)}}
else if(view==='depo'){depoTap()}
else if(view==='vitrin'){const h=ray.intersectObjects(VIT.children,true)[0];if(h){let o=h.object;while(o&&o.userData.sid==null)o=o.parent;if(o){const it=G.stock.find(x=>x.id===o.userData.sid);if(it)openItem(it)}}}
else if(view==='bahce'){if(G.trak&&TRACT&&TRACT.tg&&ray.intersectObject(TRACT.tg,true)[0]){otoNow('trak');return}if(G.coban&&COB&&COB.hit&&ray.intersectObject(COB.hit,false)[0]){cobanNow();return}const pt=PETS[0]&&PETS[0].visible&&ray.intersectObjects(PETS,true)[0];if(pt){petTap(e);return}const h=ray.intersectObjects(COLL.filter(o=>o.userData.coll.alive),true)[0];if(!h){const q=ray.intersectObjects(PL.map(o=>o.g),true)[0];if(q){let o=q.object;while(o&&!o.userData.plot)o=o.parent;if(o)plotTap(o.userData.plot)}return}let o=h.object;while(o&&!o.userData.coll)o=o.parent;
const c=o.userData.coll;if(hzSheet(c.src))return;if(depoFull(1))return;c.alive=false;c.t=NOW()+(RTM[c.mat]||c.rt||60);const yq=({yun:2,kum:3,kil:2,tas:2,sogut:2,koza:2,kutuk:2})[c.mat]||1;G.inv[c.mat]+=yq;if(c.mat==='yun')sfx.cut();G.st.coll++;sf('yaprak',0.45)||sfx.pick();gemRoll(GEM_P.topla,'Toplarken elmas buldun!');floatTxt(e.clientX,e.clientY,img(c.mat)+'+'+yq);const y0=o.position.y;
tween(0.3,k=>{o.scale.copy(c.base).multiplyScalar(Math.max(0.01,1-k));o.position.y=y0+k*0.35},()=>{o.visible=false;o.position.y=y0});refresh()}}
canvas.addEventListener('pointerdown',e=>{
if(G.phase==='craft'&&K){const st=G.step;
 if(K.pd){const p=hit(e,K.hy!=null?K.hy:K.top);K.pdn=true;if(p)K.pd(p,e);try{canvas.setPointerCapture(e.pointerId)}catch(_){}return}
 if((st==='drag'||st==='asm')&&K.drag){const p=hit(e,K.top);if(p&&Math.hypot(p.x-K.drag.obj.position.x,p.z-K.drag.obj.position.z)<0.3){dragging={dx:K.drag.obj.position.x-p.x,dz:K.drag.obj.position.z-p.z};canvas.setPointerCapture(e.pointerId)}}
 else if(st==='trace'&&K.path){const p=hit(e,K.top);if(p){drawing=true;K.strokes.push([]);K.sLp=null;K.sDir=0;K.sAcc=0;cutPoint(p);canvas.setPointerCapture(e.pointerId)}}
 else if(st==='rhythm')rhythmTap();
 else if(st==='rub'&&K.cells){const p=hitW(e);if(p){K.rubbing=true;rubAt(p);canvas.setPointerCapture(e.pointerId)}}
 else if(st==='design'&&K.pc){const p=hit(e,Y+0.12);if(p){K.rubbing=true;paintAt(p);canvas.setPointerCapture(e.pointerId)}}
 else if(st==='design'&&K.model){DP.set(e.pointerId,{x:e.clientX,y:e.clientY});if(DP.size>=2){K.spin=null;const a=[...DP.values()];pinch={d:Math.max(20,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)),z:RZ.t,dz:1}}else K.spin={x:e.clientX,y:e.clientY,ry:K.ry||0,rx:K.rx||0};canvas.setPointerCapture(e.pointerId)}
 return}
if(!(zoomable()||view==='vitrin'||G.phase==='result')||switching)return;
PT.set(e.pointerId,{x:e.clientX,y:e.clientY});try{canvas.setPointerCapture(e.pointerId)}catch(_){}
if(PT.size===1)tap={x:e.clientX,y:e.clientY,moved:false};
else if(PT.size===2){const a=[...PT.values()];pinch={d:Math.max(20,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)),z:G.phase==='result'?RZ.t:ZM.t};if(tap)tap.moved=true}});
canvas.addEventListener('pointermove',e=>{if(DP.has(e.pointerId)){DP.set(e.pointerId,{x:e.clientX,y:e.clientY});if(DP.size>=2&&pinch&&pinch.dz){const a=[...DP.values()];RZ.t=clamp(pinch.z*Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)/pinch.d,1,3);return}}
if(PT.has(e.pointerId)){const p=PT.get(e.pointerId),dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(PT.size===2&&pinch){const a=[...PT.values()],q=pinch.z*Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)/pinch.d;if(G.phase==='result')RZ.t=clamp(q,1,3.2);else setZoom(q)}
 else if(tap){if(!tap.moved&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>8)tap.moved=true;
  if(tap.moved&&G.phase==='result'&&K&&K.model){K.model.g.rotation.y+=dx*0.012}
  if(tap.moved&&zoomable()&&view!=='home'){const w=VIEWS[view].p.distanceTo(VIEWS[view].l)*1.2/H/ZM.z;ZM.px-=dx*w;ZM.pz-=dy*w*1.35;clampPan()}}
 return}
if(!K)return;
if(K.pm&&K.pdn){const p=hit(e,K.hy!=null?K.hy:K.top);if(p)K.pm(p,e);return}
if(dragging&&(G.step==='drag'||G.step==='asm')&&K.drag){const p=hit(e,K.top);if(p){K.drag.obj.position.x=clamp(p.x+dragging.dx,-0.72,0.72);K.drag.obj.position.z=clamp(p.z+dragging.dz,1.2,2.12)}}
else if(drawing&&G.step==='trace'&&K.path){const p=hit(e,K.top);if(p){const st=K.strokes[K.strokes.length-1];if(!st){drawing=false;return}const l=st[st.length-1];if(!l||Math.hypot(l.x-p.x,l.z-p.z)>0.006)cutPoint(p)}}
else if(K.rubbing&&G.step==='rub'&&K.cells){const p=hitW(e);if(p)rubAt(p)}
else if(K.rubbing&&G.step==='design'&&K.pc){const p=hit(e,Y+0.12);if(p)paintAt(p)}
else if(K.spin&&G.step==='design'){K.ry=K.spin.ry+(e.clientX-K.spin.x)*0.012;K.rx=clamp(K.spin.rx+(e.clientY-K.spin.y)*0.008,-0.9,0.7);applySpin()}});
const up=e=>{if(DP.has(e.pointerId)){DP.delete(e.pointerId);if(DP.size<2&&pinch&&pinch.dz)pinch=null}toolUp();if(K)K.spin=null;if(K&&K.pdn){K.pdn=false;if(K.pu)K.pu(e)}if(PT.has(e.pointerId)){PT.delete(e.pointerId);if(PT.size<2)pinch=null;if(PT.size===0){if(tap&&!tap.moved&&e.type==='pointerup')worldTap(e);tap=null}return}
if(dragging&&G.step==='drag'&&K&&K.drag){dragging=null;eDrag()}else if(dragging&&G.step==='asm'&&K&&K.drag){dragging=null;asmDrop()}dragging=null;drawing=false;if(K)K.rubbing=false};
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);

/* ---------- çizim katmanı ---------- */
const tmp=V(0,0,0);
function scr(v){tmp.copy(v).project(cam);return[(tmp.x+1)/2*W,(1-tmp.y)/2*H,tmp.z]}
function poly(pts,close){ctx.beginPath();pts.forEach((p,i)=>{const s=scr(p);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});if(close)ctx.closePath();ctx.stroke()}
let fxClean=false;let fxW0=0;function drawFx(){const on=G.phase==='craft'&&!!K;if(!on&&fxClean&&fx.width===fxW0)return;fxW0=fx.width;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);fxClean=!on;if(!on)return;ctx.lineCap='round';ctx.lineJoin='round';
if((G.step==='drag'||G.step==='asm')&&K.drag){ctx.setLineDash([8,7]);ctx.lineDashOffset=-tt*20;ctx.lineWidth=3;ctx.strokeStyle='#fff6d8';poly(K.drag.outline,true);ctx.setLineDash([])}
if(G.step==='trace'&&K.path){ctx.setLineDash([7,6]);ctx.lineWidth=2.5;ctx.strokeStyle='#fff6d8';poly(K.path,true);ctx.setLineDash([]);if(K.sawM){if(K.sh>1){ctx.lineWidth=3.5;ctx.strokeStyle='#5a3a1a';poly(K.path.slice(0,Math.min(K.sh,K.path.length-1)+1))}}else{ctx.lineWidth=4;ctx.strokeStyle='#ffcf3a';K.strokes.forEach(s=>{if(s.length>1)poly(s)})}}
if(G.step==='rhythm'&&K.dot&&K.dot.live){const s=scr(K.dot.m.position),sc=ringScale(K.dot.t);ctx.lineWidth=4;ctx.strokeStyle=Math.abs(sc-1)<0.3?'#9be37a':'#ffcf3a';
ctx.beginPath();ctx.arc(s[0],s[1],12*sc,0,Math.PI*2);ctx.stroke();ctx.lineWidth=1.5;ctx.strokeStyle='#fff6d8';ctx.beginPath();ctx.arc(s[0],s[1],12,0,Math.PI*2);ctx.stroke()}
if(G.step==='design'&&K.pc){ctx.fillStyle='rgba(255,250,235,.6)';K.pc.forEach(c=>{if(c.on)return;const s=scr(c.p);ctx.beginPath();ctx.arc(s[0],s[1],2.6,0,7);ctx.fill()})}
if(G.step==='rub'&&K.cells){const ci=K.st.k==='cila'||K.st.k==='parlat';ctx.fillStyle=ci?'rgba(255,250,235,.55)':'rgba(90,60,30,.55)';K.cells.forEach((c,i)=>{if(c.on)return;const s=scr(c.p);ctx.beginPath();ctx.arc(s[0]+(i%3-1)*2,s[1]+(i%2)*2,ci?3.5:2.5,0,Math.PI*2);ctx.fill()})}}
var SPL=false;let zOn=false,dOn=false,dV='';function drawLabels(){const nw=R.domElement.clientWidth<600,LS=view==='home'?1:clamp((nw?0.74:0.92)*Math.pow(zoomable()?ZM.z:1,0.6),0.6,1.08);const zv=view==='bahce'&&!switching&&G.phase!=='craft';if(zv!==zOn){zOn=zv;$('zones').classList.toggle('hide',!zv)}const dv=(view==='depo'||view==='vitrin')&&!switching&&G.phase!=='craft'&&!SPL&&ui.modal.classList.contains('hide');if(dv!==dOn||(dv&&dV!==view)){dOn=dv;dV=view;$('dtabs').classList.toggle('hide',!dv);document.body.classList.toggle('dt',dv);document.querySelectorAll('#dtabs button').forEach(b=>b.classList.toggle('on',b.dataset.v===view))}for(const o of LBL){if(o.v!==view||switching||o.off||SPL||(view==='bahce'&&(ZONE===2)!==(o.pos.z>TZ-4.5))){if(!o.hid){o.el.classList.add('hide');o.hid=true}continue}
const s=scr(o.pos);if(s[0]<-70||s[0]>R.domElement.clientWidth+70){if(!o.hid){o.el.classList.add('hide');o.hid=true}continue}if(o.hid){o.el.classList.remove('hide');o.hid=false}o.el.style.transformOrigin=o.below?'50% 0':'50% 100%';o.el.style.transform=`translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px) translate(-50%,${o.below?'0':'-100%'}) scale(${LS.toFixed(3)})`}}
function stationLabels(){ST.forEach(s=>{const own=stOwned(s);if(s.m.visible!==own)s.m.visible=own;if(!own){const t=`🔒 ${s.ad}<small>${G.tier<s.tier?'Kademe '+s.tier:'Kur · '+STC[s.id]+' altın'}</small>`;if(t!==s.lbl.last){s.lbl.el.innerHTML=t;s.lbl.last=t;s.lbl.el.classList.add('lock');s.lbl.el.classList.remove('rdy');s.base.material.color.set('#3d2c20')}return}const lk=G.tier<s.tier,st=lk?0:s.ready?3:s.jobs.length?2:1,cap=s.lvl>1?` · ${s.jobs.length}/${s.lvl}`:'';
const t=lk?`${s.ad}<small>Kademe ${s.tier}</small>`:s.ready?`${s.ad}<small>Hazır! Topla${cap}</small>`:s.jobs.length?`${s.ad}<small>${fmtT(Math.min(...s.jobs.map(j=>j.end))-NOW())}${cap}</small>`:`${s.ad}<small>Boşta${cap}</small>`;
if(t!==s.lbl.last){s.lbl.el.innerHTML=t;s.lbl.last=t;s.lbl.el.classList.toggle('lock',lk);s.lbl.el.classList.toggle('rdy',st===3);s.base.material.color.set(['#3d2c20','#6e4a2c','#b8742a','#6fae4a'][st])}})}

const ISX={ors:[1.1,0.5,()=>{const v=0.9+Math.random()*0.2;tone(1700*v,0.09,'triangle',0.02,1350*v);tone(2650*v,0.06,'sine',0.009);noise(0.04,0.012,3200,1);if(Math.random()<0.35){tone(1700*v,0.07,'triangle',0.014,1350*v,0.22);noise(0.03,0.009,3200,1,0.22)}}],
cikrik:[0.55,0.15,()=>{noise(0.45,0.007,420,1.6,0,520);tone(230,0.03,'triangle',0.006)}],
kazan:[0.22,0.35,()=>{const f=170+Math.random()*160;tone(f,0.07,'sine',0.012,f*1.7)}],
fici:[2.2,1.2,()=>{noise(0.4,0.01,650,0.8,0,330)}],
kalip:[2.4,0.8,()=>{tone(95,0.16,'sine',0.022,62);noise(0.25,0.006,380,2,0.05,260)}],
testere:[0.36,0.05,()=>{noise(0.24,0.011,2400,0.9,0,1700)}],
cark:[0.45,0.1,()=>{noise(0.42,0.006,260,2.2,0,300)}],
dokuma:[1.1,0.3,()=>{tone(330,0.05,'square',0.006,210);noise(0.03,0.012,1600,1)}]};
function islikSfx(dt){if(view!=='islik'||G.phase==='craft'||document.hidden)return;ST.forEach(s=>{const d=ISX[s.id];if(!d||SB[STF[s.id]]||!s.jobs.length||s.ready)return;s.sT=(s.sT==null?Math.random()*d[0]:s.sT)-dt;if(s.sT<=0){s.sT=d[0]+Math.random()*d[1];d[2]()}})}
/* ---------- bölgeler: yalnızca bakılan sahne sahnede kalır ---------- */
const ZN={},ZNS=new Set(),zoneOf=x=>x<-35.8?'depo':x<-6?'bahce':x<10?'home':x<30?'islik':'pazar';let zCur=null,zOff=false;
['depo','bahce','home','islik','pazar'].forEach(k=>{ZN[k]=new THREE.Group();ZN[k].name='zone_'+k;ZNS.add(ZN[k])});
const sRm0=S.remove.bind(S);S.remove=function(){for(const o of arguments){if(o&&o.parent&&ZNS.has(o.parent))o.parent.remove(o);else sRm0(o)}return S};
function zoneSweep(){const LT=new Set(),bb=new THREE.Box3(),c=V(0,0,0);S.children.forEach(o=>{if(o.isLight&&o.target)LT.add(o.target)});
 S.children.slice().forEach(o=>{if(o.isLight||o.isCamera||o.isPoints||o.frustumCulled===false||o.visible===false||o===TOOL||ZNS.has(o)||LT.has(o))return;bb.setFromObject(o);ZN[zoneOf(bb.isEmpty()?o.position.x:bb.getCenter(c).x)].add(o)})}
function zoneTick(){const z=zOff?null:zoneOf(camCur.l.x);if(z===zCur)return;if(z)zoneSweep();zCur=z;for(const k in ZN){const on=!z||k===z;if(on&&!ZN[k].parent)S.add(ZN[k]);else if(!on&&ZN[k].parent)sRm0(ZN[k])}R.shadowMap.needsUpdate=true}
/* ---------- döngü ---------- */
const clock=new THREE.Clock(),look=V(0,0,0);
let lastF=0,busy=true,shT=0,lastIn=0,hotNow=true;['pointerdown','pointermove','touchstart','wheel','keydown'].forEach(t=>addEventListener(t,()=>{lastIn=performance.now()/1000},{passive:true,capture:true}));
function loop(now){requestAnimationFrame(loop);now=(now||performance.now())/1000;if(document.hidden)return;hotNow=PT.size>0||!!(K&&(K.pdn||K.drag||K.holding))||switching||(now-lastIn<2.5&&(G.phase==='craft'||G.phase==='result'||tweens.length>0));const prc=typeof wx!=='undefined'&&wx!=='acik'&&wx!=='bulut'&&(view==='pazar'||view==='bahce'||view==='home'||view==='vitrin');const gap=hotNow?0.012:prc?0.02:(busy||now-lastIn<12)?0.031:0.05;if(now-lastF<gap)return;lastF=now;const dt=Math.min(clock.getDelta(),0.07);tt+=dt;if(K&&K.hoseF)K.hoseF();if(K&&K.tick)K.tick(dt);if(frame.clientWidth!==W||frame.clientHeight!==H)resize();
for(let i=tweens.length-1;i>=0;i--){const w=tweens[i];w.t+=dt;const k=Math.min(1,w.t/w.dur);w.fn(ease(k));if(k>=1){tweens.splice(i,1);w.done&&w.done()}}
if(K&&G.step==='rhythm'&&K.dot&&K.dot.live){K.dot.t+=dt;if(ringScale(K.dot.t)<0.45){K.dot.live=false;K.rs.push(0);dotDone(K.dot,0)}}
if(K&&G.step==='hold'&&K.holding){K.hv+=dt*60;const f=$('gf');if(f)f.style.width=Math.min(100,K.hv)+'%';pressPos(K.hv);if(K.hv>=100)eHold()}
if(G.started&&!G.night&&!document.hidden)G.tm+=dt*1.5;
secT+=dt;if(secT>0.25){secT=0;tick();stationLabels();ambTick(0.25);if((hzN=(hzN||0)+1)%20===0){hzTick();gSync()}}
const a=pg.attributes.position;for(let i=0;i<DN;i++){a.setY(i,a.getY(i)+Math.sin(tt*0.6+i)*0.0015);a.setX(i,a.getX(i)+Math.cos(tt*0.4+i*1.7)*0.0012)}a.needsUpdate=true;
custTick(dt);Q.forEach((c,i)=>{c.g.visible=G.phase!=='craft'&&view!=='vitrin';if(c.mix)return;c.head.rotation.y=Math.sin(tt*0.9+i)*0.25;c.g.position.y=c.walking?Math.abs(Math.sin(tt*9))*0.05:Math.abs(Math.sin(tt*1.6+i))*0.012});
ALLC.forEach(c=>{if(c.proc)procAnim(c);else if(c.stat){const S0=c.stat,w=c.cur==='walk',k=Math.sin(tt*9);S0.m.position.y=S0.y+(w?Math.abs(k)*0.045:Math.sin(tt*1.6)*0.006);S0.m.rotation.z=w?k*0.05:0}else if(c.mix)c.mix.update(dt)});MIX.forEach(m=>m.update(dt));wxTick(dt);if(SPL){const a=Math.sin(tt*0.07)*0.7,r=8.6+Math.sin(tt*0.11)*0.6;camCur.l.set(OP,-1.3,0.2);camCur.p.set(OP+Math.sin(a)*r,4.7+Math.sin(tt*0.09)*0.25,0.4+Math.cos(a)*r)}catTick(dt);wandTick(dt);frmTick(dt);cobTick(dt);collFx(dt);BOB.forEach(b=>{const k=tt*b.sp+b.ph;if(b.br){b.o.scale.y=b.s0*(1+Math.sin(k)*0.025)}else{b.o.rotation.order='YXZ';b.o.rotation.y=b.r0+Math.sin(k*0.11)*0.25;if(b.sp>=3){b.o.position.y=Math.max(0,Math.sin(k))*0.03;b.o.rotation.x=0}else{b.o.position.y=0;b.o.rotation.x=Math.pow(Math.max(0,Math.sin(k*0.7)),2)*(b.sp<1?0.22:0.45)}}});if(DOORH){const tg=(G.open&&!G.night)||ALLC.some(c=>c.walking&&!c.wand&&!c.cirak&&!c.frm&&!c.cob)?-1.55:0;DOORH.rotation.y+=(tg-DOORH.rotation.y)*Math.min(1,dt*4)}
islikSfx(dt);if(view==='islik')ST.forEach(s=>{if(s.modelTick)s.modelTick(tt,s.jobs[0]);if(s.wheel&&s.jobs.length)s.wheel.rotation[s.id==='cikrik'?'z':'y']+=dt*4;s.m.position.y=0.06+(s.ready?Math.abs(Math.sin(tt*5))*0.07:0)});
AWN.visible=camCur.p.y<2.05;toolTick();if(lamp.visible)lamp.intensity=1.35+Math.sin(tt*2.3)*0.05;
if(!zoomable()&&(ZM.t!==1||ZM.px||ZM.pz)){ZM.t=1;ZM.px=ZM.pz=0}ZM.z+=(ZM.t-ZM.z)*Math.min(1,dt*10);const zz=zoomable()?ZM.z:1,fk=view==='depo'?Math.min(2.05,Math.max(1,0.98/cam.aspect)):view==='pazar'?Math.min(1.45,Math.max(1,0.8/cam.aspect)):1;const hW=view==='home'&&zz<1;cam.position.copy(camCur.p).sub(camCur.l).multiplyScalar(fk/(hW?1:zz)).add(camCur.l);{const fv=hW?2*Math.atan(Math.tan(31*Math.PI/180)/zz)*180/Math.PI:62;if(Math.abs(cam.fov-fv)>0.05){cam.fov=fv;cam.updateProjectionMatrix()}}
cam.position.x+=ZM.px+Math.sin(tt*0.35)*0.05*sway;cam.position.y+=Math.sin(tt*0.9)*0.01*sway;cam.position.z+=ZM.pz;look.copy(camCur.l);look.x+=ZM.px;look.z+=ZM.pz;const dsg=G.phase==='craft'&&G.step==='design';if((G.phase==='result'||dsg)&&K&&K.model){RZ.z+=(RZ.t-RZ.z)*Math.min(1,dt*10);if(Math.abs(RZ.z-1)>0.002){const P=K.model.g.position.clone();P.y+=0.08;const f=1-1/RZ.z;cam.position.lerp(P,f*0.9);look.lerp(P,Math.min(1,Math.max(0,f*1.3)));const sz=R.getSize(V2T);if(!dsg)cam.setViewOffset(sz.x,sz.y,0,sz.y*0.25*clamp(f*2.2,0,1),sz.x,sz.y);else if(cam.view&&cam.view.enabled)cam.clearViewOffset()}else if(cam.view&&cam.view.enabled)cam.clearViewOffset()}else{RZ.z=RZ.t=1;if(cam.view&&cam.view.enabled)cam.clearViewOffset();const h=document.getElementById('zhint');if(h&&!h.classList.contains('hide'))h.classList.add('hide')}if(SHK>1e-5)cam.position.y+=Math.sin(tt*75)*SHK;cam.lookAt(look);
busy=PT.size>0||tweens.length>0||!!(K&&(K.tick||K.pdn))||!!(K&&(K.drag||K.holding))||switching||(G.phase==='craft'&&['rhythm','hold','pump','rub','trace'].includes(G.step))||ALLC.some(c=>c.walking&&!c.wand&&!c.cirak&&!c.frm);shT+=dt;if((busy&&hotNow)||shT>(G.phase==='craft'?0.1:view==='bahce'||view==='pazar'?0.25:0.4)){shT=0;R.shadowMap.needsUpdate=true}zoneTick();R.render(S,cam);drawFx();drawLabels()}
glb('backpack',()=>{ICON.sirt=snap(PRODS.find(p=>p.id==='sirt').build('#8a4a26').g);vitrinSync()});
['good','bad','punch','coin','thud'].forEach(k=>{const f=sfx[k];if(f)sfx[k]=(...a)=>{f(...a);vib(k==='bad'?[25,40,25]:k==='coin'?12:18)}});
load();ST.forEach(s=>s.lvl=G.stLv[s.id]||1);setTimeout(()=>{try{cloudCheck()}catch(e){}},1500);try{if(localStorage.getItem('arasta-owner')===OWNER_H)G.owner=true}catch(e){}lockInit();landSync();flagsPull();setInterval(flagsPull,10*60*1000);if(!G.fx1){G.fx1=1;if(G.tier>=3&&G.gold<=400&&(G.st.deliv||0)>40&&!G.owner){G.gold=13000;setTimeout(()=>toast('Tamir hatasında kaybolan altının geri yüklendi',2600),2500)}if(G.ds&&G.ds.earned==null)G.ds.earned=G.st.earned||0;save()}if(!G.fx2){G.fx2=1;if(!G.elmas){const gm=ACH.reduce((a,x)=>a+(G.ach[x.id]&&x.gem?x.gem:0),0);if(gm>0){G.elmas=gm;setTimeout(()=>toast('Kaybolan elmasların geri yüklendi: '+gm,2600),3000)}}save()}if(G.ustPz){const p=PRODS.find(x=>x.id===G.ustPz.pid);G.ustPz=null;if(p){Object.entries(p.need).forEach(([k,n])=>{if(k!=='boya')G.inv[k]=(G.inv[k]||0)+n});setTimeout(()=>toast('Yarım kalan şaheserin malzemeleri depoya iade edildi',2600),3500)}save()}if(G.admMsg){const m=G.admMsg;G.admMsg=null;save();setTimeout(()=>toast(String(m).replace(/[<>&]/g,''),3200),2200)}try{emoWatch()}catch(e){}decoApply();if(!G.cap)G.cap={d:0,s:0,v:G.stock.length>3?(G.stock.length>6?2:1):0};G.store=(G.store||[]).filter(it=>PRODS.some(p=>p.id===it.pid));storeSync();EQ.forEach(e=>eqS(e.id));eqBadge();eqIcons();if(G.cloud){let lts=0;try{lts=JSON.parse(localStorage.getItem(SK)).ts||0}catch(e){}rpc('arasta_get',{p_code:G.cloud}).then(d=>{if(d&&d.ts&&d.ts>lts+3000){d.cloud=G.cloud;if(!G.started){localStorage.setItem(SK,JSON.stringify(d));save=()=>{};location.reload()}else toast('Bulutta daha yeni kayıt var<br>Oyunu yeniden açınca yüklenir',2200)}}).catch(()=>{})}if(!G.ds)G.ds={earned:G.st.earned,deliv:G.st.deliv,sold:G.st.sold,lost:G.st.lost};vitrinSync();setOpen(G.open,true);if(G.tier>1)restock();PL.forEach(plotSync);drawSign();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawSign);
setLights('home');hud();refresh();loop();
const spM=$('spMus'),spS=$('spSnd');const spSync=()=>{spM.classList.toggle('on',!!G.mus);spS.classList.toggle('on',!!G.snd);$('musB').classList.toggle('off',!G.mus&&!G.snd)};spSync();
spM.onclick=()=>{G.mus=!G.mus;spSync()};spS.onclick=()=>{G.snd=!G.snd;spSync()};
$('musB').onclick=()=>{const on=!(G.mus&&G.snd);if(on&&G.vol===0)G.vol=1;G.snd=on;musSet(on);spSync&&spSync();busMix&&busMix();save();toast(on?'Sesler açık':'Tüm sesler kapalı',900)};
{const fl=document.querySelector('.flags');if(fl){let h='';[[8,0],[30,1]].forEach(([y0,r])=>{h+=`<path d="M-5 ${y0} Q180 ${y0+26} 365 ${y0}" stroke="#5a3519" stroke-width="1.5" fill="none"/>`;const C=['#b5533c','#e8c77a','#2f6b5a','#f3e6cf','#3f6fa8'];for(let i=0;i<15;i++){const x=6+i*24+r*12,t=x/360,y=y0+4*t*(1-t)*26;h+=`<path d="M${x-8} ${y} L${x+8} ${y} L${x} ${y+15} Z" fill="${C[(i+r*2)%5]}"/>`}});fl.innerHTML=h}
 const inf=HAD_SAVE?slotInfo(SSLOT):null;if(!inf)$('spNew').classList.add('hide');$('spInfo').textContent=inf?`${inf.ad} · ${inf.day}. gün · ${inf.gold} altın`:'';$('startB').textContent=inf?'Devam et':'Dükkânı aç';let nA=false;$('spNew').onclick=()=>{if(!inf){$('startB').click();return}if(!nA){nA=true;$('spNew').textContent='Yeni yerde açılsın mı? Dokun';return}if(!newSlot())toast('3 dükkân yeri dolu<br>Ayarlardan birini sil',2200)};
 $('spLog').onclick=()=>{$('spLogBox').classList.toggle('hide');$('spU').focus()};$('spLogGo').onclick=async()=>{const b=$('spLogGo'),u=$('spU').value,p=$('spP').value;b.textContent='…';let r;try{r=await rpc('arasta_user_get',{p_uname:u,p_pin:p})}catch(e){r={err:'net'}}b.textContent='Giriş';if(!r||r.err){msg(ACM[r&&r.err]||'Bağlantı kurulamadı','no');return}const L=r.shops||[];if(!L.length){msg('Bu hesapta kayıtlı dükkân yok','no');return}try{localStorage.setItem('arasta-acct',JSON.stringify({u:u.toLowerCase().trim(),p}))}catch(e){}const go=c=>{msg('Yükleniyor…','ok');cloudLoadInto(c).then(x=>{if(x!=='ok')msg({full:'3 dükkân yeri dolu · önce birini sil',net:'Bağlantı kurulamadı'}[x]||'Yüklenemedi','no')})};if(L.length===1){go(L[0].code);return}$('spShops').innerHTML=L.map(s=>`<button class="btn l" data-sc="${s.code}">${esc(s.ad||'Dükkân')} · K${s.tier||1} · ${s.gold||0} altın</button>`).join('');$('spShops').querySelectorAll('[data-sc]').forEach(x=>x.onclick=()=>go(x.dataset.sc))};
 $('spCode').onclick=()=>{$('spCodeBox').classList.toggle('hide');$('spCodeIn').focus()};
 const ci=$('spCodeIn'),msg=(t,c)=>{const m=$('spMsg');m.className=c||'';m.innerHTML=t||''};
 const fmt=v=>{const r=(v||'').toUpperCase().replace(/[İı]/g,'I').replace(/[^A-Z0-9]/g,'').slice(0,12);return r.replace(/(.{4})(?=.)/g,'$1-')};
 ci.addEventListener('input',()=>{const v=fmt(ci.value);if(ci.value!==v)ci.value=v;msg()});
 ci.addEventListener('paste',e=>{const t=(e.clipboardData||window.clipboardData);if(!t)return;e.preventDefault();ci.value=fmt(t.getData('text'));msg()});
 ci.addEventListener('keydown',e=>{if(e.key==='Enter')$('spCodeGo').click()});
 $('spCodeGo').onclick=async()=>{const b=$('spCodeGo'),v=fmt(ci.value);ci.value=v;if(v.replace(/-/g,'').length!==12){msg('Kod 12 harf/rakam olmalı','no');return}
  try{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v));const h=[...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('');if(h===OWNER_H){G.owner=true;try{localStorage.setItem('arasta-owner',OWNER_H)}catch(e){}save();sfx.fan&&sfx.fan();msg('Yönetici modu açıldı · bu cihazda hep açık','ok');ci.value='';return}}catch(e){}
  b.textContent='…';cloudLoadInto(v).then(r=>{b.textContent='Yükle';if(r!=='ok')msg({bad:'Kod 12 harf/rakam olmalı',none:'Bu koda ait kayıt bulunamadı',full:'3 dükkân yeri dolu · önce birini sil',net:'Bağlantı kurulamadı, tekrar dene'}[r]||'Yüklenemedi','no')})};
 SPL=true;document.body.classList.add('spl');view='pazar';setLights('pazar')}
$('startB').onclick=()=>{ac();const sb=$('startB');if(!sb.dataset.ok&&LD.n<LD.t&&performance.now()<15000){if(sb.dataset.w)return;sb.dataset.w=1;const t0=sb.textContent;const iv=setInterval(()=>{sb.textContent='Yükleniyor %'+Math.round(LD.n/Math.max(1,LD.t)*100);if(LD.n>=LD.t||performance.now()>15000){clearInterval(iv);sb.textContent=t0;sb.dataset.ok=1;sb.click()}},200);return}ac();musSet(G.mus);sfx.bell();G.started=true;if(!G.cloud){G.cloud=newCode();setTimeout(()=>{save();cloudPush(true).then(r=>{if(r)toast(`Bulut kaydın otomatik açıldı<br>Kodun: <b>${fmtCode(G.cloud)}</b><br><small>Ayarlar'dan görebilirsin</small>`,3200)})},4000)}setTimeout(acctAuto,6000);if(G.notif&&typeof Notification!=='undefined'&&Notification.permission==='granted')setTimeout(pushSub,3000);if(!G.tut&&G.first)setTimeout(()=>tutShow(0),1200);else setTimeout(awaySummary,1600);SPL=false;document.body.classList.remove('spl');view='pazar';go('home');$('splash').classList.add('go');setTimeout(()=>$('splash').remove(),500);save();
toast(G.first?`Hoş geldin usta!<br>İlk müşterin geliyor.`:`Tekrar hoş geldin usta!`,2200)};
/* giriş ekranı: uçuşan ışık tanecikleri + ilk dokunuşta müzik */
{const sp=$('splash'),f=document.createElement('div');f.className='spfx';for(let i=0;i<14;i++){const e=document.createElement('i'),w=4+Math.random()*5;e.style.cssText=`left:${5+Math.random()*90}%;--dx:${(Math.random()*70-35)|0}px;width:${w}px;height:${w}px;animation-duration:${7+Math.random()*7}s;animation-delay:${-Math.random()*12}s`;f.appendChild(e)}sp.insertBefore(f,sp.firstChild);sp.addEventListener('pointerdown',()=>{ac();if(G.mus&&!G.started)musSet(true)},true)}
/* kayıtlı dükkân varsa açılışta doğrudan oyuna gir; 'Ana ekrana dön' ile çıkıldıysa giriş ekranında kal */
try{let auto=false;if(sessionStorage.getItem('arasta-menu'))sessionStorage.removeItem('arasta-menu');else if(HAD_SAVE&&!location.hash.includes('test')&&localStorage.getItem(SK))auto=true;if(auto)sessionStorage.setItem('arasta-go','1')}catch(e){}
try{if(sessionStorage.getItem('arasta-go')){sessionStorage.removeItem('arasta-go');setTimeout(()=>{const b=document.getElementById('startB');if(b&&document.getElementById('splash')&&!G.started)b.click()},700)}}catch(e){}
/* konuşma balonu sipariş kartıyla çakışmasın */
setInterval(()=>{const b=$('bubble'),c=ui.card;if(!b||!c)return;if(b.classList.contains('hide')){b.style.top='';return}b.style.top='';if(c.classList.contains('hide')||c.offsetParent===null)return;const fr=b.offsetParent?b.offsetParent.getBoundingClientRect():{top:0},br=b.getBoundingClientRect(),cr=c.getBoundingClientRect();if(br.left<cr.right&&br.right>cr.left&&br.top<cr.bottom&&br.bottom>cr.top)b.style.top=(cr.bottom-fr.top+8)+'px'},150);
/* sekme rozetleri: atölyede toplanacak ürün, bahçede hasat */
setInterval(()=>{try{const now=NOW(),nI=ST.filter(s=>s.ready&&stOwned(s)).length,nB=(typeof PL!=='undefined'?PL:[]).filter(o=>o.own&&o.seed&&o.w&&o.end&&o.end<=now).length;[['islik',nI],['bahce',nB]].forEach(([v,n])=>{const b=document.querySelector('#nav button[data-v="'+v+'"]');if(!b)return;let d=b.querySelector('.nbd');if(n&&view!==v){if(!d){d=document.createElement('i');d.className='nbd';b.appendChild(d)}if(d.textContent!==String(n))d.textContent=n;if(!b.dataset.bd){b.dataset.bd=1;d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')}}else if(d){d.remove();delete b.dataset.bd}})}catch(e){}},600);
/* sekme geçişindeki takılmayı önle: her görünümün ışık düzeniyle shader'ları önceden derle */
function preCompile(){try{const cur=view==='bench'||view==='vitrin'?'home':view;['home','pazar','bahce','islik','depo'].forEach(v=>{setLights(v);R.compile(S,cam)});setLights(cur)}catch(e){}}
setTimeout(preCompile,3500);setTimeout(preCompile,12000);setTimeout(preCompile,30000);
/* ses: arka plandan dönünce ya da çalışmıyorsa dokunuşta ses motorunu baştan kur (iOS) */
function acReset(){try{AC&&AC.close&&AC.close()}catch(e){}AC=null;MG=null;Object.keys(BUSG).forEach(k=>delete BUSG[k]);MU.g=MU.f=MU.d=MU.fb=MU.src=null;MU.next=0;Object.keys(AMB).forEach(k=>delete AMB[k]);NB=null;Object.keys(SB).forEach(k=>delete SB[k]);sbTried=false;ac();try{musSet(!!G.mus);busMix()}catch(e){}}
['touchend','click','keydown'].forEach(ev=>addEventListener(ev,()=>{if(!AC)return;if(AC_RE||AC.state==='interrupted'||AC.state==='closed'||(AC.state==='suspended'&&AC._tries>1)){AC_RE=false;acReset();return}if(AC.state!=='running'){AC._tries=(AC._tries||0)+1}},{capture:true,passive:true}));

/* ---------- temel test sürümü: sahnedeki ek pazar yerlerini ve elmasla açılan tarifleri gizle ---------- */
if(TEMEL){
 ['takas','bit','mezat','ted','deko','gift'].forEach(k=>{const l=LBT[k];if(l&&l.el)l.el.classList.add('toff')});
 for(let i=PRODS.length-1;i>=0;i--)if(PRODS[i].gem)PRODS.splice(i,1);
}
/* ---------- iPhone uygulaması: gizlilik penceresi (gizlilik.html ile aynı bilgi) ---------- */
function openPrivacy(){openSheet('gizlilik',`<h3 class="bkh"><button class="bkb" id="gzBack" aria-label="Geri">‹</button>Gizlilik</h3><p>Arasta internetsiz çalışır. Hesap, reklam, analiz ya da takip yoktur. Kişisel veri toplamaz, hiçbir yere veri göndermez.</p><p>Dükkânın, ilerlemen ve ayarların yalnızca bu telefonda durur. Uygulamayı sildiğinde onlar da silinir.</p><p>TestFlight'tan gönderdiğin geri bildirimler ve çökme kayıtları Apple üzerinden geliştiriciye ulaşır.</p>`+closeBtn);wire();$('gzBack').onclick=()=>{menuTab='ayar';renderMenu()}}

})();
