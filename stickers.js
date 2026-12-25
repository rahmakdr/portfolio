/* Accueil : la flèche de la souris est un autocollant (images du dossier souris). En bougeant, elle le dépose derrière elle et prend le dessin suivant. */
{const N='#1b2c20',C='#fbeedb',R='#c4242b',O='#ff9a24',P='#f7b79a';
// Chaque dessin : [silhouette pour le bord crème, dessin]
const bord=(s,a)=>`<svg viewBox="-6 -6 132 132"><g fill="${C}" stroke="${C}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round">${s}</g><g stroke="${N}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${a}</g></svg>`;
const plume='M60 8C64 32 86 44 86 64 86 76 77 83 75 92H45C43 83 34 76 34 64 34 44 56 32 60 8z';
const doigts=[['M53 62 41 20',17],['M69 60 80 18',17]],paume='M42 62Q36 78 44 94 52 110 68 108 86 106 88 86L88 66Q86 56 74 56H52Q44 56 42 62z';
const ecran='M24 26Q24 20 30 20H98Q104 20 104 26L110 80Q110 86 104 86H24Q18 86 18 80z',socle='M8 90H116L112 99Q111 102 106 102H18Q13 102 12 99z';
const DESSINS=[
 bord(`<path d="${plume}"/><path d="M42 92h36v18H42z"/>`,`<path fill="${R}" d="${plume}"/><path fill="none" d="M60 14v42"/><circle cx="60" cy="62" r="6" fill="${N}" stroke="none"/><rect x="42" y="92" width="36" height="18" rx="3" fill="${O}"/>`),
 bord('<circle cx="60" cy="60" r="48"/>',`<circle cx="60" cy="60" r="48" fill="${O}"/><path fill="none" stroke-width="7" d="M42 42v13M78 42v13M33 68c10 24 44 24 54 0"/>`),
 bord(`<path d="${paume}"/>${doigts.map(([d,w])=>`<path fill="none" stroke-width="${w+16}" d="${d}"/>`).join('')}`,`${doigts.map(([d,w])=>`<path fill="none" stroke-width="${w+5}" d="${d}"/>`).join('')}<path fill="${P}" d="${paume}"/>${doigts.map(([d,w])=>`<path fill="none" stroke="${P}" stroke-width="${w-3}" d="${d}"/>`).join('')}<path fill="${P}" d="M74 62q14-4 14 10 0 12-10 12-10-2-8-12z"/><path fill="${P}" d="M44 70q14-8 28 2 6 8-2 13-6 3-12-2"/><path stroke="${O}" stroke-width="5" d="m42 47 14-4"/><path stroke-width="2" d="m41 43 14-4M43 51l14-4"/>`),
 bord(`<path d="${ecran}"/><path d="${socle}"/>`,`<path fill="${C}" d="${ecran}"/><path fill="${O}" d="${socle}"/><text x="64" y="68" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="38" font-style="normal" fill="${R}" stroke="none">RK</text>`)];
const H=document.getElementById('accueil'),Z=document.createElement('div'),calme=matchMedia('(prefers-reduced-motion:reduce)');Z.className='trace';Z.ariaHidden='true';H.append(Z);
let der=null,n=0,quand=0;
const NOMS=['plume','smiley','main','ordi'],fleche=()=>{const f=NOMS[n%NOMS.length];H.style.cursor=`url(souris/${f}.png) 32 32, auto`;H.style.cursor=`image-set(url(souris/${f}.png) 1x, url(souris/${f}-2x.png) 2x) 32 32, auto`};NOMS.forEach(f=>new Image().src=`souris/${f}${devicePixelRatio>1?'-2x':''}.png`);fleche();
H.addEventListener('pointerleave',()=>der=null);H.addEventListener('click',e=>{if(e.pointerType!='mouse'&&!e.target.closest('a,button')){der=null;H.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:e.clientX,clientY:e.clientY}))}});
H.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||calme.matches)return;const b=H.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
 if(e.target.closest('a,button')){der=[x,y];return}
 if(der&&(Math.hypot(x-der[0],y-der[1])<Math.max(120,b.width*.12)||e.timeStamp-quand<450))return;der=[x,y];quand=e.timeStamp; // au plus un dessin toutes les 0,45 s

 const s=document.createElement('i'),r=Math.random()*36-18;s.innerHTML=DESSINS[n++%DESSINS.length];fleche();s.style.left=x+'px';s.style.top=y+'px';Z.append(s);if(Z.children.length>9)Z.firstChild.remove();
 s.animate([{transform:`translate(-50%,-50%) scale(0) rotate(${r-30}deg)`,easing:'cubic-bezier(.25,1.25,.4,1)'},{transform:`translate(-50%,-50%) scale(1) rotate(${r}deg)`,offset:.22},{transform:`translate(-50%,-50%) scale(.94) rotate(${r+3}deg)`,offset:.68,easing:'ease-in'},{transform:`translate(-50%,-40%) scale(0) rotate(${r+14}deg)`}],{duration:1700,fill:'both'}).onfinish=()=>s.remove()});}
