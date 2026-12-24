// Ilustrações originais do protótipo, desenhadas em código (SVG).
let uid=0;
const rnd=s=>()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
export const HORAS={
 dia:{ceu:['#A9D8E3','#EDF7F1'],m:['#A5CDBF','#6FAA90','#3F7F63','#235A45'],grama:['#7DB35C','#5C9647'],astro:'#FFF6CF',agua:['#6CC7C0','#2F9C95'],luz:'#DDF0F0',mata:'#1D4C3B',tronco:'#5B4030',som:.16},
 tarde:{ceu:['#F2A65A','#FBE3B0'],m:['#D9A47C','#A08263','#5F7355','#2C5140'],grama:['#94A04C','#6B843F'],astro:'#FFF0C2',agua:['#E9B77A','#3D9A92'],luz:'#FFE08A',mata:'#21483A',tronco:'#4A3227',som:.2},
 noite:{ceu:['#0D2238','#35607A'],m:['#2C5468','#1F4453','#15353F','#0D272C'],grama:['#24503F','#193C31'],astro:'#F3F1DC',agua:['#3E8D96','#17555F'],luz:'#FFD15C',mata:'#0A2320',tronco:'#1A1A18',som:.3}};
const serra=(w,h,y,a,s)=>{let d=`M0 ${h}`;for(let x=0;x<=w;x+=w/40){const v=y+Math.sin(x/w*5+s)*a+Math.sin(x/w*11+s*2.3)*a*.38;d+=`L${x.toFixed(0)} ${v.toFixed(1)}`;}return d+`L${w} ${h}Z`;};
const alt=(w,y,a,s,x)=>y+Math.sin(x/w*5+s)*a+Math.sin(x/w*11+s*2.3)*a*.38;
export function araucaria(x,y,s,cor,tr){let g=`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><path d="M-3 0L-1.6-128H1.6L3 0Z" fill="${tr}"/><g stroke="${tr}" stroke-width="2.4" fill="none">`,t='';
 [[-88,40,18],[-104,46,17],[-120,38,15]].forEach(([yy,l,u])=>{for(const k of[-1,-.55,.55,1]){g+=`<path d="M0 ${yy}Q${l*k*.7} ${yy+7} ${l*k} ${yy-u}"/>`;t+=`<ellipse cx="${l*k}" cy="${yy-u-2}" rx="13" ry="6.5"/>`;}});
 return g+`</g><g fill="${cor}">${t}<ellipse cx="0" cy="-138" rx="20" ry="7"/><ellipse cx="0" cy="-129" rx="28" ry="6"/></g></g>`;}
function arvore(x,y,s,c){return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})" fill="${c}"><rect x="-3" y="-22" width="6" height="22"/><circle cy="-40" r="22"/><circle cx="-16" cy="-30" r="15"/><circle cx="17" cy="-31" r="16"/></g>`;}
export function cabana(x,y,s,o,H,noite){const f=120,h=84,g=58,L=o.lado,p=o.parede,t=o.telhado,j=H.luz;let tab='',tl='';
 for(let i=1;i<7;i++){tab+=`<path d="M0 ${-i*12}H${f}M${f} ${-i*12}L${f+L} ${-i*11.2-12}"/>`;}
 for(let i=1;i<5;i++){const k=i/5;tl+=`<path d="M${60+(f+12-60)*k} ${-148+(70+0)*k+0}L${60+L+(72)*k} ${-160+(66)*k}"/>`;}
 let jan='';const n=Math.max(1,Math.round(L/75));for(let i=0;i<n;i++){const a=f+L*(i+.5)/n-15,q=-(a-f)/L*12;jan+=`<g transform="translate(${a} ${q})"><path d="M-3-65H33V-27H-3Z" fill="#fff" opacity=".85"/><path d="M0-62H30V-30H0Z" fill="${j}"/><path d="M15-62V-30M0-46H30" stroke="#fff" stroke-width="2.5"/></g>`;}
 return `<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cx="${(f+L)/2}" cy="6" rx="${(f+L)*.62}" ry="15" fill="#000" opacity="${H.som}"/>
 <path d="M${60+L*.62}-150V-190H${60+L*.62+20}V-146Z" fill="#7B6A5E"/>
 <path d="M${f} 0L${f+L}-12V${-h-8}L${f}${-h}Z" fill="${p}"/><path d="M${f} 0L${f+L}-12V${-h-8}L${f}${-h}Z" fill="#000" opacity=".16"/>
 <path d="M0 0H${f}V${-h}L${f/2}${-h-g}L0${-h}Z" fill="${p}"/>
 <g stroke="#000" stroke-opacity=".17" stroke-width="1.4" fill="none">${tab}</g>
 <path d="M46 0V-56H78V0Z" fill="#5A3826"/><circle cx="72" cy="-27" r="2.4" fill="#F6B81A"/><path d="M51-51H73V-34H51Z" fill="${j}"/>
 <path d="M12-58H36V-30H12ZM88-58H110V-30H88Z" fill="${j}" stroke="#fff" stroke-width="3"/><circle cx="60" cy="-104" r="11" fill="${j}" stroke="#fff" stroke-width="3"/>${jan}
 <path d="M60-148L${60+L}-160L${f+L+14}-92L${f+12}-78Z" fill="${t}"/><g stroke="#000" stroke-opacity=".16" stroke-width="2">${tl}</g>
 <path d="M60-148L-13-78L-7-70L60-133L${f+7}-70L${f+13}-78Z" fill="${t}"/><path d="M60-148L-13-78L-7-70L60-133L${f+7}-70L${f+13}-78Z" fill="#fff" opacity=".14"/>
 <path d="M-14 0H${f+6}V9H-14Z" fill="#8B5E3C"/><g fill="#6E472C"><path d="M-10-26H36V-22H-10ZM86-26H${f+4}V-22H86ZM-10-26H-6V0H-10ZM12-26H15V0H12ZM33-26H36V0H33ZM86-26H89V0H86ZM${f+1}-26H${f+4}V0H${f+1}Z"/></g>
 ${noite?`<path d="M46 9H78L112 44H12Z" fill="${j}" opacity=".18"/>`:''}</g>`;}
const vapor=(x,y,n,r)=>{let v='';for(let i=0;i<n;i++){const a=x+(i-(n-1)/2)*r;v+=`<path class="vapor" style="animation-delay:${-i*1.3}s" d="M${a} ${y}q-14-22 0-44t0-44t0-40" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".3"/>`;}return v;};
const agua=(cx,cy,rx,ry,H,id)=>{let o='';for(let i=0;i<7;i++){const a=(i*2.4)%6.28,dx=Math.cos(a)*rx*.55,dy=Math.sin(a)*ry*.55;o+=`<path d="M${cx+dx-rx*.13} ${cy+dy}q${rx*.065}-6 ${rx*.13} 0t${rx*.13} 0"/>`;}
 return `<ellipse cx="${cx}" cy="${cy+7}" rx="${rx+20}" ry="${ry+13}" fill="#A9A79C"/><ellipse cx="${cx}" cy="${cy}" rx="${rx+20}" ry="${ry+13}" fill="#D6D4C8"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#a${id})"/><g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round">${o}</g>`;};
function base(w,h,hora,seed,horiz=.52,nuvens=[[.14,.14,1],[.5,.09,.7],[.9,.24,.8]]){const H=HORAS[hora],id=++uid,r=rnd(seed*97+7);let s=`<defs><linearGradient id="c${id}" x2="0" y2="1"><stop stop-color="${H.ceu[0]}"/><stop offset="1" stop-color="${H.ceu[1]}"/></linearGradient><linearGradient id="a${id}" x2="0" y2="1"><stop stop-color="${H.agua[0]}"/><stop offset="1" stop-color="${H.agua[1]}"/></linearGradient><linearGradient id="g${id}" x2="0" y2="1"><stop stop-color="${H.grama[0]}"/><stop offset="1" stop-color="${H.grama[1]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#c${id})"/>`;
 if(hora==='noite')for(let i=0;i<70;i++)s+=`<circle cx="${(r()*w).toFixed(0)}" cy="${(r()*h*.42).toFixed(0)}" r="${(r()*1.5+.5).toFixed(1)}" fill="#fff" opacity="${(r()*.7+.2).toFixed(2)}"/>`;
 s+=`<circle cx="${w*.74}" cy="${h*(hora==='tarde'?.34:.17)}" r="${h*.055}" fill="${H.astro}"/>`;
 if(hora==='dia')for(const[x,y,k]of nuvens)s+=`<g transform="translate(${w*x} ${h*y}) scale(${k*h/600})" fill="#fff" opacity=".8"><ellipse rx="70" ry="15"/><ellipse cx="-18" cy="-13" rx="32" ry="18"/><ellipse cx="22" cy="-9" rx="26" ry="14"/></g>`;
 H.m.forEach((c,i)=>{const y=h*(horiz-.2+i*.072),a=h*(.055-.007*i);s+=`<path d="${serra(w,h,y,a,seed+i*1.9)}" fill="${c}"/>`;if(i>=2)for(let k=0;k<w/70;k++){const x=r()*w;s+=araucaria(x,alt(w,y,a,seed+i*1.9,x)+6,(h/600)*(i===2?.3:.45)*(.8+r()*.4),H.m[Math.min(3,i+1)],H.m[3]);}});
 return {s,H,id,r};}
const svg=(w,h,c,t)=>`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${t}">${c}</svg>`;
export function heroi(hora){const w=1600,h=900,b=base(w,h,hora,4,.61,[[.92,.2,1],[.86,.07,.6]]),{H,id}=b;let s=b.s;
 s+=`<path d="M0 520Q400 470 800 500T1600 490V900H0Z" fill="url(#g${id})"/>`;
 const rio=`fill="none" stroke="url(#a${id})" stroke-linecap="round"`;
 s+=`<g ${rio}><path d="M330 488Q420 545 560 575T720 690" stroke-width="15"/><path d="M822 494Q768 560 812 610T800 700" stroke-width="17"/><path d="M1290 486Q1220 550 1050 580T885 690" stroke-width="15"/></g>`;
 s+=araucaria(150,610,1.45,H.mata,H.tronco)+araucaria(1500,600,1.9,H.mata,H.tronco)+araucaria(1130,520,1.05,H.mata,H.tronco)+araucaria(455,520,1,H.mata,H.tronco);
 s+=cabana(560,552,.62,{lado:120,telhado:'#355A4A',parede:'#B87A45'},H,hora==='noite')+cabana(880,545,.6,{lado:165,telhado:'#4B4F52',parede:'#C98F54'},H,hora==='noite');
 s+=cabana(185,660,1.05,{lado:170,telhado:'#A8452E',parede:'#C98F54'},H,hora==='noite')+cabana(1180,655,1,{lado:160,telhado:'#A8452E',parede:'#D3A064'},H,hora==='noite');
 s+=agua(800,755,345,82,H,id)+vapor(800,745,7,84);
 s+=arvore(60,800,1.5,H.mata)+arvore(1560,810,1.7,H.mata);
 return svg(w,h,s,'Ilustração do vale com cabanas, araucárias e três arroios que descem até uma piscina termal');}
export function externa(o,hora='dia'){const b=base(800,560,hora,o.seed,.5),{H,id}=b,larg=120+o.lado,k=Math.min(1.5,470/larg);
 let s=b.s+`<path d="M0 385Q220 350 430 372T800 352V560H0Z" fill="url(#g${id})"/><path d="M${400-larg*k/2+48*k} 470Q360 520 300 560H470Q440 520 ${400-larg*k/2+78*k} 470Z" fill="#D9C79E" opacity=".75"/>`;
 s+=araucaria(o.seed%2?95:720,440,1.75,H.mata,H.tronco)+araucaria(o.seed%2?735:60,400,1.15,H.mata,H.tronco)+cabana(400-larg*k/2,470,k,o,H,hora==='noite')+arvore(o.seed%2?760:40,520,1.3,H.mata);
 return svg(800,560,s,'Ilustração da cabana vista de fora');}
export function interna(o,pessoas){const id=++uid,H=HORAS.dia;let s=`<rect width="800" height="560" fill="#E3BE8B"/><g stroke="#B98A54" stroke-width="2" opacity=".6">`;for(let y=38;y<400;y+=38)s+=`<path d="M0 ${y}H800"/>`;
 s+=`</g><path d="M0 400H800V560H0Z" fill="#9A6638"/><g stroke="#7C4E29" stroke-width="2">`;for(let i=-6;i<15;i++)s+=`<path d="M${400+(i-4)*62} 400L${400+(i-4)*120} 560"/>`;s+=`</g>`;
 s+=`<svg x="300" y="80" width="200" height="150" viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice">${base(800,560,'dia',o.seed,.6).s}</svg><path d="M300 80H500V230H300ZM400 80V230M300 155H500" fill="none" stroke="#fff" stroke-width="9"/><path d="M272 66H318Q322 160 288 246H272ZM528 66H482Q478 160 512 246H528Z" fill="${o.telhado}"/><path d="M260 60H540V68H260Z" fill="#5A3826"/>`;
 s+=`<rect x="590" y="60" width="140" height="42" rx="7" fill="#fff"/><path d="M602 90H718" stroke="#BFCFCB" stroke-width="4"/>`;
 s+=`<ellipse cx="410" cy="500" rx="190" ry="34" fill="${o.telhado}" opacity=".55"/>`;
 s+=`<path d="M40 270H60V460H40ZM300 330H316V460H300Z" fill="#5A3826"/><path d="M46 285H70V400H46Z" fill="#7B4C2E"/><path d="M58 372H306V430H58Z" fill="#fff"/><path d="M140 366H308V436H140Z" fill="#2F9C95"/><path d="M140 384H308M140 408H308" stroke="#F6B81A" stroke-width="7"/><rect x="66" y="348" width="66" height="30" rx="11" fill="#F2F7F5"/>`;
 if(pessoas>3)s+=`<g fill="#5A3826"><path d="M560 190H572V470H560ZM752 190H764V470H752ZM560 292H764V304H560ZM560 432H764V444H560Z"/></g><path d="M572 266H752V292H572ZM572 406H752V432H572Z" fill="#fff"/><path d="M632 262H752V294H632ZM632 402H752V434H632Z" fill="#355A4A"/><rect x="576" y="250" width="50" height="21" rx="8" fill="#F2F7F5"/><rect x="576" y="390" width="50" height="21" rx="8" fill="#F2F7F5"/><path d="M730 304V432M712 304V432M712 335H730M712 366H730M712 397H730" stroke="#7B4C2E" stroke-width="5"/>`;
 else s+=`<path d="M590 370H750V384H590ZM602 384H612V470H602ZM728 384H738V470H728Z" fill="#5A3826"/><path d="M650 338H684V370H650Z" fill="#fff"/><path d="M684 345q14 8 0 18" fill="none" stroke="#fff" stroke-width="5"/><path d="M706 330L722 330L726 370H702Z" fill="#2F9C95"/><path d="M714 330Q700 300 690 306M714 330Q716 292 726 292M714 330Q732 308 742 314" stroke="#3F7F63" stroke-width="5" fill="none"/>`;
 s+=`<path d="M200 0V50" stroke="#5A3826" stroke-width="4"/><path d="M172 78L186 48H214L228 78Z" fill="#F6B81A"/>`;return svg(800,560,s,'Ilustração do interior da cabana');}
export function piscina(hora='tarde'){const b=base(800,560,hora,17,.46),{H,id}=b;let s=b.s+`<path d="M0 340Q300 315 800 335V560H0Z" fill="url(#g${id})"/>`+araucaria(90,390,1.6,H.mata,H.tronco)+araucaria(735,380,1.35,H.mata,H.tronco)+cabana(470,372,.6,{lado:150,telhado:'#A8452E',parede:'#C98F54'},H);
 s+=agua(390,455,300,72,H,id)+vapor(390,440,6,80);
 for(const[x,y,c]of[[300,440,'#F6B81A'],[500,470,'#A8452E']])s+=`<ellipse cx="${x}" cy="${y}" rx="32" ry="13" fill="none" stroke="${c}" stroke-width="12"/><ellipse cx="${x}" cy="${y}" rx="32" ry="13" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="16 26"/>`;
 return svg(800,560,s,'Ilustração de piscina termal ao entardecer');}
export function trilha(){const b=base(800,560,'dia',29,.42),{H,id,r}=b;let s=b.s+`<path d="M0 300Q400 270 800 300V560H0Z" fill="url(#g${id})"/><path d="M405 288Q330 330 440 370T300 560H560Q470 460 500 385T418 288Z" fill="#D9C79E"/>`;
 for(const[x,y,k]of[[300,320,.8],[520,325,.9],[210,370,1.25],[610,380,1.35],[90,470,2.2],[715,480,2.3]])s+=araucaria(x,y,k,H.mata,H.tronco);
 for(const[x,y,k]of[[160,400,.8],[668,420,.9],[30,540,1.5],[780,545,1.4]])s+=arvore(x,y,k,'#3F7F63');return svg(800,560,s,'Ilustração de trilha entre araucárias');}
export function mesa(){let s=`<rect width="800" height="560" fill="#2C5140"/><g stroke="#23443A" stroke-width="3">`;for(let x=0;x<800;x+=50)s+=`<path d="M${x} 0V380"/>`;
 s+=`</g>`;for(const x of[180,400,620])s+=`<path d="M${x} 0V90" stroke="#10271F" stroke-width="4"/><path d="M${x-42} 128Q${x-36} 88 ${x} 88T${x+42} 128Z" fill="#F6B81A"/><path d="M${x-42} 128H${x+42}L${x+110} 380H${x-110}Z" fill="#FFE08A" opacity=".13"/>`;
 s+=`<path d="M0 370H800V560H0Z" fill="#B87A45"/><path d="M0 370H800V386H0Z" fill="#D3A064"/><path d="M0 440H800M0 505H800" stroke="#96602F" stroke-width="3"/>`;
 s+=`<path d="M300 300H500V385Q500 410 470 410H330Q300 410 300 385Z" fill="#33383A"/><ellipse cx="400" cy="300" rx="100" ry="20" fill="#4A5053"/><ellipse cx="400" cy="300" rx="86" ry="14" fill="#F6B81A"/><path d="M300 325H270V350H300M500 325H530V350H500" fill="none" stroke="#33383A" stroke-width="11"/>`+vapor(400,280,3,50);
 s+=`<path d="M80 372H240Q232 432 160 432T80 372Z" fill="#fff"/><g fill="#6FAA4A"><circle cx="112" cy="366" r="22"/><circle cx="150" cy="356" r="26"/><circle cx="196" cy="364" r="24"/></g><g fill="#C5402C"><circle cx="132" cy="358" r="10"/><circle cx="180" cy="352" r="11"/><circle cx="212" cy="366" r="8"/></g>`;
 s+=`<ellipse cx="650" cy="420" rx="100" ry="25" fill="#fff"/><g fill="#C98F54"><rect x="586" y="378" width="120" height="38" rx="19"/></g><path d="M612 382l9 28M640 380l9 32M668 382l9 28" stroke="#8B5E3C" stroke-width="5"/>`;
 return svg(800,560,s,'Ilustração de mesa posta com comida caseira');}
export const marca=(c='currentColor',a='#F6B81A')=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5L58 27H6Z" fill="${a}"/><g fill="none" stroke="${c}" stroke-width="5.2" stroke-linecap="round"><path d="M14 34q9 0 9 9t9 9"/><path d="M32 33v17"/><path d="M50 34q-9 0-9 9t-9 9"/><path d="M8 58q6-6 12 0t12 0t12 0t12 0"/></g></svg>`;
