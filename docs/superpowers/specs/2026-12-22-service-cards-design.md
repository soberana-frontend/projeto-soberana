# Cards de serviços com foto e orçamento de limpeza — design curto

Data: 2026-12-22 · Status: aprovado pelo usuário ("pode atualizar tudo no projeto")

**Por quê:** os cards mostravam quase todos o mesmo escudo (os nomes de ícone do banco não batiam com os do site) e pareciam simples demais. O usuário quer um card de acordo com cada serviço, com visual moderno.

**Decidido com o usuário**
- Foto da internet em cada card, como marca-d'água sob o azul institucional, em tom claro.
- Todo card mostra uma pessoa; o de Limpeza, alguém limpando um lugar sofisticado.
- Novo serviço: Limpeza, prestado pelo CNPJ da Soberana, com página própria de orçamento.

**Abordagens consideradas**
- Só corrigir os ícones: rápido, continuava simples.
- Cena ilustrada por serviço: clara, mas pouco séria; os concorrentes pesquisados usam fotos.
- Foto (escolhida): próxima do mercado e fácil de trocar por fotos próprias.

**Decisões de Claude**
- Com mouse, a foto ganha cor e aparecem os tópicos; no toque, "Pedir orçamento" fica sempre visível.
- Lista simples no celular, no lugar do carrossel 3D.
- Dados de cada serviço em `features/services/service-catalog.ts`; o card é casado pela primeira palavra do título que vem da API.
- As respostas de local, área e frequência entram no texto da mensagem: nenhuma mudança no banco.

**A confirmar pela empresa**
- Tópicos dos cards (ex.: "CFTV e câmeras IP", "Comunicação em tempo real").
- Limpeza no mesmo CNPJ da vigilância: a Polícia Federal informa que não aceita atividades mistas no objeto social de empresas de segurança. Validar com o jurídico antes de publicar.

**Fotos (Unsplash, licença gratuita; não mostram a equipe da Soberana)**
Recortadas; brasão, monograma e logotipos de terceiros foram desfocados.
- Vigilância: https://unsplash.com/photos/of_16rbJYLM
- Portaria: https://unsplash.com/photos/qKkp5tFMpfQ
- Monitoramento: https://unsplash.com/photos/D4jB19C9Eg8
- Escolta: https://unsplash.com/photos/C_4ksw3VrSs
- Eventos: https://unsplash.com/photos/4vJFvrv87VY
- Segurança pessoal: https://unsplash.com/photos/cfXGUVmN2uk
- Limpeza: https://unsplash.com/photos/CVcIMnH_7so
