# Protótipo: reserva de cabanas

Estudo **não oficial** para apresentar à Termas Três Arroios uma plataforma de reserva online.
Cabanas, preços, hóspedes e pagamentos são **fictícios**. A marca e as imagens em 3D foram criadas para este estudo, inspiradas nas cabanas do local.

- Cliente: busca por data, página da cabana, calendário, pagamento simulado e confirmação.
- Equipe: calendário, reserva manual, bloqueio, chegadas, preços e números.
- Proposta: comparação e calculadora.

Os dados ficam no navegador de quem testa. Não há servidor, coleta de dados nem cobrança.

## Rodar no computador

`python3 -m http.server` e abrir `http://localhost:8000`.

## Trocar pelos dados reais

Edite `js/dados.js`. Para usar fotos, salve cada uma em `img/` como `nome-800.webp` e `nome-1440.webp` e use o `nome` no campo `fotos`.

Fontes: Sansita e Asap (licença OFL, em `fontes/LICENSE.txt`).

## Versão 2 (`v2/`)

Experiência imersiva: mapa aéreo, voo até a cabana e vista em 360° com toque, giroscópio e som. O cenário em 3D foi montado a partir da planta visível em imagem de satélite e de fotos públicas do local. Abre em `/v2/`.

## Fotos reais

`js/fotos.js` aponta para fotos hospedadas no site oficial da Termas. Elas não são copiadas para cá e precisam de autorização antes de um uso definitivo.
