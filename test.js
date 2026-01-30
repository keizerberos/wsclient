let rad = 20;
let per = rad * Math.PI*2
let pp = 16;

let pper = pp / per;

let pdeg = pper * (Math.PI*2) ;
let pdeg360 = (pdeg / (Math.PI*2))*360;

let dy = Math.sin(pdeg)*rad;
let dx = Math.cos(pdeg)*rad;
console.log("pper",pper);
console.log("pdeg",pdeg);
console.log("pdeg360",pdeg360);
console.log("dx,dy",dx,dy);
