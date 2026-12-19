/* ---------- temel test sürümü: test/index.html window.ARASTA_TEMEL=true koyar ----------
   Kod yerinde kalır; sadece ek sistemler gizlenir. Kayıtlar ana oyundan ayrı tutulur (T: ön eki),
   bulut/hesap çağrıları yapılmaz, böylece test ana dükkânı etkilemez. */
const TEMEL=!!window.ARASTA_TEMEL;
const TOFF=new Set(['mezat','takas','bit','tamir','usta','coban','tarla','kervan','dekor','deco','ted','gift','m_defter','m_yat','m_ext','m_ach','m_mud']);
const tOff=k=>TEMEL&&TOFF.has(k);
const localStorage=TEMEL?(()=>{const L=window.localStorage,P='T:';return{
 getItem:k=>L.getItem(P+k),setItem:(k,v)=>L.setItem(P+k,v),removeItem:k=>L.removeItem(P+k),
 key:i=>{const ks=[];for(let j=0;j<L.length;j++){const k=L.key(j);if(k&&k.startsWith(P))ks.push(k.slice(P.length))}return ks[i]??null},
 get length(){let n=0;for(let j=0;j<L.length;j++)if((L.key(j)||'').startsWith(P))n++;return n}}})():window.localStorage;
if(TEMEL)document.body.classList.add('temel');
