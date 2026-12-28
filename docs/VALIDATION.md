# Verificação do plano atual

Atualização em 01/11/2026 a partir dos dados fornecidos pelo mantenedor.

## Conteúdo

- 31 dias registrados, 10 cidades, 33 locais e 7 hospedagens (5 confirmadas, 2 propostas ainda sem nome). Limites confirmados: 29/12/2026 a 28/01/2027; programação parcial preservada.
- Seis voos do bilhete confirmados para os quatro viajantes: QR7251, QR774, QR892, QR809, QR785, QR4834. Horários locais e durações conferidos entre Brasil, Doha, China e Japão.
- Conexões calculadas: GRU 9h35, DOH 4h25 na ida; DOH 45 minutos e GRU 1h45 na volta. Trocas de terminal em GRU 2→3 e 3→2.
- Beijing Daxing (PKX), Haneda (HND) e Narita (NRT) são aeroportos distintos. Economy, 2 volumes por passageiro, peso desconhecido. Operação LATAM nos trechos domésticos.
- Recibo integral, número de passageiro frequente e códigos tarifários não armazenados.
- Pan Pacific Beijing: 5 noites, de 31/12/2026 a 05/01/2027; check-in a partir das 15h e checkout até 12h, fuso Asia/Shanghai. Endereço/telefone da reserva correspondem ao [site oficial](https://www.panpacific.com/zh/hotels-and-resorts/pp-beijing/the-hotel.html), usado para nome e endereço em chinês.
- Hotel associado somente às cinco noites; 05/01 tem checkout sem pernoite presumido. Transfer de Daxing não definido; continuação confirmada por voo 3U8894 para Chengdu em 05/01, PEK T2 11h40 → CTU T1 14h40. Valores, política financeira e contato privado excluídos.
- Dia 18/01: voo MU521 Shanghai Pudong → Narita e pernoite confirmado no Ueno Woo Hotel, dois quartos Double Room, sem refeições. Check-in 15h–21h; checkout até 11h de 19/01. Endereço/telefone conferidos no [site do hotel](https://ueno-woo-hotel.mydirectstay.com/contact-us.html). Nome da hóspede, valores e dados de pagamento não publicados.
- Dia 19/01: Joetsu Shinkansen e início de resort reservado.
- Purpose Resort Echigo-Yuzawa Kura confirmado de 19 a 21/01: duas noites, apartamento de dois quartos, quatro camas, sem refeições. Check-in 15h até meia-noite (fim preservado nas notas porque atravessa o dia); checkout até 10h. Endereço local conferido em https://www.purposeresort.com/echigoyuzawa/.
- Hotel Regina Kawaguchiko confirmado de 21 a 23/01: duas noites, quarto quádruplo com vista para o Fuji, não fumantes; café da manhã para quatro em 22 e 23/01, 7h–10h. Check-in 15h–20h; checkout 7h–11h. Comprovantes privados lidos localmente; PDFs, códigos, hóspedes e valores não incorporados.
- Dias 20–23 registrados; retorno a Tokyo em 23/01 com Monterey Hanzomon confirmado e transporte a definir. Compromissos de 23 e 24 preservados sem inventar detalhes. Passeios na região do Fuji pendentes.
- Estação de Tokyo e horário do trem de 19/01 e programação dos dias sem registro permanecem desconhecidos.
- Nenhum horário de demonstração, hotel fictício, retorno presumido ou alternativa antiga entra no conteúdo publicado.
- A fixture anterior fica isolada em `tests/fixtures/` e não é importada pela aplicação.

## Verificações

Resultado local: 94 testes Vitest e 44 testes Playwright aprovados, além de lint, validação e build. Fallback web exercitado em Chromium e WebKit, na mesma janela, com iPadOS e standalone simulados. URLs nativas AMap/Baidu, detecção de iOS/iPadOS, fallback de 1,5 s, cancelamento ao ocultar/sair, cliques repetidos/modificados e preservação do Apple Maps cobertos por testes. Standalone simulado não equivale a instalação na Tela de Início; handoff para apps nativos em iPhone físico continua pendente.

Lint e TypeScript strict; YAML, schemas e referências; Vitest com fixture completa e plano parcial; build e auditoria de assets locais. Os testes de conteúdo verificam a diferença entre limite geral e data de um dia registrado, reserva confirmada sem nome e local de embarque desconhecido sem perder a validação de IDs reais.

Playwright em Chromium e WebKit com viewport de iPhone: navegação por todos os dias/cidades registrados, detalhes de voo/trem/hotel, endereços japonês e chinês, busca local, ausência de dependências externas, reabertura sem rede, recuperação de entradas/caches, atualização interrompida, atualização explícita e rollback. A suíte verifica os dados dos voos e conexões em modo offline, além do resort sem nome e a cópia desabilitada quando não há nome/endereço real.

## Calendário

Visão mensal em Viagem com alternância para lista; 31 datas dentro dos limites gerais e 31 dias registrados, sem lacunas de datas após o registro das hospedagens de 24–26/01; passeios continuam parciais. Os meses são mostrados juntos em ordem cronológica; a seleção inicial prioriza o mês com mais dias da viagem. Sem duplicação de dados ou mudanças nas reservas.

Cobertura: virada de ano, alinhamento dos dias da semana, fevereiro bissexto, limites gerais nulos, seleção persistida na URL, resumo de lacunas sem links inválidos, voo planejado junto a hotel confirmado, noites em trânsito, troca de mês, navegação para os detalhes, reabertura offline em subpasta e ausência de overflow em 320 px. Inspeção visual em desktop e mobile; abreviações e legenda mantêm os nomes legíveis em telas estreitas. Chromium e WebKit simulados, sem teste em iPhone físico.

## Posts

Menu com seis destinos, galeria por pasta/categoria, opção Todos, contagem, categoria vazia, nome acessível derivado do arquivo e visualizador em tela cheia sobre a galeria. Dez categorias criadas para países/cidades; três prints enviados pelo mantenedor estão em `data/posts/Japão`. Nenhuma imagem demonstrativa foi inserida no conteúdo operacional.

Pipeline de build com Sharp para JPG/JPEG/PNG/WebP: orientação, compressão WebP, largura máxima 1600 px sem recorte/ampliação, remoção de metadados na cópia publicada, nomes de assets por hash e validação do catálogo antes da UI. Originais ficam fora do bundle e permanecem no Git. Orçamentos separados: aplicação 2 MB; galeria 30 MB; imagem otimizada 1,9 MB; origem 20 MB.

Vitest cobre ordenação/categorias vazias, legendas, deduplicação, redução sem recorte, metadados, troca de URL ao substituir uma imagem, formatos inválidos/corrompidos e validação de URLs/IDs. E2E Chromium/WebKit cobre filtro, retorno ao filtro ou Todos, ampliação, URL inválida, reabertura offline de imagens nunca visitadas, recuperação de cache de imagem, 320 px e atualização interrompida/ativação explícita/rollback entre o catálogo operacional e o catálogo isolado de teste. Imagens demonstrativas existem somente em `.qa-builds/`, nunca em `data/` ou no `dist/` publicado. Inspeção visual desktop/mobile aprovada. Upload pelo GitHub documentado em `data/posts/README.md`; sem backend de upload ou dependência do Instagram.

## Visualizador de Posts

Miniaturas sem legendas visuais, filtro por categoria/Todos e visualizador nativo `dialog` em tela cheia. Não abre página específica nem altera a URL. A imagem fica inteira, sem recorte, com fechar, contador e setas discretos. Swipe e teclado percorrem os prints do filtro, sem navegação circular.

Fechar ou Escape retorna o foco à miniatura e preserva a rolagem/categoria. O diálogo bloqueia a interação com os menus ao fundo e restaura a rolagem do documento ao fechar. Tab percorre os controles do visualizador; ao desativar uma seta na extremidade, o foco permanece em um controle habilitado para conservar a navegação pelo teclado. Rotas antigas `/posts/imagem/:id` redirecionam para a galeria, preservando o filtro quando presente.

E2E cobre dimensões de tela cheia, foco/Tab/Escape, restauração de rolagem, URL inalterada, singletons, filtros, swipe, botões, teclado, limites, eventos verticais/curtos/cancelados/multitoque, guarda de zoom da página, abertura e navegação offline e largura de 320 px. Toques e zoom são simulados no DOM em Chromium/WebKit; não comprovam gesto físico ou pinça no PWA instalado em iPhone. Validação manual no aparelho continua pendente.

## Regressão de upload

A publicação dos primeiros prints foi bloqueada por testes que presumiam galeria operacional vazia. Os testes agora derivam categorias, quantidade, IDs e assets dos arquivos enviados, sem exigir zero imagens ou categorias específicas vazias. A cobertura verifica também abertura de imagem real, preservação do catálogo durante instalação interrompida e retorno ao catálogo correto após rollback. Novos uploads não exigem editar testes.

## Limites

Não foi realizado teste em iPhone físico. A instalação Home Screen, abertura no iOS real em modo avião, clipboard e comportamento dos aplicativos externos de mapas devem ser verificados nos quatro aparelhos conforme README. URLs de busca não comprovam o endereço exato de um estabelecimento; o resort não gera mapa enquanto seus dados não forem registrados.

Perda total de armazenamento da origem pelo WebKit exige rede para reinstalar. A redundância cobre a perda de uma entrada ou cache enquanto alguma cópia do conteúdo essencial permanece.

## Regressão de atualização WebKit
A inspeção de atualização encontrou entradas ausentes em gravações individuais do cache. A instalação passou a usar lotes atômicos `Cache.addAll`, URLs com versão e releitura completa das duas cópias antes de oferecer o worker. O teste continua exigindo interrupção, reabertura offline, atualização e rollback; não foi removido ou dispensado.

## Estado da publicação

Repositório público novamente por solicitação do mantenedor. GitHub Pages reativado com build por GitHub Actions; `deploy.yml` publica a `main` após aprovação do job de validação.

## Exclusão de indexação — 31/10/2026

HTML com meta robots noindex e arquivo robots.txt local; regra para a raiz do domínio fornecida em docs/robots-domain-root.txt. O build confere a presença dessas instruções. Robots na subpasta do Pages não controla rastreamento; configuração da raiz depende do site raiz. Não é controle de acesso nem garantia de exclusão de bots/índices existentes.

## Mapa de Viagem — 31/10/2026

Base geográfica local Natural Earth; 11 referências urbanas WGS84 com fontes Wikidata, independentes dos links de navegação e locais de embarque. Pontos derivados dos dias/extremos de transportes; linhas só dos transportes não cancelados. Datas compartilhadas com calendário, datas completas e programação parcial preservada, hospedagem e status vindos do conteúdo validado. Testes cobrem atualização dos dias, conexões sem dia-base, exclusão de cancelados, projeção/rótulos, navegação data/calendário, lacunas, trânsito, todo o percurso e reabertura offline em subpasta/320 px, sem rede externa essencial. Não testado em iPhone físico.

## Calendário reunido — 31/10/2026

Dezembro/2026 e janeiro/2027 aparecem juntos em ordem cronológica, sem alternância mensal. Todos os 31 dias da viagem permanecem selecionáveis; datas completas e programação parcial preservada. Semanas completas fora do período são omitidas, com alinhamento dos dias da semana preservado. A seleção continua na URL e no mapa. Verificação E2E inclui os dois títulos/31 datas, resumo, trânsito, lacunas e reabertura offline/320 px.

## TripAdvisor — 31/10/2026

Links de atrações conferidos no TripAdvisor para os oito destinos CN/JP, incluindo Yuzawa-machi em Niigata. URLs HTTPS opcionais validadas no conteúdo; sem carregamento externo até o clique. E2E percorre todos os links cadastrados e confere destino, abertura em nova aba e disponibilidade do link após reabrir offline.

## Reserva de Shanghai — 31/10/2026

Novotel Shanghai Atlantis confirmado de 14 a 18/01, associado somente aos quatro pernoites de 14–17/01. Dia 18 mantém Ueno Woo Hotel em Tokyo. Junior Suite com vista para o Huangpu e happy hour para duas pessoas 17h30–20h registrados como benefício, sem atividade diária automática. Endereço chinês, telefone e horários gerais conferidos na [Accor](https://all.accor.com/hotel/3019/index.en.shtml); condições específicas da reserva não fornecidas. Coordenadas mantidas desconhecidas, mapas por nome/endereço. Links Booking com identificadores de sessão não publicados.

## Alteração do roteiro em 01/11/2026

Xi’an removido do conteúdo operacional, incluindo hotel, locais e trens. Beijing confirmado por cinco noites (31/12–05/01); voo Beijing–Chengdu de 05/01 agora confirmado: 3U8894, PEK T2 11h40 → CTU T1 14h40. Chengdu 05–08/01, Chongqing 08–11/01, Zhangjiajie 11–14/01 e Shanghai 14–18/01. Dia extra de Chongqing flexível; Dazu/Wulong opcionais. Calendário, mapa e telas derivam dos mesmos dados.

Verificações desta alteração: lint, validação de conteúdo, 95 testes unitários e build aprovados; 46 testes E2E Chromium/WebKit aprovados, incluindo subpasta, reabertura offline, recuperação de cache, atualização explícita e rollback. WebKit com perfil iPhone é emulação; não houve teste em iPhone físico. Perda total do armazenamento exige nova preparação com internet.

## Hospedagem de Chengdu

Kaiman Top Floor High Altitude Hotel (Taikoo Li Branch), confirmado em 05–08/01/2027. Associado às noites de 05, 06 e 07/01; checkout em 08/01 mantém hospedagem pendente em Chongqing. Endereço e horários gerais (14h/12h) conferidos na [Traveloka](https://www.traveloka.com/en-en/hotel/china/kaiman-top-floor-high-altitude-hotel-taikoo-li-branch-9000005950175); endereço também na Trip.com. Nome chinês, telefone e coordenadas não validados. Data de cancelamento publicada a pedido explícito da família, sem presumir horário ou fuso. Sem parâmetros de sessão, valores ou códigos privados.

Voo doméstico confirmado em 05/01/2027: Sichuan Airlines 3U8894, Beijing Capital (PEK) T2 11h40 → Chengdu Shuangliu (CTU) T1 14h40, Asia/Shanghai, 3 horas, quatro viajantes. Comprovante recomenda antecedência de 3 horas (08h40 no aeroporto); checkout antecipado e transfer ainda sem horário. Despachada: 20 kg por pessoa, sem quantidade de volumes informada; mão: 1 volume até 8 kg. Franquia em notas para não presumir peso por volume. PDF, PNR, bilhetes e dados pessoais não publicados.

## Zhangjiajie — 02/11/2026

Confirmação privada consultada: Wyndham ZhangJiajie Wulingyuan Hotel, 11–14/01/2027, três noites em dois quartos Cozy Queen Room, café da manhã para quatro em 12–14/01. Endereço local, telefone e horários 14h/12h transcritos do comprovante. Associação somente às noites 11, 12 e 13; dia 14 mantém hotel de Shanghai. Nenhum PDF, nome de hóspede, código, PIN ou valor publicado. Coordenadas desconhecidas mantidas nulas.

Dia 11: trem cedo, depósito a confirmar, Tianmen com acesso de inverno a reconfirmar, 72 Qilou e check-in noturno estimado. Dia 12: Yuanjiajie e Tianzi. Dia 13: Glass Bridge/Grand Canyon e Golden Whip Stream opcional, condicionado a tempo, gelo e últimos ônibus. Sem reservas de trem, motoristas, ingressos ou guarda-volumes; horários são planejamento. Fontes de planejamento: [acesso a Tianmen](https://www.tianmenmount.com/news/yin-tian-men-shan-suo-dao-zheng-ti-sheng-ji-gai-zao-shi-gong-zi-2026-nian-10-yue?lang=en), [circuitos do parque](https://www.discoverzhangjiajie.org/en/guidebook/routes/index.html) e [ponte/cânion](https://visitzhangjiajie.com/experiences/glass-bridge-bungee.html).

Verificação desta atualização: lint, validação de conteúdo, 95 testes unitários e build aprovados. E2E completo: 45/46 aprovados; o teste WebKit de instalação interrompida/atualização/rollback teve timeout na aquisição inicial do controlador SW e passou na repetição isolada (1 teste). Subpasta, reabertura offline, recuperação de cache e ambos os países verificados. Não houve alteração de SW/cache nem teste em iPhone físico. Perda total de armazenamento continua exigindo rede para reinstalar.

## Echigo-Yuzawa e Fujikawaguchiko — 02/11/2026

Comprovantes privados confirmam Purpose Resort Echigo-Yuzawa Kura em 19–21/01 e Hotel Regina Kawaguchiko em 21–23/01, duas noites cada. Datas de checkout não geram noite extra: Yuzawa nas noites de 19 e 20; Regina nas noites de 21 e 22. Dias 20–23 adicionados; dia 23 tem base Tokyo e hospedagem pendente. Os compromissos informados de 23 e 24 não receberam atividades ou horários inventados. Deslocamentos de 21 e 23 constam como atividades planejadas, sem modal, ligação direta ou bilhete presumido. Coordenada urbana de Fujikawaguchiko separada dos endereços de navegação; coordenadas dos hotéis mantidas nulas.

Lint, validação, 96 testes unitários e build aprovados. E2E: 42/46 passaram na execução completa; quatro falhas eram expectativas antigas de resort sem nome/checkout e foram corrigidas. Os quatro testes afetados passaram na repetição em Chromium e WebKit, incluindo todos os dias/cidades offline, dados do Regina, endereços locais e hospedagem pendente. Calendário, mapa, subpasta, recuperação de cache, atualização e rollback passaram na execução completa. WebKit com perfil iPhone é emulação; sem teste em iPhone físico. Perda total do armazenamento exige reinstalação com internet. Sem alteração no SW ou publicação nesta atualização.

## Tokyo / Monterey Hanzomon — 02/11/2026

Dois comprovantes privados confirmam dois quartos de 23 a 27/01/2027, quatro noites: Hollywood Twin com duas camas de solteiro e Queen Double de 18 m² com cama queen de 160 cm. Café da manhã para quatro em 24–27/01, sem horário informado. Check-in após 15h, checkout antes de 11h; cancelamento gratuito antes de 20/01 às 23h59 no fuso Asia/Tokyo. Quartos próximos são solicitação sem garantia. Nome japonês, endereço e telefone transcritos dos comprovantes; códigos, PDFs, hóspedes e valores excluídos do conteúdo público.

Hotel associado somente às noites 23, 24, 25 e 26. Dia 27 mantém pernoite em trânsito, com café da manhã e checkout do Monterey antes do voo de Narita. Tokyo tem duas estadias separadas, explicitadas nas notas da cidade. Todos os 31 dias têm registro, mantendo itineraryCoverage parcial porque atividades e transportes ainda não estão completos. Compromissos de 23 e 24 sem detalhes inventados; passeios de 25 e 26 e transfer para Narita pendentes. Regressões de lacunas passam a usar cópias sintéticas do conteúdo, sem depender de ausência de reservas no plano real.

Validação local desta alteração: lint, conteúdo, 99 testes unitários, build e 46 E2E Chromium/WebKit aprovados. Reabertura offline em subpasta percorreu todos os dias e cidades, incluindo endereço local e check-in/checkout do Monterey. Calendário e mapa conferem hospedagem em 24/01; regressões sintéticas continuam cobrindo lacunas. Sem alteração de SW/cache nem teste em iPhone físico. Perda total do armazenamento exige nova preparação com internet.

## Hospedagens de Chongqing — 02/11/2026

Comprovantes privados: SEYA Jiefangbei Flagship confirmado em 08–10/01/2027 (o nome do arquivo indica 2026, mas as datas internas confirmam 2027), suíte para quatro com café para duas pessoas, horários 14h/12h. Ji Hotel na Kaicheng Avenue 518 confirmado em 10–11/01, suíte familiar com capacidade anunciada de quatro e limite de três adultos; cadastro/idades a conferir no documento privado. Sem refeições; horários 04h/14h conforme comprovante, com ressalva para reconfirmar o check-in incomum. Nomes locais, endereços e telefones transcritos; coordenadas mantidas nulas. SEYA associado somente às noites 08 e 09; Ji somente à noite 10; dia 11 mantém Wyndham. Imagem da família diferencia saída 5 do metrô (615 m/9 min) e acesso ferroviário (310 m/5 min), sem inferir linha ou conexões. Dia 10 inclui checkout e mudança; dia 11 parte do Ji. PDFs, nomes dos hóspedes, códigos, PINs e valores fora do repositório e bundle.

Verificações: lint, conteúdo, 99 testes unitários e build aprovados. E2E: 44 passaram na execução completa; duas falhas correspondiam ao teste que pressupunha hotel sem nome. Após adaptar esse teste ao conteúdo atual, ambos os projetos passaram na repetição dirigida. Subpasta, offline, recuperação e atualização/rollback aprovados. Sem teste em iPhone físico; perda total de armazenamento requer rede para reinstalar.

## Revisão do roteiro chinês — 14/11/2026

Atualizados os 19 dias de 31/12/2026 a 18/01/2027, `places.yaml`, `trains.yaml` e `trip.yaml` (versão 2026-11-14), README e expectativas do teste do plano atual. São 31 dias, 11 cidades e 55 locais; países e limites gerais preservados, com `itineraryCoverage: partial`. Nenhuma mudança de componentes, CSS, rotas, schemas, dependências, SW ou política de cache. `transfers.yaml` permanece vazio: logística e buffers usam atividades já suportadas.

Beijing: Palace Museum/Jingshan condicionados a quatro reservas nominais e calendário de Ano-Novo; troca Templo do Céu/Cidade Proibida entre 01 e 03/01 se necessário. Mutianyu principal em 02/01, reserva meteorológica em 04/01; Qianmen/Dashilar como único bairro histórico e Summer Palace flexível. Chengdu: chegada leve em Taikoo Li/IFS/Chunxi Road, pandas em 06/01, Kuanzhai/Taikoo Li com Sanxingdui opcional que substitui a tarde; Dujiangyan principal em 07/01, com sistema de irrigação, Erwang opcional, Zhongshuge, centro antigo e Nanqiao. Horários aproximados de Zhongshuge/Nanqiao permanecem nas notas para preservar a sequência de atividades sem atribuir horários fictícios aos trens. Leshan substitui o dia inteiro. Jinsha excluído.

Chongqing: museu, Liziba e Eling sujeitos ao clima em 09/01, jantar dos 15 anos do Henrique e nenhuma atividade rígida após 19h; Dazu opcional substitui o roteiro urbano. 10/01 concentra guarda de malas, checkout e mudança SEYA → Ji, sem Wulong. Zhangjiajie: Tianmen opcional depende da chegada real, bagagem, ingresso, clima e operação; 72 Qilou opcional antes do transfer final a Wulingyuan. Yuanjiajie/Tianzi prioritários em 12/01, Golden Whip curto como alternativa por mau tempo. Grand Canyon/Glass Bridge em 13/01 com B/B1 a confirmar; sem Golden Whip no mesmo dia. Furong opcional substitui Grand Canyon ou exige noite adicional e revisão das reservas.

Shanghai: cidade antiga/Yuyuan, shengjianbao e Bund/East Nanjing Road em 15/01, People’s Square Museum alternativo. Xintiandi/Huaihai Road/HAUS NOWHERE em 16/01, The Louis como único bloco adicional opcional; sem cadastrar todos os extras descartados como passeios obrigatórios. Refeições flexíveis, sem reserva inventada. Disney em 17/01 `undecided`, condicionado ao calendário oficial; Zhujiajiao ou Museum East/Pudong são alternativas de dia inteiro. 18/01 sem passeio, preservando saída de Shanghai e janela de check-in do Ueno Woo em Tokyo. Quatro decisões abertas no formato existente (`undecided`, opções `optional`, `alternativeId` nos dias).

Comparação semântica com o estado anterior confirmou preservação integral de `hotels.yaml`, `flights.yaml`, de todas as atividades `confirmed` e dos hotéis associados às noites. Buffers explícitos nos dias 31/12, 05/01, 08/01, 11/01, 14/01 e 18/01. PEK T2 11h40 → CTU T1 14h40 e recomendação de chegada às 08h40 preservados. Nos dois trens intermunicipais chineses existentes, número, horários, estações e locais dos endpoints continuam nulos; preferências ficam apenas nas notas. Não foi inventado um terceiro trem intermunicipal: Zhangjiajie–Shanghai permanece voo planejado. Ida/volta de Dujiangyan constam como atividades planejadas sem número ou horário de trem.

Referências oficiais consultadas: [Palace Museum](https://ticket.dpm.org.cn/subject_booking/), [Panda Base](https://www.panda.org.cn/en/service/ticket/), [12306, antecedência de venda](https://help.12306.cn/cms/answer/h5/001531826595438842083440b580b2e0), [Sanxingdui](https://www.sxd.cn/en), [aviso de fechamento do Jinsha](https://www.jinshasitemuseum.com/site-75/info/4720), [Three Gorges Museum](https://www.3gmuseum.cn/), [The Louis e reservas](https://english.shanghai.gov.cn/en-SpecialtyShoppingAreas/20260211/d78a464bfebd459ab73823d01662eb20.html) e [HAUS NOWHERE Shanghai](https://www.gentlemonster.com/au/en/stores/detail/779149670609076624). O calendário de Disneyland não pôde ser recuperado nesta consulta; nenhuma abertura de janeiro de 2027 foi presumida. Datas de venda e horários de operação informados são referências a reconfirmar, não confirmação para 2027. Links são voluntários; nenhum fetch em runtime, coordenada inventada ou imagem externa.

Pendências humanas: emitir trens e voos planejados, confirmar estações/terminais/horários, transfers e guarda de malas; obter quatro ingressos nominais, conferir calendário de Ano-Novo e inverno; decidir alternativas conforme clima e disposição; confirmar horários e unidades dos estabelecimentos, luzes de Nanqiao e último trem; escolher/reservar jantar de aniversário. Documentos privados continuam fora do conteúdo público.

Validação final: `npm ci`, `npm run format`, `npm run validate:content`, `npm run lint`, `npm test` (97/97), `npm run build` e `npm run test:e2e` (46/46 em Chromium/WebKit) concluídos. `git diff --check` sem erros. Duas expectativas antigas dos testes foram atualizadas: ausência de alternativas e Disney sempre opcional; a cobertura agora verifica decisões abertas e Disney `undecided`. A primeira execução E2E teve 23 falhas de inicialização por Chromium não instalado na versão exigida; após `npx playwright install chromium` (WebKit também instalado), a suíte completa foi repetida e passou. Nenhuma falha funcional remanescente. Build auditado com todos os dias, China/Japão, ícones e SW locais, cerca de 1092 KiB incluindo galeria, dentro dos limites. Avisos não bloqueantes do Vite sobre chunk eager acima de 500 kB e anotações de dependências não exigiram mudança arquitetural.

Os 46 E2E cobrem subpasta `/offline-check/`, todos os dias/cidades, endereços locais, ausência de requests essenciais externos, reabertura offline com SW real, recuperação de cache, instalação interrompida, atualização explícita e rollback. WebKit com perfil iPhone é emulação, sem teste em iPhone físico. Perda total do armazenamento continua exigindo reinstalação com internet. Nenhuma publicação realizada nesta atualização.

## Hierarquia do calendário — 14/11/2026

Revisão motivada pela consulta de 31/12/2026: a URL de Viagem abria o calendário com seleção, mas o resumo ficava depois de todos os meses e era seguido por notas gerais extensas e decisões de outras datas. O HTML era UTF-8; o problema estava na ordem e na exposição dos componentes, não em caracteres corrompidos. O resumo agora precede os meses, com acesso destacado à programação completa. Notas gerais e decisões globais usam `details`/`summary`, recolhidos por padrão e acessíveis por teclado. O resumo inclui somente a alternativa referenciada pelo dia. Todas as notas, opções, meses, datas, seleção na URL e links continuam disponíveis; nenhum YAML ou fato da viagem foi alterado.

Alternativas extraídas para componente compartilhado entre Calendário, Viagem e Cidades, sem dependência circular. Contagem de opções deriva do conteúdo; datas iguais não geram intervalo repetido; IDs repetidos de alternativas foram removidos. Identidade visual, fontes locais, navegação, PWA e estratégia de atualização preservadas. DESIGN e README descrevem a nova hierarquia.

Validação: `npm run validate:content`, `npm run lint`, `npm test` (97 aprovados), `npm run build` e `npm run test:e2e` (48 aprovados, Chromium/WebKit). `git diff --check` sem erros. Nova regressão cobre URL direta de 31/12, ordem do resumo no DOM, destino da programação, notas recolhidas/teclado, decisão somente do dia e contagem dinâmica. Suíte existente cobre todos os meses, seleção persistida, 320 px, offline em subpasta com SW real, recuperação, instalação interrompida, atualização explícita e rollback. Build auditado de cerca de 1094 KiB com galeria, dentro dos limites. Detector visual sem apontamentos nos arquivos inspecionados; conferência em desktop, 390 e 320 px sem overflow horizontal. Sem teste em iPhone físico. Perda total de armazenamento continua exigindo rede para reinstalação.

## Cidade-base em dias com alternativas locais — 14/11/2026

A tela Hoje tratava qualquer `alternativeId` como destino indefinido: usava a região no título e ocultava o nome local da cidade. A regra vinha das alternativas entre destinos da fixture anterior e passou a afetar escolhas locais de passeios. Corrigida para consultar `options[].cityIds`: quando todas as opções usam a cidade-base do dia, mantém nome padrão e local da cidade; opções que incluem outras cidades preservam o título regional. Aplica-se aos quatro dias operacionais com alternativas (06, 07, 13 e 17/01), sem alterar YAML, hotéis, voos, datas, fusos ou reservas.

O aviso não declara mais hospedagem/transporte não confirmados apenas por existir uma alternativa, nem presume duas opções. Seu link abre o Calendário com a própria data e a decisão correspondente. Sem hotel, a dependência da alternativa é informada apenas quando a escolha envolve outros destinos.

Regressões unitárias distinguem alternativas na mesma base, ausência de alternativa e opções com destinos diferentes (incluindo fixture histórica). E2E percorre todos os dias operacionais com alternativas locais offline, verifica nome padrão/local, hotel confirmado e navegação para a decisão correta.

Verificação desta correção: lint/TypeScript, validação de conteúdo, 99 testes unitários e build aprovados; 50 E2E Chromium/WebKit aprovados, incluindo subpasta, reabertura offline, recuperação de cache, atualização e rollback. `git diff --check` sem erros. WebKit é emulação, sem validação em iPhone físico. A perda total de armazenamento continua exigindo rede para reinstalar.

Verificação desta atualização: lint, validação de conteúdo, 95 testes unitários e build aprovados. E2E completo: 45/46 aprovados; o teste WebKit de instalação interrompida/atualização/rollback teve timeout na aquisição inicial do controlador SW e passou na repetição isolada (1 teste). Subpasta, reabertura offline, recuperação de cache e ambos os países verificados. Não houve alteração de SW/cache nem teste em iPhone físico. Perda total de armazenamento continua exigindo rede para reinstalar.

Atualização de 15/11/2026. Dois trens solicitados em 1ª classe para quatro viajantes, com emissão pendente: Chengdu East → Chongqing North em 08/01 às 11:18 e Chongqing East → Zhangjiajie West em 11/01 às 08:08. Números e chegadas ausentes. Voo Juneyao Airlines HO1222 em 14/01, Hehua T2 11:20 → Pudong T2 13:25, pago com emissão pendente até 16/11/2026 às 03:45 de Beijing. Horários de transporte em Asia/Shanghai. Checkout antecipado em Chengdu e revisão da programação após a chegada a Zhangjiajie indicados. Dados privados e PDFs fora do app.

Verificação desta atualização: lint, validação, 99 testes unitários e build aprovados. Quatro testes E2E de calendário e reabertura offline em subpasta aprovados em Chromium e WebKit com viewport de iPhone, percorrendo os dias e cidades registrados e os trechos atualizados. iPhone físico não testado. Perda total do armazenamento exige conexão para reinstalar o conteúdo offline.

Correção em 15/11/2026: status de solicitação dos trens visível na lista e no detalhe da Logística, com regressão offline. MU521 emitido para quatro viajantes em 18/01: PVG 12:00 Asia/Shanghai → NRT 15:55 Asia/Tokyo, duração 175 min. Terminais, operadora e bagagem ausentes no comprovante e mantidos desconhecidos. Antecedência mínima de duas horas indicada. Dados pessoais, bilhetes, códigos e valores privados excluídos.

Verificações da correção: lint, validação, 99 testes unitários e build aprovados. Lista de trens conferida visualmente em 320 px e desktop, sem rolagem horizontal. Regressão E2E cobre estado da reserva na Logística offline e MU521 com fusos distintos; expectativa de confirmação do calendário atualizada.

Plano ferroviário japonês de 15/11/2026. Toki 309 Ueno 08:54–Echigo-Yuzawa 10:20 em 19/01, Toki 308 Echigo-Yuzawa 08:43–Ueno 09:57 e Fuji Excursion 93 Shinjuku 11:34–Kawaguchiko 13:31 em 21/01, todos planejados sem reserva. Estações cadastradas com nomes locais, endereços/coordenadas desconhecidos. Conexão urbana em entidade própria, Oedo entre Ueno-okachimachi e Shinjuku-nishiguchi, caminhadas entre estações JR e metrô nas instruções. 97 min disponíveis, duração de planejamento estimada em 65 min mais margem de 20 min. Sem horário fictício de serviço do metrô. Early check-in às 11:00 é tentativa pendente; contrato das 15:00 preservado. Checkout antecipado nos dias 19 e 21, sem confundir limites contratuais com saída.

Fontes consultadas em 15/11/2026, horários locais Asia/Tokyo. [Toki 309](https://timetables.jreast.co.jp/en/2611/train/050/052391.html), [Toki 308](https://timetables.jreast.co.jp/en/2611/train/050/054601.html), [Fuji Excursion 93 e operação em janeiro](https://www.fujikyu-railway.jp/news/info.php?no=829), [rede Toei](https://www.kotsu.metro.tokyo.jp/eng/subway_stations/), [abertura de vendas](https://www.jreast.co.jp/en/multi/faq/index.html).

Atualização de 20/12/2026. Jantar com Dong Jian incluído em 01/01/2027, Beijing (Asia/Shanghai), como compromisso confirmado; horário e local ainda não informados.

Revisão de passeios de 20/12/2026. Feriado chinês de Ano-Novo 01–03/01/2027 sem dia compensatório ([gov.cn](https://www.gov.cn/zhengce/content/202611/content_7085101.htm)). Mutianyu passou a 04/01 (segunda, dia útil, Cidade Proibida fechada) e Summer Palace a 02/01, com troca dos dias inteiros conforme previsão. Transporte para Mutianyu com três opções pesquisadas e não reservadas: GetYourGuide privado (US$ 260,44 para quatro em 04/01), Trip.com carro de 5 lugares (cerca de R$ 814 para quatro) e DiDi (¥200–300 por trecho). Sugestões de transfer em Daxing (31/12) e PEK (05/01) sem reserva. Shanghai: Disney sugerida em 15/01 se o calendário oficial permitir, sem mover dados. Japão: propostas sem reserva para 20/01 (GALA Yuzawa), 22/01 (Chureito, Oishi, Kachi Kachi), 23/01 (opções de retorno), 25/01 (Asakusa, Akihabara, Shibuya Sky) e 26/01 (teamLab Planets, Harajuku). Jantar com Dong Jian em 01/01 preservado.

Revisão de Chengdu, Chongqing, Zhangjiajie e Shanghai em 20/12/2026, sem reservas novas. Tianmen só pela Linha C desde 13/10/2026 (Portão da Montanha, ¥288), com recomendação de carro privado em 11/01 levando as malas e Tianmen como substituto do Grand Canyon em 13/01. Wulingyuan com preços de 2026 e alerta da manutenção anual do teleférico Tianzi (05–16/01 em 2026). Grand Canyon linha B. Sugestões de transfer em 05, 08, 14 e 18/01; Three Gorges Museum sem reserva, fechado às segundas; horário de inverno da base de pandas. Fontes nos próprios dias.

Revisão de transportes em 20/12/2026, após a família informar bagagem leve (malas de bordo e mochilas): metrô passa a ser a sugestão em Chengdu (05 e 08/01), Shanghai (14 e 18/01) e Tokyo (Skyliner em 18 e 27/01); táxi/DiDi mantido onde custa quase o mesmo para quatro (Beijing 31/12 e 05/01) ou onde não há alternativa prática (Zhangjiajie). Mutianyu passa a recomendar DiDi ida e volta, com carros privados como opção.

Descrições para a família em 20/12/2026: campo opcional `description` nos locais, exibido como "Sobre" no programa do dia, no cartão da próxima atividade e na página do local. 50 locais descritos, 11 locais japoneses novos ligados às atividades de 20, 22, 25 e 26/01, e links oficiais conferidos para Shibuya Sky e teamLab Planets. Teste novo exige descrição em toda atração ligada a local. Verificado em Chromium 390 px; não verificado em iPhone físico.

Detalhe de 03/01 em 20/12/2026: ingresso combinado e reserva do Templo do Céu (fonte oficial de Beijing), fechamento dos salões às segundas desde 01/09/2026, Shichahai opcional pela Linha 8 com aviso de que a pista de gelo abriu só em 20/01 em 2026. Qianmen continua em 03/01, não em 04/01.

## 2026-12-20 — serviços de apoio em Zhangjiajie

- Pesquisa no GetYourGuide (páginas lidas em 18–20/12/2026) e na Trip.com para 11–13/01.
- Notas atualizadas: transfer da estação West com Tianmen (Trip.com 117675291, GetYourGuide t1177981),
  tour em grupo pequeno do Forest Park (GetYourGuide t984961), ingresso do Grand Canyon e tour de 2 dias
  como plano B. Nada reservado; status mantidos.
- Filas VIP do Forest Park suspensas desde 04/08/2026 (travelchinawith.me); preços da Trip.com não
  visíveis sem o app.
- 04/01: carro privado da Trip.com (produto 108169759) marcado como confirmado, informado pela
  família em 20/12/2026; detalhes do pacote e horário de busca a conferir no voucher.
- 06 e 07/01 trocados a pedido da família (20/12/2026): Dujiangyan com Nanqiao em 06/01, pandas na
  manhã de 07/01 (reserva por volta de 24/12) e tarde urbana ou Sanxingdui em 07/01. Alternativas e
  ids com data renomeados.
- Pandas em 07/01: pedido em lista de espera na Trip.com (2 adultos + 2 estudantes, manhã), resultado até
  25/12; status mantido como planned até a emissão. Localizador não publicado.
- 06/01 Dujiangyan detalhado com horários: metrô Linha 2 até Xipu, trem até Lidui Park, rota no parque,
  Zhongshuge, cidade antiga, Nanqiao às 19:30 e volta por volta de 20:15–20:45. Fontes: guia da Trip.com
  (14/12/2026), chinatrain12306, travelchinaguide.
- 06/01 substituído pela excursão reservada na Trip.com (produto 49509530: Dujiangyan, Panda Valley,
  Zhongshuge, ópera e Nanqiao), busca às 07:50; dados pessoais e localizador fora do repositório.
  Alternativa Leshan/centro de 06/01 removida. 07/01 sem a base de pandas, com compras leves no centro.
- Beijing reorganizado a pedido da família (20/12/2026) para aliviar o primeiro dia após a viagem:
  01/01 Templo do Céu de manhã, descanso e jantar com Dong Jian; 02/01 Cidade Proibida, Jingshan e
  Shichahai opcional (venda a partir de 26/12, plano B 03/01 em 27/12); 03/01 Palácio de Verão, com
  troca com Mutianyu de 04/01 conforme previsão.
- Cidade Proibida 02/01: pedido na Trip.com em confirmação (manhã, 2 adultos + 2 estudantes, Treasure Hall e
  Clock Hall), resultado até 01/01 18:30; status planned até a emissão. Localizador não publicado.
- Trem Chengdu → Chongqing de 08/01: compra da Trip.com falhou em 25/12/2026 e foi estornada; registro
  passou a "Sem bilhete", classe nula, 11:18 só como referência; alternativas em 2ª classe e Shapingba.
- Voo HO1222 de 14/01: bilhete emitido (23/12/2026); franquia registrada nas notas (mão 5 kg, despacho 20 kg
  por pessoa). PDFs, nomes, números de bilhete e reserva fora do repositório.
- Comprovantes de 25/12/2026: Mutianyu 04/01 confirmado com busca às 09:04 (contato até 21:00 da véspera);
  Dujiangyan 06/01 confirmado (contato até 22:00 da véspera); Cidade Proibida 02/01 ainda em confirmação,
  ingressos prometidos até 30/12. Pacote de carro e ingressos de Zhangjiajie (11–14/01) pago, aguardando
  confirmação da agência. Nomes, localizadores e PDFs fora do repositório.
- Trem de 08/01 emitido pela Trip.com: G5721, 11:18 → 12:37 Chongqing North, 2ª classe, carro 2; status
  confirmed. Testes unitário e e2e ajustados. Nomes fora do repositório.
- 01/01: Qianmen Street e Dashilar como opcional condicional (12:00–14:00, só com energia), mantendo o
  descanso antes do jantar.
- 10/01: show Chongqing 1949 confirmado (16:00, zona B, chegar 15:30), novo local chongqing-1949-theater,
  descrição de Ciqikou e dia refeito (Ciqikou, show, malas no SEYA, Ji por volta de 20h). Nomes, reserva e
  códigos fora do repositório.
- Cidade Proibida 02/01 confirmada (aviso da família em 26/12/2026); status confirmed, plano B de 03/01 removido.
- 31/12: ida opcional à UNIQLO do Xidan Joy City à noite (10–15 min a pé do Pan Pacific; shopping 10:00–22:00).
- 18/01: UNIQLO opcional perto de Ueno (Okachimachi, 10:00–21:00; alternativa ecute Ueno dentro da JR), depois do check-in.
- 26/01: Mitsui Outlet Park Kisarazu opcional (ônibus da Tokyo Station, ~50 min; lojas 10:00–20:00), com links do Trip.com e vídeo.
- 11–14/01: pacote FX Trip confirmado em 28/12/2026; Tianmen e 72 Qilou confirmados com ingresso; Forest Park incluído em 12/01 (dia sem carro); Grand Canyon com pacote de atividades; traslado ao aeroporto em 14/01. Sem número do pedido, nomes ou preços.
- 11–14/01: pagamento confirmado pela agência; contato com o motorista pelo grupo do WeChat.
- Trem de 11/01 emitido pela Trip.com: T2427, 08:08 → 10:42 Zhangjiajie West, 1ª classe, carro 5; status
  confirmed. Teste unitário ajustado. Nomes, passaportes e reserva fora do repositório.
- Trem de 19/01 reservado na JR East: Toki 305, Ueno 07:54 → Echigo-Yuzawa 09:05, carro 10; status confirmed.
  Substitui o Toki 309 planejado. Early check-in retirado e malas na estação, conforme resposta do hotel.
  Número da reserva, nomes, valor e cartão fora do repositório.
