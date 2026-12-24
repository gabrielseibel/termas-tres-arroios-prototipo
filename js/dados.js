// Protótipo. Os TIPOS seguem o que o site oficial e hóspedes descrevem.
// Preços, quantidade de unidades e reservas são FICTÍCIOS.
export const TIPOS = [
  { id:'casal', nome:'Cabana para casal', curto:'Casal', pessoas:2, modelo:'Madeira', camas:'1 cama de casal', semana:240, fim:300,
    frase:'Madeira escura, varanda no gramado e silêncio.', texto:'A cabana de madeira com o telhado até quase o chão. Você abre a porta e já está no gramado, com o morro coberto de mata ao fundo.',
    fotos:['casal','noite1','piscina'] },
  { id:'filhos', nome:'Cabana casal com filhos', curto:'Filhos', pessoas:4, modelo:'Madeira', camas:'1 cama de casal e 2 de solteiro', semana:320, fim:390,
    frase:'Espaço para as crianças e gramado na porta.', texto:'O mesmo jeito das cabanas de madeira, com camas para as crianças. O gramado na frente vira quintal.',
    fotos:['casal2','noite1','piscina'] },
  { id:'familia', nome:'Chalé com sacada', curto:'Sacada', pessoas:6, modelo:'Tijolo', camas:'2 camas de casal e 2 de solteiro', semana:460, fim:560,
    frase:'Dois pisos, varanda embaixo e sacada em cima.', texto:'Chalé de tijolo à vista para a família maior: varanda coberta no térreo e sacada no piso de cima, entre os plátanos.',
    fotos:['tijolo','noite2','piscina'] },
];
export const UNIDADES = [['casal',3],['filhos',3],['familia',2]].flatMap(([t,n])=>[...Array(n)].map((_,i)=>({id:t+(i+1),tipo:t,nome:TIPOS.find(x=>x.id===t).curto+' '+(i+1)})));
export const COMUNS = ['Banheiro próprio','Ar-condicionado','Wi-Fi','Geladeira'];
export const REGRAS = { sinal:0.5, minutosPix:30, entrada:'14h', saida:'11h', altaTemporada:[12,1,2], acrescimoAlta:0.15 };

export const iso = d => d.toISOString().slice(0,10);
export const hoje = () => { const d=new Date(); return iso(new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))); };
export const soma = (s,n) => { const d=new Date(s+'T00:00:00Z'); d.setUTCDate(d.getUTCDate()+n); return iso(d); };
export const noites = (a,b) => Math.round((Date.parse(b)-Date.parse(a))/864e5);
export const semana = s => new Date(s+'T00:00:00Z').getUTCDay();
export const fmt = (s,o={day:'numeric',month:'short'}) => new Date(s+'T00:00:00Z').toLocaleDateString('pt-BR',{...o,timeZone:'UTC'}).replace('.','');
export const reais = n => Math.round(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
export const proximo = (dia,de=soma(hoje(),1)) => { let d=de; while(semana(d)!==dia) d=soma(d,1); return d; };

const CHAVE='termas-prototipo-v2';
let mem=null;
export const tipo = id => TIPOS.find(t=>t.id===id);
export const unidade = id => UNIDADES.find(u=>u.id===id);
function precoBase(t,a,b,precos={}){ let s=0; const p={...t,...(precos[t.id]||{})};
  for(let d=a;d<b;d=soma(d,1)){ let v=[5,6].includes(semana(d))?p.fim:p.semana; if(REGRAS.altaTemporada.includes(+d.slice(5,7))) v*=1+REGRAS.acrescimoAlta; s+=Math.round(v); } return s; }
function inicial(){ const h=hoje(), r=[];
  const n=['Marina Exemplo','Família Teste','João Modelo','Ana Amostra','Grupo Fictício','Carlos Exemplo','Lúcia Modelo','Pedro Amostra','Rosa Teste','Beto Fictício','Ivo Exemplo'];
  [['casal1',-1,2],['casal1',4,3],['casal2',0,3],['casal3',7,3],['filhos1',-2,2],['filhos1',2,4],['filhos2',0,2],['filhos3',3,3],['familia1',-1,4],['familia1',8,3],['familia2',5,2]]
  .forEach(([u,o,q],i)=>{ const ini=soma(h,o),fim=soma(ini,q),t=tipo(unidade(u).tipo); r.push({id:'T'+(1042+i),unidade:u,ini,fim,nome:n[i],pessoas:2,status:'confirmada',origem:i%3?'Site':'WhatsApp',total:precoBase(t,ini,fim)}); });
  r.push({id:'B1',unidade:'filhos2',ini:soma(h,8),fim:soma(h,10),nome:'Manutenção do telhado',status:'bloqueio',origem:'Equipe',total:0});
  return {reservas:r,precos:{}}; }
export function estado(){ if(!mem){ try{ mem=JSON.parse(localStorage.getItem(CHAVE)); }catch{} if(!mem?.reservas) mem=inicial(); } return mem; }
export function salvar(){ try{ localStorage.setItem(CHAVE,JSON.stringify(mem)); }catch{} }
export function reiniciar(){ mem=inicial(); salvar(); }
export const total = (t,a,b) => precoBase(t,a,b,estado().precos);
export const livre = (u,a,b) => !estado().reservas.some(r=>r.unidade===u&&r.status!=='cancelada'&&r.ini<b&&r.fim>a);
export const vagas = (t,a,b) => UNIDADES.filter(u=>u.tipo===t&&livre(u.id,a,b));
export function reservar(r){ if(!(r.ini<r.fim)) return {erro:'A saída precisa ser depois da entrada.'};
  if(!livre(r.unidade,r.ini,r.fim)) return {erro:'Essa cabana já está ocupada em uma dessas noites. Escolha outras datas.'};
  const nova={id:'T'+(2000+Math.floor(Math.random()*7999)),...r}; estado().reservas.push(nova); salvar(); return {reserva:nova}; }
