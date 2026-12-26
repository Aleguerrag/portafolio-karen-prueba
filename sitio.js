// Menú en celular
const m=document.querySelector('.menu'),b=document.getElementById('abrir');
function poner(v){m.classList.toggle('ver',v);b.setAttribute('aria-expanded',v);b.textContent=v?'Cerrar':'Menú';document.body.style.overflow=v?'hidden':''}
b.addEventListener('click',()=>poner(!m.classList.contains('ver')));
m.querySelector('nav').addEventListener('click',e=>{if(e.target.closest('a'))poner(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('ver')){poner(false);b.focus()}});
// Un solo video a la vez
document.addEventListener('play',e=>document.querySelectorAll('video').forEach(v=>v!==e.target&&v.pause()),true);

const quieto=matchMedia('(prefers-reduced-motion:reduce)');
const tramo=(a,z,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(z-a)));return t*t*(3-2*t)};
function lienzo(c){const d=Math.min(devicePixelRatio||1,1.5),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);return{g,w,h}}

// Muchas voces que se ordenan en una sola línea
const zona=document.getElementById('hilos');
if(zona){
  const c=zona.querySelector('canvas'),f=[...zona.querySelectorAll('li')],v=[...zona.querySelectorAll('.voces span')],N=44;let L={w:0},vivo=false,cuadro=0;
  const h=Array.from({length:N},(_,i)=>{const r=k=>{const s=Math.sin(i*127.1+k*311.7)*43758.5;return s-Math.floor(s)};return{f1:2+r(1)*5,f2:5+r(2)*8,a:r(3)*6.28,b:r(4)*6.28,y:r(5)-.5,amp:.12+r(6)*.26,t:i/(N-1)-.5}});
  const avance=()=>{const r=zona.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)))};
  function pinta(ms){
    if(!L.w)return;const{g,w,h:H}=L,p=quieto.matches?.52:avance(),t=quieto.matches?0:ms/1000;
    const orden=tramo(.12,.58,p),une=tramo(.58,.94,p);g.clearRect(0,0,w,H);
    for(const l of h){
      g.beginPath();
      for(let j=0;j<=54;j++){const u=j/54,
        caos=H*(.5+l.y*.75+l.amp*Math.sin(u*l.f1+l.a+t*.22)+.07*Math.sin(u*l.f2+l.b-t*.3)),
        giro=Math.cos(u*4.2+.5+t*.12),
        seda=H*(.5+.17*Math.sin(u*5.2+t*.18)+l.t*(.62*Math.abs(giro)+.06)),
        linea=H*(.5+.25*une+.17*Math.sin(u*5.2+t*.18)*(1-une*.35)+l.t*.012),
        y=caos+(seda-caos)*orden,z=y+(linea-y)*une;
        j?g.lineTo(u*w,z):g.moveTo(0,z)}
      const cen=1-Math.abs(l.t)*1.3;
      g.strokeStyle=`rgba(${Math.round(150+80*une)},${Math.round(48+90*une)},${Math.round(84+80*une)},${(.42+.3*cen*orden+.2*une).toFixed(3)})`;g.lineWidth=1.2;g.stroke()}
    if(!quieto.matches)v.forEach((e,i)=>{e.style.opacity=Math.max(0,1-orden*1.9).toFixed(3);e.style.transform=`translateY(${((H/2-e.offsetTop)*orden*.25).toFixed(1)}px)`});
    if(!quieto.matches)f.forEach((e,i)=>{const o=i===0?1-tramo(.24,.34,p):i===1?tramo(.32,.42,p)*(1-tramo(.58,.655,p)):tramo(.655,.73,p);e.style.opacity=o.toFixed(3);e.style.transform=`translateY(${((1-o)*(p<[0,.5,1][i]||i===2?22:-22)).toFixed(1)}px)`})}
  const paso=ms=>{pinta(ms);cuadro=vivo&&!quieto.matches?requestAnimationFrame(paso):0};
  const mide=()=>{if(!c.clientWidth)return;L=lienzo(c);pinta(performance.now())};
  new ResizeObserver(mide).observe(c);
  new IntersectionObserver(e=>{vivo=e[e.length-1].isIntersecting;if(vivo&&!cuadro){if(quieto.matches)pinta(0);else cuadro=requestAnimationFrame(paso)}}).observe(zona);
}

// 0,86 %: nueve de cada mil
const pts=document.getElementById('puntos');
if(pts){
  let L={w:0},k=quieto.matches?1:0,ini=0;const luz=[63,171,248,377,455,561,688,790,914];
  const pinta=()=>{const{g,w,h}=L;if(!w)return;g.clearRect(0,0,w,h);const col=Math.max(20,Math.round(Math.sqrt(1000*w/h))),fil=Math.ceil(1000/col),sx=w/col,sy=(h-44)/fil,r=Math.min(sx,sy)*.24;
    for(let i=0;i<1000;i++){const x=(i%col+.5)*sx,y=22+(Math.floor(i/col)+.5)*sy+13*Math.sin(x/w*7),q=luz.indexOf(i),on=q<0?0:tramo(q*.07,q*.07+.4,k);
      g.beginPath();g.arc(x,y,r*(1+on*1.5),0,7);g.fillStyle=on?`rgba(255,${Math.round(150+60*on)},${Math.round(170+50*on)},${.3+.7*on})`:'rgba(170,185,220,.3)';g.fill()}};
  const anda=ms=>{ini=ini||ms;k=Math.min(1,(ms-ini)/1500);pinta();if(k<1)requestAnimationFrame(anda)};
  new ResizeObserver(()=>{if(pts.clientWidth){L=lienzo(pts);pinta()}}).observe(pts);
  const o=new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting){o.disconnect();if(!quieto.matches)requestAnimationFrame(anda)}},{threshold:.5});o.observe(pts);
}
