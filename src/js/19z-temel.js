/* ---------- temel test sürümü: sahnedeki ek pazar yerlerini ve elmasla açılan tarifleri gizle ---------- */
if(TEMEL){
 ['takas','bit','mezat','ted','deko','gift'].forEach(k=>{const l=LBT[k];if(l&&l.el)l.el.classList.add('toff')});
 for(let i=PRODS.length-1;i>=0;i--)if(PRODS[i].gem)PRODS.splice(i,1);
}
