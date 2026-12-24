// Dados FICTÍCIOS do protótipo. Troque aqui quando a Termas informar os reais.
// Para usar uma foto de verdade: coloque o arquivo em img/ e preencha "fotos", ex.: fotos: ['img/ipe-1.jpg']
export const CABANAS = [
  { id:'bemtevi', nome:'Bem-te-vi', grupo:'Casal', pessoas:2, camas:'1 cama de casal', semana:220, fim:280, texto:'A menor e mais reservada, na beira do mato. Boa para um fim de semana a dois.', extras:['Varanda com rede','Frigobar'], cena:{lado:110,telhado:'#A8452E',parede:'#C98F54',seed:3}, fotos:[] },
  { id:'araucaria', nome:'Araucária', grupo:'Casal', pessoas:3, camas:'1 cama de casal e 1 de solteiro', semana:250, fim:310, texto:'De frente para o vale, com sol da manhã na varanda e uma cama extra para a criança.', extras:['Vista do vale','Geladeira'], cena:{lado:135,telhado:'#355A4A',parede:'#B87A45',seed:11}, fotos:[] },
  { id:'ipe', nome:'Ipê', grupo:'Família', pessoas:4, camas:'1 cama de casal e 1 beliche', semana:320, fim:390, texto:'Feita para casal com filhos: perto das piscinas e com espaço para a mesa do café.', extras:['Perto das piscinas','Geladeira'], cena:{lado:165,telhado:'#8C3B2A',parede:'#D3A064',seed:21}, fotos:[] },
  { id:'cedro', nome:'Cedro', grupo:'Família', pessoas:5, camas:'1 cama de casal, 1 beliche e 1 de solteiro', semana:360, fim:440, texto:'Um quarto a mais de conforto e varanda coberta para os dias de chuva.', extras:['Varanda coberta','Geladeira'], cena:{lado:190,telhado:'#4B4F52',parede:'#A9683A',seed:34}, fotos:[] },
  { id:'canela', nome:'Canela', grupo:'Grupo', pessoas:6, camas:'2 camas de casal e 1 beliche', semana:430, fim:520, texto:'Para duas famílias que viajam juntas, com churrasqueira do lado de fora.', extras:['Churrasqueira','Geladeira'], cena:{lado:215,telhado:'#A8452E',parede:'#B87A45',seed:45}, fotos:[] },
  { id:'pitangueira', nome:'Pitangueira', grupo:'Grupo', pessoas:8, camas:'2 camas de casal e 2 beliches', semana:540, fim:650, texto:'A maior cabana. Reúne a família toda em volta da mesma mesa.', extras:['Churrasqueira','Mesa para 8'], cena:{lado:245,telhado:'#355A4A',parede:'#C98F54',seed:58}, fotos:[] },
];
export const COMUNS = ['Banheiro próprio','Ar-condicionado','Wi-Fi'];
export const REGRAS = { sinal:0.5, minutosPix:30, entrada:'14h', saida:'11h', altaTemporada:[12,1,2], acrescimoAlta:0.15 };

// ---------- datas ----------
export const iso = d => d.toISOString().slice(0,10);
export const hoje = () => { const d=new Date(); return iso(new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))); };
export const soma = (s,n) => { const d=new Date(s+'T00:00:00Z'); d.setUTCDate(d.getUTCDate()+n); return iso(d); };
export const noites = (a,b) => Math.round((Date.parse(b)-Date.parse(a))/864e5);
export const semana = s => new Date(s+'T00:00:00Z').getUTCDay();
export const fmt = (s,o={day:'numeric',month:'short'}) => new Date(s+'T00:00:00Z').toLocaleDateString('pt-BR',{...o,timeZone:'UTC'}).replace('.','');
export const reais = n => Math.round(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
export const proximaSexta = () => { let d=soma(hoje(),1); while(semana(d)!==5) d=soma(d,1); return d; };

// ---------- estado (fica só neste aparelho) ----------
const CHAVE='termas-prototipo-v1';
let mem=null;
function inicial(){
  const h=hoje(), r=[];
  const n=['Marina Exemplo','Família Teste','João Modelo','Ana Amostra','Grupo Fictício','Carlos Exemplo','Lúcia Modelo','Pedro Amostra','Rosa Teste','Beto Fictício'];
  const p=[['bemtevi',-1,2],['bemtevi',5,2],['araucaria',0,3],['araucaria',9,2],['ipe',-2,2],['ipe',3,3],['cedro',0,2],['canela',2,3],['canela',10,3],['pitangueira',7,4]];
  p.forEach(([c,o,q],i)=>{ const ini=soma(h,o),fim=soma(ini,q);
    r.push({id:'T'+(1042+i),cabana:c,ini,fim,nome:n[i],pessoas:2,status:'confirmada',origem:i%3?'Site':'WhatsApp',total:precoBase(CABANAS.find(k=>k.id===c),ini,fim),limpa:false}); });
  r.push({id:'B1',cabana:'cedro',ini:soma(h,6),fim:soma(h,8),nome:'Manutenção do telhado',status:'bloqueio',origem:'Equipe',total:0});
  return {reservas:r,precos:{},visto:true};
}
function precoBase(c,a,b,precos={}){ let t=0; const p={...c,...(precos[c.id]||{})};
  for(let d=a;d<b;d=soma(d,1)){ let v=[5,6].includes(semana(d))?p.fim:p.semana; if(REGRAS.altaTemporada.includes(+d.slice(5,7))) v*=1+REGRAS.acrescimoAlta; t+=Math.round(v); } return t; }
export function estado(){ if(!mem){ try{ mem=JSON.parse(localStorage.getItem(CHAVE)); }catch{} if(!mem?.reservas) mem=inicial(); }
  mem.reservas=mem.reservas.filter(r=>!(r.status==='pendente'&&r.expira<Date.now())); return mem; }
export function salvar(){ try{ localStorage.setItem(CHAVE,JSON.stringify(mem)); }catch{} }
export function reiniciar(){ mem=inicial(); salvar(); }
export const total = (c,a,b) => precoBase(c,a,b,estado().precos);
export const conflito = (cab,a,b) => estado().reservas.find(r=>r.cabana===cab&&r.status!=='cancelada'&&r.ini<b&&r.fim>a);
export const livre = (cab,a,b) => !conflito(cab,a,b);
export function reservar(r){ if(!(r.ini<r.fim)) return {erro:'A saída precisa ser depois da entrada.'};
  if(!livre(r.cabana,r.ini,r.fim)) return {erro:'Essa cabana já está ocupada em uma dessas noites. Escolha outras datas.'};
  const nova={id:'T'+(1100+Math.floor(Math.random()*8900)),...r}; estado().reservas.push(nova); salvar(); return {reserva:nova}; }
