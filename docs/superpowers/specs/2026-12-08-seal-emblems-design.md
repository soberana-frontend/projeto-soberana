# Selos com marca-d'água — design curto

Data: 2026-12-08 · Status: aprovado pelo usuário ("autorizado")

**Por quê:** a faixa de selos tinha ícones pequenos e genéricos. O usuário quer emblemas que lembrem polícia e a experiência com embaixadas, sem citar clientes (confidencialidade) e nas cores claras atuais da faixa.

**Decidido com o usuário**
- Dois selos: Polícia Federal e experiência diplomática (substitui "Organismos internacionais").
- Texto centralizado, como texto normal do site, sobre um desenho grande e bem claro (marca-d'água).
- Primeira versão com o texto gravado dentro do desenho foi descartada: ficou poluída no site real.
- Cores da faixa atual (azul institucional, azul-marinho, fundo claro), dourado só em detalhe.

**Ajustes propostos por Claude e aceitos**
- Escudo diz "Autorizada pela Polícia Federal" / "Segurança privada regularizada" — um distintivo com "Polícia Federal" no centro pareceria insígnia da própria PF.
- Cards com a mesma altura (140px), borda fina e desenho em silhueta a 8% de opacidade (12% no tema escuro); uma coluna abaixo de 640px.

**Abordagens consideradas**
- Ícone pequeno + texto ao lado (atual): discreto, genérico.
- Bauhaus de cores cheias ocupando o card: forte, destoa da faixa clara — usuário preferiu os tons atuais.
- Emblema com texto dentro: testado no site, descartado por poluir.
- Marca-d'água atrás de texto centralizado (escolhido).

**Não fazer:** emblema/brasão oficial da PF ou da ONU; cores novas; nomes de clientes.

**Detalhes técnicos (decisão de Claude):** silhueta em SVG inline decorativa (`aria-hidden`), texto em HTML; cor por `var(--link)` para funcionar nos dois temas.
