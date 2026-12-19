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
