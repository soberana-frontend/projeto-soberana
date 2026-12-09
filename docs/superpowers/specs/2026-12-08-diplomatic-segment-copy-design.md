# Segmento diplomático e ajustes de texto — design curto

Data: 2026-12-08 · Status: aprovado pelo usuário ("pode aplicar")

**Por quê:** o topo e os selos falam em missões diplomáticas, mas "Para quem atuamos" não tinha esse segmento. A Soberana atende embaixadas (confirmado pelo usuário) e não pode citar clientes.

**Decidido**
- Novo segmento "Representações diplomáticas", com página própria no mesmo modelo dos outros, ícone de pórtico e nota de confidencialidade. Sem nomes de clientes.
- "Sob medida" só no convite final; título dos segmentos "Cada ambiente, com seus próprios riscos"; card "Plano feito a partir do seu risco" (slug mantido para não quebrar links).
- Equipe: "Vigilantes formados, supervisionados e identificados" + item de formação e reciclagem homologadas pela PF (exigência legal). Nenhum dado novo inventado.

**Decisões de Claude**
- Segmentos vêm do banco e não há tela no painel para eles: o seed passa a criar os segmentos que faltarem (comparando pelo título), sem alterar ou apagar os existentes. O conteúdo reserva do site também ganha o segmento.
- Grade: 2 colunas de 640px a 1279px (2 x 2), 4 lado a lado a partir de 1280px.

**Abordagens consideradas para o banco:** migração com INSERT (roda sozinha no deploy, mas mistura dado com estrutura); seed que completa o que falta (escolhida); juntar no frontend independente da API (duas fontes de verdade).
