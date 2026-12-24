import * as D from '../js/dados.js';
import {fila} from '../js/fotos.js';
import {INFO} from './lugar.js';
const $=s=>document.querySelector(s),palco=$('#palco'),visor=$('#visor'),voo=$('#voo'),foto=$('#aerea img'),pinos=$('#pinos'),folha=$('#folha'),dica=$('#dica');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,G=Math.PI/180,{reais,soma,hoje,fmt,noites}=D;
const L={
 madeira:{nome:'Varanda da cabana',frase:'Gramado, piscinas e morro verde na sua frente.',tipos:['casal','filhos'],noite:true,fotos:'cabanas',som:'mata'},
 sacada:{nome:'Sacada do chalé',frase:'O jardim dos chalés visto do piso de cima.',tipos:['familia'],noite:false,fotos:'cabanas',som:'mata'},
 piscina:{nome:'Dentro da piscina',frase:'Água termal até os ombros.',tipos:['casal','filhos','familia'],noite:true,fotos:'piscinas',som:'agua'},
};
const desde=ts=>Math.min(...ts.map(t=>{const x=D.tipo(t);return D.estado().precos[t]?.semana??x.semana;}));
const TEM_NOITE=false;
let andou=0,ox=0,oy=0,modo='mapa',aqui=null,noite=false,yaw=0,pitch=0,fov=70,fovAlvo=70,vy=0,vp=0,tocou=false,t0=0,vapor=0;
const b={ini:D.proximo(5),pessoas:2};b.fim=soma(b.ini,2);

/* ---------- visor 360 em WebGL (um retângulo e um shader) ---------- */
const gl=visor.getContext('webgl2',{antialias:false,powerPreference:'low-power'});
let prog,U={},tex,maxT=4096;
function iniciaGL(){ if(!gl)return; maxT=gl.getParameter(gl.MAX_TEXTURE_SIZE);
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x;};
 prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,`#version 300 es
 in vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}`));
 gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;in vec2 q;out vec4 o;uniform sampler2D T;uniform vec4 c;uniform float a,t,v;
 float h(vec2 x){return fract(sin(dot(x,vec2(12.98,78.23)))*43758.5);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){float k=tan(c.z*.5);vec3 d=normalize(vec3(q.x*k*a,1.,q.y*k));float s=sin(c.y),r=cos(c.y);d=vec3(d.x,d.y*r-d.z*s,d.y*s+d.z*r);s=sin(c.x);r=cos(c.x);d=vec3(d.x*r+d.y*s,-d.x*s+d.y*r,d.z);
 float y=atan(d.x,d.y),p=asin(clamp(d.z,-1.,1.));vec2 u=vec2(.5+y/6.2831853,.5-p/3.14159265);
 vec3 e=textureLod(T,u,0.).rgb;
 if(v>0.){vec2 g=vec2(y*5.,p*7.-t*.22);float m=n(g+vec2(t*.05,0.))*.55+n(g*2.3-vec2(t*.09,0.))*.3+n(g*5.)*.15;m=smoothstep(.42,.95,m)*smoothstep(-.42,-.06,p)*(1.-smoothstep(.02,.42,p));e=mix(e,vec3(.93,.96,1.),m*v);}
 o=vec4(e,1.);}`));
 gl.linkProgram(prog);gl.useProgram(prog);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const u of ['c','a','t','v'])U[u]=gl.getUniformLocation(prog,u);tex=null; }
try{iniciaGL();}catch(e){console.error(e);}
visor.addEventListener('webglcontextlost',e=>e.preventDefault());visor.addEventListener('webglcontextrestored',()=>{iniciaGL();if(aqui)cena(aqui).then(poe);});
const cache=new Map();
const arq=n=>`p_${n}${noite&&L[n].noite?'_noite':''}.webp`;
function cena(n){const a=arq(n);if(!cache.has(a)){const i=new Image();i.src=a;const p=i.decode().then(()=>i);p.catch(()=>cache.delete(a));if(cache.size>2)cache.delete(cache.keys().next().value);cache.set(a,p);}return cache.get(a);}
function poe(i){ if(!gl)return; let f=i;if(i.width>maxT){f=document.createElement('canvas');f.width=maxT;f.height=maxT/2;f.getContext('2d').drawImage(i,0,0,f.width,f.height);}
 if(tex)gl.deleteTexture(tex);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,f); }

/* ---------- projeções ---------- */
const mede=()=>[palco.clientWidth,palco.clientHeight];
const sub=(a,c)=>[a[0]-c[0],a[1]-c[1],a[2]-c[2]],dot=(a,c)=>a[0]*c[0]+a[1]*c[1]+a[2]*c[2],cruz=(a,c)=>[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],nor=a=>{const l=Math.hypot(...a);return a.map(x=>x/l);};
const AF=nor(sub(INFO.aerea.a,INFO.aerea.p)),AR=nor(cruz(AF,[0,0,1])),AU=cruz(AR,AF),TF=Math.tan(INFO.vf*G/2);
function noMapa(p){const [w,h]=mede(),H=Math.max(h,w*9/16),d=sub(p,INFO.aerea.p),z=dot(d,AF);return [w/2+px+dot(d,AR)/z/TF*H/2,h/2-dot(d,AU)/z/TF*H/2];}
function noVisor(p){const [w,h]=mede(),d=sub(p,INFO.vistas[aqui].p),y=Math.atan2(d[0],d[1])-yaw,l=Math.hypot(d[0],d[1]),X=l*Math.sin(y),Y=l*Math.cos(y),c=Math.cos(pitch),s=Math.sin(pitch),z=Y*c+d[2]*s,v=-Y*s+d[2]*c;if(z<.1)return null;const k=h/2/Math.tan(fov/2);return [w/2+X/z*k,h/2-v/z*k];}
const poePino=(e,q)=>{const [w,h]=mede(),ok=q&&q[0]>-60&&q[0]<w+60&&q[1]>40&&q[1]<h+40;e.style.visibility=ok?'visible':'hidden';if(ok){e.style.transform=`translate(${q[0].toFixed(1)}px,${(q[1]-44).toFixed(1)}px)`;const s=e.firstElementChild,m=s.offsetWidth/2+8;s.style.marginLeft=`${Math.max(m-q[0],0)-Math.max(q[0]+m-w,0)}px`;}};
const P=INFO.lugares;
function montaPinos(){pinos.innerHTML='';const add=(p,t,x,f,c)=>{const e=document.createElement('button');e.className='pino '+c;const s=document.createElement('span');s.textContent=t;if(x){const m=document.createElement('small');m.textContent=x;s.append(m);}e.append(s);e.onclick=()=>{if(andou<9)f();};e._p=p;pinos.append(e);};
 if(modo==='mapa'){add(P.piscina,'Entrar na piscina','sete piscinas termais',()=>ir('piscina'),'ir');add(P.madeira,'Cabana de madeira',`desde ${reais(desde(['casal','filhos']))}`,()=>ir('madeira'),'ir');add(P.sacada,'Chalé com sacada',`desde ${reais(desde(['familia']))}`,()=>ir('sacada'),'ir');add(P.restaurante,'Restaurante','',()=>sobre('comida'),'menor');add(P.coberta,'Piscina coberta','',()=>sobre('coberta'),'menor');}
 if(modo==='dentro'){if(aqui!=='piscina')add(P.piscina,'Entrar na piscina','',()=>troca('piscina'),'ir');if(aqui!=='madeira')add(P.madeira,'Cabanas de madeira','',()=>troca('madeira'),'ir');if(aqui!=='sacada')add(P.sacada,'Chalés com sacada','',()=>troca('sacada'),'ir');add(P.restaurante,'Restaurante','',()=>sobre('comida'),'menor');add(P.coberta,'Piscina coberta','',()=>sobre('coberta'),'menor');}
 mexePinos();}
function mexePinos(){const usados=[],w=mede()[0];for(const e of pinos.children){let q=modo==='mapa'?noMapa(e._p):noVisor(e._p);if(q){const s=e._t??=[e.firstElementChild.offsetWidth,e.firstElementChild.offsetHeight],c=Math.max(s[0]/2+8,Math.min(w-s[0]/2-8,q[0])),r=[c-s[0]/2-4,q[1]-s[1]-32,c+s[0]/2+4,q[1]+8];if(usados.some(u=>r[0]<u[2]&&r[2]>u[0]&&r[1]<u[3]&&r[3]>u[1]))q=null;else if(q[0]>-60&&q[0]<w+60)usados.push(r);}poePino(e,q);}}

/* ---------- modos ---------- */
const muda=m=>{modo=m;palco.dataset.modo=m;$('#bGiro').hidden=!(m==='dentro'&&'DeviceOrientationEvent'in window&&matchMedia('(pointer:coarse)').matches);$('#bNoite').hidden=!TEM_NOITE||m==='voo'||(m==='dentro'&&!L[aqui].noite);montaPinos();};
let tD;const avisa=(t,ms=0)=>{dica.textContent=t;clearTimeout(tD);if(ms)tD=setTimeout(()=>dica.textContent='',ms);};
const fonteAerea=()=>{foto.src=`aer_${noite?'noite':'dia'}.webp`;};
let px=0;const limite=()=>{const [w,h]=mede();return Math.max(0,(Math.max(h*16/9,w)-w)/2);};
function pan(x){const m=limite();px=Math.max(-m,Math.min(m,x));const [w,h]=mede(),H=Math.max(h,w*9/16),W=H*16/9;Object.assign(foto.style,{width:W+'px',height:H+'px',left:(w-W)/2+'px',top:(h-H)/2+'px',transform:`translateX(${px}px)`});mexePinos();}
const centra=()=>new Promise(ok=>{const a=px,t0=performance.now();if(!a||calmo){pan(0);return ok();}(function f(t){const k=Math.min(1,(t-t0)/320);pan(a*(1-k*k*(3-2*k)));k<1?requestAnimationFrame(f):ok();})(t0);});
const aponta=n=>{const v=INFO.vistas[n],d=sub(v.a,v.p);yaw=Math.atan2(d[0],d[1]);pitch=Math.asin(d[2]/Math.hypot(...d));};
const confortavel=()=>(innerWidth>innerHeight?62:74)*G;
let vez=0;
async function ir(n,semVoo){const m=++vez;if(!gl){abreFotos(L[n].fotos);return;}aqui=n;const c=cena(n);c.catch(()=>{});
 if(modo==='mapa'&&!semVoo)await centra();if(!semVoo&&!calmo&&!noite){muda('voo');voo.src=`voo_${n}.mp4`;voo.currentTime=0;try{await voo.play();await new Promise((ok,no)=>{const f=setTimeout(ok,6000);voo.onended=()=>{clearTimeout(f);ok();};voo.onerror=no;});}catch{}}
 if(m!==vez)return;avisa('Chegando…');let i;try{i=await c;}catch{avisa('Não foi possível carregar esta vista. Toque de novo.',4000);aqui=null;muda('mapa');return;}if(m!==vez)return;
 poe(i);aponta(n);const [w,h]=mede(),a=w/h;fov=semVoo||a<=.5625?INFO.vf*G:2*Math.atan(TF*.5625/a);fovAlvo=confortavel();vy=vp=0;tocou=false;t0=performance.now();vapor=n==='piscina'?(noite?.62:.26):0;zeraGiro();
 if(location.hash.slice(1)!==n)history.replaceState(null,'','#'+n);avisa('Arraste para olhar em volta');muda('dentro');barra();liga();ambiente();}
const troca=n=>{visor.style.opacity=0;setTimeout(()=>ir(n,true).finally(()=>visor.style.opacity=''),260);};
function volta(){vez++;aqui=null;avisa('');desligaGiro();history.replaceState(null,'',location.pathname);muda('mapa');ambiente();}
function barra(){const l=L[aqui],v=desde(l.tipos);$('#barra').innerHTML=`<div class="lin"><div><h2>${l.nome}</h2><p>${l.frase}</p></div><p class="pr">desde<b>${reais(v)}</b>por noite</p></div><div class="bts"><button class="bt" data-a="volta">Mapa</button><button class="bt" data-a="fotos">Fotos reais</button><button class="bt ouro" data-a="datas">Quero ficar aqui</button></div>`;}

/* ---------- laço de desenho ---------- */
let rodando=false,ant=0;
function liga(){if(!rodando){rodando=true;ant=performance.now();requestAnimationFrame(quadro);}}
function quadro(t){if(modo!=='dentro'||document.hidden){rodando=false;return;}const dt=Math.min(.05,(t-ant)/1000);ant=t;
 if(!arr.size){yaw+=vy*dt;pitch+=vp*dt;const f=Math.exp(-dt*3.2);vy*=f;vp*=f;if(!tocou&&!giro.on&&!calmo)yaw+=Math.sin(Math.min(1,(t-t0)/1500)*Math.PI/2)*.045*dt;}
 if(giro.on&&giro.y!=null){let d=giro.y+giro.o-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*14);pitch+=(giro.p-pitch)*Math.min(1,dt*14);}
 pitch=Math.max(-1.35,Math.min(1.35,pitch));fov+=(fovAlvo-fov)*Math.min(1,dt*2.6);
 const dpr=Math.min(devicePixelRatio||1,2),[w,h]=mede(),W=Math.round(w*dpr),H=Math.round(h*dpr);if(visor.width!==W||visor.height!==H){visor.width=W;visor.height=H;}
 gl.viewport(0,0,W,H);gl.uniform4f(U.c,yaw,pitch,fov,0);gl.uniform1f(U.a,W/H);gl.uniform1f(U.t,calmo?0:(t/1000)%1000);gl.uniform1f(U.v,vapor);gl.drawArrays(gl.TRIANGLES,0,3);mexePinos();requestAnimationFrame(quadro);}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&modo==='dentro')liga();ambiente();});

/* ---------- toque, mouse, teclado ---------- */
const arr=new Map();let dist=0;
const usou=()=>{if(!tocou){tocou=true;avisa('');}};
const desce=e=>{andou=0;ox=e.clientX;oy=e.clientY;if(modo!=='dentro')return;arr.set(e.pointerId,[e.clientX,e.clientY,e.timeStamp]);vy=vp=0;dist=0;usou();};visor.addEventListener('pointerdown',desce);pinos.addEventListener('pointerdown',desce);
addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')andou=Math.max(andou,Math.hypot(e.clientX-ox,e.clientY-oy));const a=arr.get(e.pointerId);if(!a)return;const x=e.clientX-a[0],y=e.clientY-a[1],dt=Math.max(8,e.timeStamp-a[2])/1000;arr.set(e.pointerId,[e.clientX,e.clientY,e.timeStamp]);
 if(arr.size===2){const [p,q]=[...arr.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(dist)fovAlvo=fov=Math.max(32*G,Math.min(92*G,fov*dist/d));dist=d;return;}
 const k=2*Math.tan(fov/2)/mede()[1];yaw-=x*k;if(giro.on)giro.o-=x*k;else pitch+=y*k;vy=vy*.6-x*k/dt*.4;vp=vp*.6+y*k/dt*.4;});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{const a=arr.get(e.pointerId);arr.delete(e.pointerId);dist=0;if(a&&e.timeStamp-a[2]>90)vy=vp=0;});
visor.addEventListener('wheel',e=>{e.preventDefault();fovAlvo=Math.max(32*G,Math.min(92*G,fovAlvo*(1+e.deltaY*.001)));usou();},{passive:false});
visor.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(k){e.preventDefault();vy+=k[0]*.9;vp+=k[1]*.7;usou();}if(e.key==='Escape')volta();});

/* ---------- giroscópio: o celular vira uma janela ---------- */
const giro={on:false,y:null,p:0,o:0,ini:true};
function sente(e){if(e.beta==null)return;const a=e.alpha*G,b_=e.beta*G,g=e.gamma*G,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b_),sb=Math.sin(b_),cg=Math.cos(g),sg=Math.sin(g);
 const x=-(ca*sg+sa*sb*cg),y=-(sa*sg-ca*sb*cg),z=-(cb*cg);giro.y=Math.atan2(x,y);giro.p=Math.asin(Math.max(-1,Math.min(1,z)));if(giro.ini){giro.o=yaw-giro.y;giro.ini=false;avisa('Gire o corpo com o celular',3500);}}
const zeraGiro=()=>{giro.ini=true;};
function desligaGiro(){giro.on=false;removeEventListener('deviceorientation',sente);$('#bGiro').setAttribute('aria-pressed','false');}
$('#bGiro').onclick=async()=>{if(giro.on)return desligaGiro();try{if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')return avisa('Sem permissão. Arraste para olhar.',3500);}catch{return avisa('Sem permissão. Arraste para olhar.',3500);}
 giro.on=true;giro.y=null;giro.ini=true;usou();addEventListener('deviceorientation',sente);$('#bGiro').setAttribute('aria-pressed','true');setTimeout(()=>{if(giro.on&&giro.y==null){desligaGiro();avisa('Este aparelho não tem o sensor.',3500);}},1500);};

/* ---------- dia e noite ---------- */
$('#bNoite').onclick=async()=>{noite=!noite;const e=$('#bNoite');e.setAttribute('aria-pressed',noite);fonteAerea();ambiente();if(modo!=='dentro')return;const n=aqui;visor.style.opacity=0;try{const i=await cena(n);if(aqui===n){poe(i);vapor=n==='piscina'?(noite?.62:.26):0;}}catch{noite=!noite;e.setAttribute('aria-pressed',noite);avisa('Não foi possível carregar a noite.',3000);}visor.style.opacity='';liga();};

/* ---------- som ambiente gerado no aparelho ---------- */
let ac,mestre,nosAgua,som=false,tP;
function ambiente(){if(!ac)return;const v=som&&!document.hidden?1:0,t=ac.currentTime;mestre.gain.setTargetAtTime(v*.5,t,.4);nosAgua.gain.setTargetAtTime(aqui&&L[aqui].som==='agua'?.5:.07,t,.6);}
function pia(){clearTimeout(tP);if(!som)return;if(!document.hidden){const t=ac.currentTime+.05,o=ac.createOscillator(),g=ac.createGain(),p=ac.createStereoPanner();p.pan.value=Math.random()*1.6-.8;g.gain.value=0;o.connect(g).connect(p).connect(mestre);
 if(noite){o.type='triangle';o.frequency.value=4300+Math.random()*250;for(let i=0;i<7;i++){g.gain.setValueAtTime(0,t+i*.06);g.gain.linearRampToValueAtTime(.05,t+i*.06+.012);g.gain.linearRampToValueAtTime(0,t+i*.06+.04);}o.start(t);o.stop(t+.5);}
 else{const f=1900+Math.random()*1700,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++){const s=t+i*.15;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*(1.15+Math.random()*.4),s+.05);o.frequency.exponentialRampToValueAtTime(f*.9,s+.11);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.12,s+.02);g.gain.linearRampToValueAtTime(0,s+.12);}o.start(t);o.stop(t+n*.15+.1);}}
 tP=setTimeout(pia,noite?500+Math.random()*700:700+Math.random()*2600);}
$('#bSom').onclick=()=>{som=!som;$('#bSom').setAttribute('aria-pressed',som);if(!ac){ac=new (window.AudioContext||webkitAudioContext)();mestre=ac.createGain();mestre.gain.value=0;mestre.connect(ac.destination);const n=ac.sampleRate*4,bu=ac.createBuffer(1,n,ac.sampleRate),d=bu.getChannelData(0);let u=0;for(let i=0;i<n;i++){u=(u+.03*(Math.random()*2-1))/1.03;d[i]=u*4*(.75+.25*Math.sin(i/n*Math.PI*6));}const s=ac.createBufferSource();s.buffer=bu;s.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=650;f.Q.value=.5;nosAgua=ac.createGain();nosAgua.gain.value=.07;s.connect(f).connect(nosAgua).connect(mestre);s.start();}ac.resume();ambiente();pia();};

/* ---------- folhas: fotos reais, informações e datas ---------- */
const abre=h=>{folha.innerHTML=`<button class="x" data-a="fecha">Fechar</button>${h}`;if(!folha.open)folha.showModal();folha.scrollTop=0;};
const abreFotos=c=>abre(`<h2>Fotos reais</h2>${fila(c)}`);
const sobre=q=>abre(q==='comida'?`<h2>Restaurante</h2><p>Comida caseira, com buffet, churrasco e lanches.</p>${fila('comida')}`:`<h2>Piscina coberta</h2><p>Três das sete piscinas são cobertas, para os dias de frio ou de chuva.</p>${fila('piscinas')}`);
function datas(){const ts=L[aqui].tipos,op=ts.map(D.tipo);abre(`<h2>Quando você vem?</h2><form id="fd"><label>Entrada<input type="date" name="ini" min="${hoje()}" value="${b.ini}" required></label><label>Saída<input type="date" name="fim" min="${soma(hoje(),1)}" value="${b.fim}" required></label><label class="l">Cabana<select name="t">${op.map(t=>`<option value="${t.id}">${t.nome}, até ${t.pessoas} pessoas</option>`).join('')}</select></label><label class="l">Pessoas<select name="p">${[1,2,3,4,5,6].map(n=>`<option ${n===b.pessoas?'selected':''}>${n}</option>`).join('')}</select></label><div class="l" id="res" aria-live="polite"></div></form><p class="cred">Preços e reservas fictícios. Nada é cobrado.</p>`);conta();}
function conta(){const f=$('#fd');if(!f)return;const e=f.elements,r=$('#res'),t=D.tipo(e.t.value),i=e.ini.value,z=e.fim.value,p=+e.p.value;Object.assign(b,{ini:i,fim:z,pessoas:p});
 if(!i||!z||i>=z)return r.innerHTML='<p class="erro">A saída precisa ser depois da entrada.</p>';if(i<hoje())return r.innerHTML='<p class="erro">Escolha uma data a partir de hoje.</p>';if(noites(i,z)>30)return r.innerHTML='<p class="erro">Escolha até 30 noites.</p>';if(p>t.pessoas)return r.innerHTML=`<p class="erro">Esta cabana recebe até ${t.pessoas} pessoas.</p>`;
 const v=D.vagas(t.id,i,z).length;if(!v)return r.innerHTML='<p class="erro">Lotado nessas datas. Tente outras.</p>';const n=noites(i,z);
 r.innerHTML=`<p class="tot">${reais(D.total(t,i,z))}<small>${n} ${n===1?'noite':'noites'}, de ${fmt(i)} a ${fmt(z)}. ${v===1?'Resta 1.':v+' livres.'}</small></p><a class="bt ouro" style="width:100%;margin-top:12px" href="../#/reservar/${t.id}/${i}/${z}/${p}">Continuar a reserva</a>`;}
folha.addEventListener('input',e=>{const f=e.target.form;if(e.target.name==='ini'&&f.elements.fim.value<=e.target.value&&e.target.value)f.elements.fim.value=soma(e.target.value,1);conta();});
folha.addEventListener('submit',e=>e.preventDefault());folha.addEventListener('click',e=>{if(e.target===folha)folha.close();});
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a==='volta')volta();if(a==='fotos')abreFotos(L[aqui].fotos);if(a==='datas')datas();if(a==='fecha')folha.close();});

addEventListener('resize',()=>{fovAlvo=confortavel();pan(px);});
document.fonts?.ready.then(montaPinos);
/* arrastar o mapa de lado */
let mp=null,vx=0;const aer=$('#aerea');
const pega=e=>{if(modo!=='mapa')return;mp=[e.clientX,px,e.timeStamp];vx=0;};pinos.addEventListener('pointerdown',pega);aer.addEventListener('pointerdown',e=>{desce(e);pega(e);});
addEventListener('pointermove',e=>{if(!mp)return;const n=mp[1]+e.clientX-mp[0],o=px;pan(n);vx=vx*.6+(px-o)*.4;});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{if(!mp)return;mp=null;(function f(){if(mp||Math.abs(vx)<.3||modo!=='mapa')return;pan(px+vx);vx*=.94;requestAnimationFrame(f);})();});
fonteAerea();muda('mapa');pan(0);const h=location.hash.slice(1);if(L[h])ir(h,true);
addEventListener('hashchange',()=>{const n=location.hash.slice(1);if(L[n]&&n!==aqui)ir(n,true);else if(!n&&aqui)volta();});
window.__v2={get e(){return{modo,aqui,yaw,pitch,fov,noite}}};
