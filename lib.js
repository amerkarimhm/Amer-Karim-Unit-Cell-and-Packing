(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.CrystalLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const NA=6.02214076e23;
const LATTICE={
  SC:{z:1,pack:Math.PI/6,rOverA:0.5,name:'المكعبة البسيطة'},
  BCC:{z:2,pack:Math.sqrt(3)*Math.PI/8,rOverA:Math.sqrt(3)/4,name:'المكعبة مركزي الجسم'},
  FCC:{z:4,pack:Math.sqrt(2)*Math.PI/6,rOverA:Math.sqrt(2)/4,name:'المكعبة مركزي الأوجه'}
};
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function lattice(raw){
  const key=String(raw).trim().toUpperCase();
  const L=LATTICE[key];
  if(!L)throw Error('اكتب نوع الشبكة: SC أو BCC أو FCC.');
  return {key,L};
}
function density(type,aPm,molarMass){
  const {L}=lattice(type);
  const A=num(aPm,'طول حرف الخلية'),M=num(molarMass,'الكتلة المولية');
  if(A<=0)throw Error('طول حرف الخلية يجب أن يكون أكبر من صفر.');
  if(M<=0)throw Error('الكتلة المولية يجب أن تكون أكبر من صفر.');
  const edge=A*1e-12,volume=Math.pow(edge,3);
  return {z:L.z,volume,density:L.z*(M/1000)/(NA*volume),pack:L.pack};
}
function radius(type,aPm){
  const {L}=lattice(type);
  const A=num(aPm,'طول حرف الخلية');
  if(A<=0)throw Error('طول حرف الخلية يجب أن يكون أكبر من صفر.');
  return {r:A*L.rOverA,rOverA:L.rOverA,z:L.z};
}
function packing(type){
  const {L}=lattice(type);
  return {fraction:L.pack,percent:L.pack*100,z:L.z,name:L.name};
}
return {density,radius,packing,fmt,LATTICE};
}));