// Fotos publicadas no site oficial da Termas, carregadas direto de lá (não são copiadas para este repositório).
// Uso em apresentação à própria Termas. Pedir autorização antes de qualquer uso público definitivo.
const B='https://termastresarroios.com.br/medias/WhatsApp-Image-2023-11-';
const l=(...n)=>n.map(x=>B+x+'.jpeg');
export const FOTOS={
 cabanas:{t:'Cabanas',u:'https://termastresarroios.com.br/servicos/chales/',f:l('20-at-14.32.17-2','23-at-15.07.54-1','23-at-15.07.54-2','23-at-15.07.54-3','23-at-15.07.54-4','23-at-15.07.55')},
 piscinas:{t:'Piscinas',u:'https://termastresarroios.com.br/fotos/piscina/',f:l('20-at-14.32.07','20-at-14.32.10-3','17-at-10.41.10-1','17-at-10.41.13','20-at-14.32.04-1','20-at-14.32.05','20-at-14.32.09','06-at-11.28.10-1','06-at-11.28.09-3')},
 comida:{t:'Comida',u:'https://termastresarroios.com.br/',f:l('20-at-14.32.12-1','20-at-14.32.12','23-at-15.07.57-1','23-at-15.07.57-2')},
};
// Monta a fila de fotos; as que não carregarem somem, e se todas falharem aparece o link do site oficial.
export function fila(cat){const c=FOTOS[cat];return `<div class="fila" data-fila="${cat}" tabindex="0" role="region" aria-label="Fotos reais: ${c.t}">${c.f.map((s,i)=>`<a href="${s}" target="_blank" rel="noopener"><img src="${s}" alt="${c.t} da Termas Três Arroios, foto ${i+1} do site oficial" loading="lazy" decoding="async"></a>`).join('')}</div><p class="cred">Fotos: <a href="${c.u}" target="_blank" rel="noopener">site oficial da Termas Três Arroios</a></p>`;}
addEventListener('error',e=>{const i=e.target;if(!(i instanceof HTMLImageElement))return;if(i.dataset.reserva){i.src=i.dataset.reserva;delete i.dataset.reserva;return;}
 const f=i.closest('.fila');if(!f)return;i.closest('a').remove();if(!f.querySelector('a'))f.innerHTML=`<p class="vazia">As fotos não carregaram agora. <a href="${FOTOS[f.dataset.fila].u}" target="_blank" rel="noopener">Ver no site oficial</a></p>`;},true);
