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
