import { CategoryId, PromptCode } from '../types/catalog';

interface RawCodeEntry {
  code: string;
  category: CategoryId;
  description: string;
}

const RAW_CODES: RawCodeEntry[] = [
  // Câmera e ângulos (21)
  {
    code: '/lowangle',
    category: 'camera-angulos',
    description: 'Câmera abaixo do assunto, para uma perspectiva dominante e imponente.',
  },
  {
    code: '/highangle',
    category: 'camera-angulos',
    description: 'Câmera acima do assunto, para vulnerabilidade, escala ou composição gráfica.',
  },
  {
    code: '/eyelevel',
    category: 'camera-angulos',
    description: 'Altura natural dos olhos, com proporções realistas e equilibradas.',
  },
  {
    code: '/dutchangle',
    category: 'camera-angulos',
    description: 'Horizonte inclinado que gera tensão psicológica, desorientação ou dinamismo.',
  },
  {
    code: '/OTS',
    category: 'camera-angulos',
    description: 'Enquadramento por cima do ombro de outro personagem para criar intimidade.',
  },
  {
    code: '/POV',
    category: 'camera-angulos',
    description: 'Ponto de vista em primeira pessoa, colocando o espectador dentro da cena.',
  },
  {
    code: '/wormsview',
    category: 'camera-angulos',
    description: 'Ângulo extremo rente ao chão olhando para cima, exagerando altura e grandiosidade.',
  },
  {
    code: '/birdsview',
    category: 'camera-angulos',
    description: 'Visão vertical de cima para baixo em 90 graus, revelando padrões e geometria.',
  },
  {
    code: '/droneview',
    category: 'camera-angulos',
    description: 'Perspectiva aérea elevada capturando amplitude geográfica e arquitetura.',
  },
  {
    code: '/isometric',
    category: 'camera-angulos',
    description: 'Projeção diagonal em três quartos sem ponto de fuga, estilo maquete precisa.',
  },
  {
    code: '/groundlevel',
    category: 'camera-angulos',
    description: 'Câmera apoiada diretamente no solo destacando texturas e reflexos no piso.',
  },
  {
    code: '/hipshot',
    category: 'camera-angulos',
    description: 'Disparo espontâneo na altura da cintura com estética documental de rua.',
  },
  {
    code: '/profileview',
    category: 'camera-angulos',
    description: 'Enquadramento lateral exato em 90 graus evidenciando contorno e silhueta.',
  },
  {
    code: '/threequarterview',
    category: 'camera-angulos',
    description: 'Ângulo clássico em três quartos equilibrando profundidade facial e volume.',
  },
  {
    code: '/backview',
    category: 'camera-angulos',
    description: 'Câmera posicionada atrás do sujeito, enfatizando mistério e o cenário à frente.',
  },
  {
    code: '/snorricam',
    category: 'camera-angulos',
    description: 'Câmera acoplada ao corpo do personagem mantendo o rosto fixo e o fundo dinâmico.',
  },
  {
    code: '/peephole',
    category: 'camera-angulos',
    description: 'Lente extrema de olho mágico com vinheta circular e forte distorção central.',
  },
  {
    code: '/craneshot',
    category: 'camera-angulos',
    description: 'Plano amplo em altura de grua descendo ou subindo com fluidez cinematográfica.',
  },
  {
    code: '/dashcam',
    category: 'camera-angulos',
    description: 'Ângulo fixo de painel automotivo capturando o para-brisa e a via à frente.',
  },
  {
    code: '/bodycam',
    category: 'camera-angulos',
    description: 'Câmera corporal em grande angular na altura do peito com realismo imediato.',
  },
  {
    code: '/mirrorselfie',
    category: 'camera-angulos',
    description: 'Autorretrato enquadrado através de reflexo no espelho com profundidade ambiental.',
  },

  // Enquadramento (25)
  {
    code: '/closeup',
    category: 'enquadramento',
    description: 'Plano fechado no rosto ou detalhe principal, priorizando emoção e expressão.',
  },
  {
    code: '/extremecloseup',
    category: 'enquadramento',
    description: 'Foco hiperfechado em olhos, lábios ou textura mínima ocupando todo o quadro.',
  },
  {
    code: '/mediumshot',
    category: 'enquadramento',
    description: 'Corte clássico da cintura para cima equilibrando linguagem corporal e cenário.',
  },
  {
    code: '/fullbody',
    category: 'enquadramento',
    description: 'Corpo inteiro visível da cabeça aos pés, valorizando postura e figurino.',
  },
  {
    code: '/wideframe',
    category: 'enquadramento',
    description: 'Plano aberto abrangente situando o personagem dentro da escala do ambiente.',
  },
  {
    code: '/symmetry',
    category: 'enquadramento',
    description: 'Composição perfeitamente espelhada ao longo do eixo central para rigor visual.',
  },
  {
    code: '/centerframe',
    category: 'enquadramento',
    description: 'Sujeito cravado no centro geométrico da imagem com impacto direto e solene.',
  },
  {
    code: '/ruleofthirds',
    category: 'enquadramento',
    description: 'Alinhamento harmônico nos pontos de interseção da grade de terços.',
  },
  {
    code: '/negativeSpace',
    category: 'enquadramento',
    description: 'Uso intencional de amplas áreas vazias ao redor do sujeito para respiro visual.',
  },
  {
    code: '/foregroundframe',
    category: 'enquadramento',
    description: 'Elementos desfocados no primeiro plano emoldurando o assunto principal.',
  },
  {
    code: '/cowboyshot',
    category: 'enquadramento',
    description: 'Plano americano cortando na altura das coxas, com presença heroica e firme.',
  },
  {
    code: '/establishing',
    category: 'enquadramento',
    description: 'Plano geral introdutório que revela geografia, época e atmosfera da cena.',
  },
  {
    code: '/twoshot',
    category: 'enquadramento',
    description: 'Composição dedicada a dois personagens em interação no mesmo quadro.',
  },
  {
    code: '/ultrawide',
    category: 'enquadramento',
    description: 'Campo de visão panorâmico extremo que amplia espaços e exagera perspectivas.',
  },
  {
    code: '/splitdiopter',
    category: 'enquadramento',
    description: 'Foco simultâneo e nítido em um objeto muito próximo e outro distante.',
  },
  {
    code: '/shallowdof',
    category: 'enquadramento',
    description: 'Profundidade de campo rasa isolando o sujeito com fundo cremosamente desfocado.',
  },
  {
    code: '/xpan',
    category: 'enquadramento',
    description: 'Proporção panorâmica cinematográfica 65:24 inspirada na Hasselblad XPan.',
  },
  {
    code: '/macro',
    category: 'enquadramento',
    description: 'Ampliação extrema revelando detalhes microscópicos invisíveis a olho nu.',
  },
  {
    code: '/mediumcloseup',
    category: 'enquadramento',
    description: 'Corte do peito para cima ideal para retratos íntimos sem perder contexto.',
  },
  {
    code: '/insertshot',
    category: 'enquadramento',
    description: 'Plano isolado e cirúrgico de um objeto ou gesto essencial para a narrativa.',
  },
  {
    code: '/framewithinframe',
    category: 'enquadramento',
    description: 'Portas, janelas ou arcos usados como moldura natural dentro da fotografia.',
  },
  {
    code: '/leadinglines',
    category: 'enquadramento',
    description: 'Linhas arquitetônicas ou naturais que conduzem o olhar direto ao ponto focal.',
  },
  {
    code: '/deepfocus',
    category: 'enquadramento',
    description: 'Nitidez absoluta do primeiro plano até o horizonte sem desfoque de fundo.',
  },
  {
    code: '/50mm',
    category: 'enquadramento',
    description: 'Perspectiva natural equivalente à visão humana com distorção mínima.',
  },
  {
    code: '/85mm',
    category: 'enquadramento',
    description: 'Lente clássica de retrato com compressão elegante e bokeh suave.',
  },

  // Looks de cinema (16)
  {
    code: '/cinematic',
    category: 'looks-cinema',
    description: 'Estética fílmica refinada com color grading dramático e alcance dinâmico amplo.',
  },
  {
    code: '/filmstill',
    category: 'looks-cinema',
    description: 'Frame que parece pausado diretamente de um longa-metragem em película.',
  },
  {
    code: '/anamorphic',
    category: 'looks-cinema',
    description: 'Proporção widescreen 2.39:1 com bokeh oval e flares horizontais sutis.',
  },
  {
    code: '/imax',
    category: 'looks-cinema',
    description: 'Resolução monumental, escala épica e clareza imersiva de grande formato 70mm.',
  },
  {
    code: '/noir',
    category: 'looks-cinema',
    description: 'Preto e branco de alto contraste com sombras recortadas de persianas e mistério.',
  },
  {
    code: '/neonnoir',
    category: 'looks-cinema',
    description: 'Noir contemporâneo banhado por reflexos noturnos em néon úmido e sombras densas.',
  },
  {
    code: '/vintagefilm',
    category: 'looks-cinema',
    description: 'Emulsão retrô com pretos suavizados, grão orgânico e nostalgia cromática.',
  },
  {
    code: '/70scinema',
    category: 'looks-cinema',
    description: 'Paleta terrosa dos anos 70 com grão aparente e estética do Novo Cinema.',
  },
  {
    code: '/80saction',
    category: 'looks-cinema',
    description: 'Visual de cinema de ação dos anos 80 com contraste forte, fumaça e contraluz.',
  },
  {
    code: '/indiefilm',
    category: 'looks-cinema',
    description: 'Fotografia autoral intimista, luz naturalista e texturas sutis de filme A24.',
  },
  {
    code: '/technicolor',
    category: 'looks-cinema',
    description: 'Cores ricas e saturadas de três tiras com vermelhos vibrantes e cianos profundos.',
  },
  {
    code: '/giallo',
    category: 'looks-cinema',
    description: 'Cinema italiano estilizado com géis primários intensos e enquadramentos tensos.',
  },
  {
    code: '/frenchnewwave',
    category: 'looks-cinema',
    description: 'Espontaneidade parisiense em preto e branco com câmera livre e luz natural.',
  },
  {
    code: '/stepprinting',
    category: 'looks-cinema',
    description: 'Efeito de quadros arrastados com rastro fantasma poético no movimento.',
  },
  {
    code: '/documentary',
    category: 'looks-cinema',
    description: 'Realismo cru sem artifícios, iluminação ambiente e sensação de registro real.',
  },
  {
    code: '/foundfootage',
    category: 'looks-cinema',
    description: 'Estética de gravação encontrada com câmera portátil, imperfeições e imediatismo.',
  },

  // Luz (24)
  {
    code: '/goldenhour',
    category: 'luz',
    description: 'Luz solar baixa e dourada próxima ao pôr do sol com sombras longas e acolhedoras.',
  },
  {
    code: '/bluehour',
    category: 'luz',
    description: 'Crepúsculo azul profundo equilibrado com luzes quentes artificiais da cidade.',
  },
  {
    code: '/hardlight',
    category: 'luz',
    description: 'Iluminação direta sem difusão gerando sombras nítidas e contraste marcado.',
  },
  {
    code: '/softlight',
    category: 'luz',
    description: 'Luz amplamente difusa envolvendo o rosto com transições suaves de sombra.',
  },
  {
    code: '/rimlight',
    category: 'luz',
    description: 'Filete de luz traseira contornando cabelos e ombros para separar do fundo.',
  },
  {
    code: '/backlight',
    category: 'luz',
    description: 'Fonte luminosa posicionada atrás do assunto criando brilho atmosférico e halo.',
  },
  {
    code: '/silhouette',
    category: 'luz',
    description: 'Contorno totalmente escuro recortado contra um fundo intensamente iluminado.',
  },
  {
    code: '/chiaroscuro',
    category: 'luz',
    description: 'Contraste dramático renascentista entre zonas luminosas e escuridão profunda.',
  },
  {
    code: '/spotlight',
    category: 'luz',
    description: 'Feixe direcionado e concentrado isolando o protagonista no palco escuro.',
  },
  {
    code: '/practicallight',
    category: 'luz',
    description: 'Iluminação motivada por abajures, letreiros ou lâmpadas visíveis na cena.',
  },
  {
    code: '/gelledlight',
    category: 'luz',
    description: 'Luzes coloridas com filtros de gel criando atmosferas expressivas e duais.',
  },
  {
    code: '/gobo',
    category: 'luz',
    description: 'Padrões geométricos de sombra projetados sobre o sujeito através de recortes.',
  },
  {
    code: '/candlelight',
    category: 'luz',
    description: 'Brilho íntimo, tremulante e muito quente vindo exclusivamente de chamas de vela.',
  },
  {
    code: '/moonlight',
    category: 'luz',
    description: 'Claridade noturna prateada e fria filtrada suavemente pela noite aberta.',
  },
  {
    code: '/uvlight',
    category: 'luz',
    description: 'Iluminação ultravioleta fazendo pigmentos e tecidos brilharem no escuro.',
  },
  {
    code: '/rembrandt',
    category: 'luz',
    description: 'Esquema clássico a 45 graus formando um triângulo luminoso sob o olho oposto.',
  },
  {
    code: '/butterfly',
    category: 'luz',
    description: 'Luz alta frontal esculpindo maçãs do rosto com pequena sombra sob o nariz.',
  },
  {
    code: '/splitlight',
    category: 'luz',
    description: 'Metade exata do rosto iluminada e a outra metade mergulhada em sombra.',
  },
  {
    code: '/clamshell',
    category: 'luz',
    description: 'Iluminação de beleza com fonte superior e rebatedor inferior eliminando olheiras.',
  },
  {
    code: '/ringlight',
    category: 'luz',
    description: 'Luz circular frontal produzindo iluminação uniforme e reflexo anelar nos olhos.',
  },
  {
    code: '/windowlight',
    category: 'luz',
    description: 'Luz natural lateral atravessando uma janela com queda suave pela sala.',
  },
  {
    code: '/dappledlight',
    category: 'luz',
    description: 'Raios de sol filtrados por folhagens desenhando manchas orgânicas de luz.',
  },
  {
    code: '/firelight',
    category: 'luz',
    description: 'Iluminação dinâmica em âmbar alaranjado vinda de lareira ou fogueira.',
  },
  {
    code: '/overcast',
    category: 'luz',
    description: 'Céu nublado atuando como gigante difusor natural sem sombras duras.',
  },

  // Produto e anúncio (10)
  {
    code: '/producthero',
    category: 'produto-anuncio',
    description: 'Enquadramento publicitário nobre destacando o produto como protagonista absoluto.',
  },
  {
    code: '/luxuryad',
    category: 'produto-anuncio',
    description: 'Campanha de alto luxo com superfícies nobres, brilho controlado e sofisticação.',
  },
  {
    code: '/applestyle',
    category: 'produto-anuncio',
    description: 'Minimalismo industrial impecável com reflexos precisos e fundo limpo.',
  },
  {
    code: '/billboard',
    category: 'produto-anuncio',
    description: 'Composição de alto impacto legível a distância com espaço limpo para marca.',
  },
  {
    code: '/editorialad',
    category: 'produto-anuncio',
    description: 'Anúncio com linguagem de revista de moda integrando produto e narrativa.',
  },
  {
    code: '/beautyshot',
    category: 'produto-anuncio',
    description: 'Close impecável de cosmético ou pele com textura sedosa e reflexos limpos.',
  },
  {
    code: '/floatingproduct',
    category: 'produto-anuncio',
    description: 'Produto suspenso no ar em gravidade zero com sombras suaves e precisão.',
  },
  {
    code: '/macroproduct',
    category: 'produto-anuncio',
    description: 'Detalhe extremo de costura, metal escovado, gotas ou acabamento artesanal.',
  },
  {
    code: '/explodedview',
    category: 'produto-anuncio',
    description: 'Componentes internos separados em suspensão alinhada revelando engenharia.',
  },
  {
    code: '/packshot',
    category: 'produto-anuncio',
    description: 'Fotografia comercial frontal perfeitamente nivelada sobre fundo neutro.',
  },

  // Ação e movimento (10)
  {
    code: '/freezeaction',
    category: 'acao-movimento',
    description: 'Obturador ultrarrápido congelando partículas, respingos e gestos no ar.',
  },
  {
    code: '/motionblur',
    category: 'acao-movimento',
    description: 'Arrasto intencional de movimento transmitindo velocidade e energia cinética.',
  },
  {
    code: '/speedramp',
    category: 'acao-movimento',
    description: 'Sensação visual de aceleração súbita e desaceleração dramática no impacto.',
  },
  {
    code: '/midair',
    category: 'acao-movimento',
    description: 'Corpo ou objeto capturado no ápice de um salto suspenso acima do solo.',
  },
  {
    code: '/impactframe',
    category: 'acao-movimento',
    description: 'Instante exato da colisão ou golpe com ondas de choque e tensão máxima.',
  },
  {
    code: '/windblown',
    category: 'acao-movimento',
    description: 'Cabelos, tecidos e poeira em movimento intenso sob rajada de vento.',
  },
  {
    code: '/runningframe',
    category: 'acao-movimento',
    description: 'Câmera acompanhando corrida em alta velocidade com fundo em panning dinâmico.',
  },
  {
    code: '/jumpcutframe',
    category: 'acao-movimento',
    description: 'Energia fragmentada e rítmica evocando cortes secos de edição acelerada.',
  },
  {
    code: '/collision',
    category: 'acao-movimento',
    description: 'Encontro violento de elementos gerando estilhaços, faíscas ou água.',
  },
  {
    code: '/chaosframe',
    category: 'acao-movimento',
    description: 'Múltiplas ações simultâneas preenchendo o quadro com urgência frenética.',
  },

  // Surreal (10)
  {
    code: '/impossibleangle',
    category: 'surreal',
    description: 'Geometria que desafia a gravidade e a óptica física convencional.',
  },
  {
    code: '/gravityoff',
    category: 'surreal',
    description: 'Objetos e pessoas flutuando livremente em um ambiente cotidiano comum.',
  },
  {
    code: '/giantobject',
    category: 'surreal',
    description: 'Elemento comum ampliado em escala monumental dominando a paisagem.',
  },
  {
    code: '/miniworld',
    category: 'surreal',
    description: 'Cena inteira reduzida à escala de miniatura dentro de objetos do dia a dia.',
  },
  {
    code: '/mirrorworld',
    category: 'surreal',
    description: 'Realidade dobrada em espelhamentos arquitetônicos caleidoscópicos.',
  },
  {
    code: '/dreamlogic',
    category: 'surreal',
    description: 'Associações oníricas poéticas com transições suaves entre espaços irreais.',
  },
  {
    code: '/infinite',
    category: 'surreal',
    description: 'Repetição recursiva infinita estilo efeito Droste até o centro da imagem.',
  },
  {
    code: '/portal',
    category: 'surreal',
    description: 'Abertura luminosa conectando dois mundos ou climas distintos no mesmo quadro.',
  },
  {
    code: '/scaleillusion',
    category: 'surreal',
    description: 'Perspectiva forçada criando ilusão de proporções impossíveis entre planos.',
  },
  {
    code: '/realityshift',
    category: 'surreal',
    description: 'Fragmentação da cena onde matéria física se dissolve em abstração.',
  },

  // Foto e editorial (17)
  {
    code: '/fashioneditorial',
    category: 'foto-editorial',
    description: 'Editorial de alta costura com poses esculturais, styling forte e direção de arte.',
  },
  {
    code: '/streetphoto',
    category: 'foto-editorial',
    description: 'Instante decisivo urbano com luz natural, geometria e espontaneidade humana.',
  },
  {
    code: '/paparazzi',
    category: 'foto-editorial',
    description: 'Registro roubado com teleobjetiva longa ou flash duro em flagrante noturno.',
  },
  {
    code: '/polaroid',
    category: 'foto-editorial',
    description: 'Filme instantâneo com moldura branca clássica, cores lavadas e flash direto.',
  },
  {
    code: '/35mm',
    category: 'foto-editorial',
    description: 'Textura analógica clássica de filme 35mm com grão fino e tons equilibrados.',
  },
  {
    code: '/mediumformat',
    category: 'foto-editorial',
    description: 'Transição tonal riquíssima e tridimensionalidade de câmera médio formato 120.',
  },
  {
    code: '/disposablecam',
    category: 'foto-editorial',
    description: 'Visual nostálgico de câmera descartável com flash frontal e vinheta leve.',
  },
  {
    code: '/contactsheet',
    category: 'foto-editorial',
    description: 'Folha de contato analógica exibindo sequência de negativos numerados na borda.',
  },
  {
    code: '/lookbook',
    category: 'foto-editorial',
    description: 'Fotografia limpa de catálogo de moda focada em caimento, tecido e silhueta.',
  },
  {
    code: '/coverstory',
    category: 'foto-editorial',
    description: 'Retrato principal de capa de revista com presença magnética e respiro no topo.',
  },
  {
    code: '/monochrome',
    category: 'foto-editorial',
    description: 'Fotografia em preto e branco puro valorizando forma, textura e gradação tonal.',
  },
  {
    code: '/lomography',
    category: 'foto-editorial',
    description: 'Cores vibrantes saturadas, vinheta escura pronunciada e estética lo-fi analógica.',
  },
  {
    code: '/directflash',
    category: 'foto-editorial',
    description: 'Flash frontal duro sobre a câmera criando sombras coladas e brilho editorial.',
  },
  {
    code: '/kodachrome',
    category: 'foto-editorial',
    description: 'Paleta clássica Kodachrome com vermelhos ricos, amarelos quentes e contraste firme.',
  },
  {
    code: '/cinestill800t',
    category: 'foto-editorial',
    description: 'Película noturna balanceada para tungstênio com halation avermelhado nas luzes.',
  },
  {
    code: '/digicam',
    category: 'foto-editorial',
    description: 'Estética nostálgica de câmera digital compacta dos anos 2000 com sensor CCD.',
  },
  {
    code: '/photobooth',
    category: 'foto-editorial',
    description: 'Tira vertical de cabine fotográfica com fundo simples, flash e poses espontâneas.',
  },

  // Bastidores (10)
  {
    code: '/BTS',
    category: 'bastidores',
    description: 'Registro autêntico de bastidores mostrando equipe, equipamentos e preparação.',
  },
  {
    code: '/behindthescenes',
    category: 'bastidores',
    description: 'Olhar aberto para fora do cenário revelando rebatedores, trilhos e produção.',
  },
  {
    code: '/setphoto',
    category: 'bastidores',
    description: 'Foto oficial de cena em estúdio com cenário construído e iluminação armada.',
  },
  {
    code: '/camerarig',
    category: 'bastidores',
    description: 'Destaque técnico para câmera de cinema montada com matte box, gaiola e follow focus.',
  },
  {
    code: '/lightingrig',
    category: 'bastidores',
    description: 'Estrutura aérea de treliças, softboxes, bandeiras e refletores de estúdio.',
  },
  {
    code: '/directorview',
    category: 'bastidores',
    description: 'Perspectiva do diretor observando a cena através de monitor ou visor óptico.',
  },
  {
    code: '/videovillage',
    category: 'bastidores',
    description: 'Área de monitores calibrados e tendas de controle no set de filmagem.',
  },
  {
    code: '/studiofloor',
    category: 'bastidores',
    description: 'Visão ampla do chão de estúdio com fundo infinito, cabos e tripés C-stand.',
  },
  {
    code: '/beforeafter',
    category: 'bastidores',
    description: 'Comparativo direto entre cena bruta sem tratamento e resultado finalizado.',
  },
  {
    code: '/makingof',
    category: 'bastidores',
    description: 'Documentação narrativa do processo criativo entre ensaio e tomada final.',
  },

  // Experimentos (26)
  {
    code: '/fisheye',
    category: 'experimentos',
    description: 'Lente olho de peixe extrema de 180 graus curvando todas as linhas retas.',
  },
  {
    code: '/tinyplanet',
    category: 'experimentos',
    description: 'Projeção estereográfica circular transformando o horizonte em um pequeno planeta.',
  },
  {
    code: '/reflection',
    category: 'experimentos',
    description: 'Composição construída integralmente sobre reflexos em poças, metal ou vidro.',
  },
  {
    code: '/throughglass',
    category: 'experimentos',
    description: 'Fotografia capturada através de vidro com gotas, reflexos e dupla camada.',
  },
  {
    code: '/underwater',
    category: 'experimentos',
    description: 'Cena submersa com refração azulada, bolhas e suspensão aquática.',
  },
  {
    code: '/xraystyle',
    category: 'experimentos',
    description: 'Visual translúcido radiográfico revelando estruturas internas em brilho ciano.',
  },
  {
    code: '/thermal',
    category: 'experimentos',
    description: 'Mapa térmico infravermelho com gradação de calor em violeta, laranja e amarelo.',
  },
  {
    code: '/blueprint',
    category: 'experimentos',
    description: 'Estética de desenho técnico cianográfico com linhas brancas sobre azul prussiano.',
  },
  {
    code: '/cutaway',
    category: 'experimentos',
    description: 'Corte transversal limpo revelando camadas e mecanismos interiores do objeto.',
  },
  {
    code: '/conceptart',
    category: 'experimentos',
    description: 'Linguagem pictórica de arte conceitual para cinema com pinceladas atmosféricas.',
  },
  {
    code: '/infrared',
    category: 'experimentos',
    description: 'Fotografia infravermelha Aerochrome transformando folhagens em branco ou magenta.',
  },
  {
    code: '/wetplate',
    category: 'experimentos',
    description: 'Processo histórico de colódio úmido com bordas imperfeitas e tons prateados.',
  },
  {
    code: '/cyanotype',
    category: 'experimentos',
    description: 'Impressão artesanal monocromática em azul da Prússia com textura de papel.',
  },
  {
    code: '/vhs',
    category: 'experimentos',
    description: 'Textura de fita magnética VHS com linhas de varredura, ruído e aberração cromática.',
  },
  {
    code: '/cctv',
    category: 'experimentos',
    description: 'Câmera de segurança angular elevada com baixa resolução e carimbo de data.',
  },
  {
    code: '/nightvision',
    category: 'experimentos',
    description: 'Óculos de visão noturna em verde fósforo granulado e amplificação de luz.',
  },
  {
    code: '/pinhole',
    category: 'experimentos',
    description: 'Câmera estenopeica sem lente gerando foco etéreo, vinheta forte e tempo longo.',
  },
  {
    code: '/stopmotion',
    category: 'experimentos',
    description: 'Estética tátil quadro a quadro com miniaturas artesanais e iluminação de maquete.',
  },
  {
    code: '/probelens',
    category: 'experimentos',
    description: 'Lente macro tubular entrando por espaços minúsculos com profundidade curiosa.',
  },
  {
    code: '/swirlybokeh',
    category: 'experimentos',
    description: 'Desfoque giratório característico de lentes vintage Petzval ou Helios-44.',
  },
  {
    code: '/freelensing',
    category: 'experimentos',
    description: 'Lente desacoplada inclinada à mão criando plano focal inclinado e vazamentos de luz.',
  },
  {
    code: '/prism',
    category: 'experimentos',
    description: 'Refração de prisma de vidro diante da lente duplicando luzes e arco-íris.',
  },
  {
    code: '/daguerreotype',
    category: 'experimentos',
    description: 'Placa metálica espelhada do século XIX com microdetalhes e pátina envelhecida.',
  },
  {
    code: '/platinumprint',
    category: 'experimentos',
    description: 'Cópia nobre em platina-paládio com escala de cinzas aveludada e tons neutros.',
  },
  {
    code: '/solarization',
    category: 'experimentos',
    description: 'Inversão tonal parcial estilo Man Ray criando contornos brilhantes metálicos.',
  },
  {
    code: '/photogram',
    category: 'experimentos',
    description: 'Imagem sem câmera gerada pela sombra direta de objetos sobre papel fotossensível.',
  },

  // Extras (15)
  {
    code: '/longexposure',
    category: 'extras',
    description: 'Exposição prolongada transformando água em véu sedoso e faróis em trilhas.',
  },
  {
    code: '/tiltshift',
    category: 'extras',
    description: 'Plano focal seletivo fazendo cidades e multidões parecerem miniaturas de maquete.',
  },
  {
    code: '/doubleexposure',
    category: 'extras',
    description: 'Sobreposição artística de duas exposições fundindo retrato e paisagem.',
  },
  {
    code: '/highkey',
    category: 'extras',
    description: 'Predomínio luminoso em tons brancos e claros com poucas sombras e leveza.',
  },
  {
    code: '/lowkey',
    category: 'extras',
    description: 'Predomínio de tons escuros e negros profundos com pontos mínimos de luz.',
  },
  {
    code: '/volumetric',
    category: 'extras',
    description: 'Feixes de luz visíveis cortando neblina, poeira ou fumaça atmosférica.',
  },
  {
    code: '/caustics',
    category: 'extras',
    description: 'Padrões brilhantes de luz refratada dançando através de água ou vidro.',
  },
  {
    code: '/telephoto',
    category: 'extras',
    description: 'Lente longa comprimindo planos distantes e aproximando fundo e sujeito.',
  },
  {
    code: '/flatlay',
    category: 'extras',
    description: 'Arranjo organizado visto perfeitamente de cima sobre superfície plana.',
  },
  {
    code: '/duotone',
    category: 'extras',
    description: 'Imagem reinterpretada em apenas duas cores contrastantes de alto impacto gráfico.',
  },
  {
    code: '/halftone',
    category: 'extras',
    description: 'Retícula de pontos gráficos impressos evocando serigrafia e jornais clássicos.',
  },
  {
    code: '/handheld',
    category: 'extras',
    description: 'Micro-oscilação orgânica de câmera na mão conferindo presença imediata.',
  },
  {
    code: '/astrophotography',
    category: 'extras',
    description: 'Longa exposição noturna revelando Via Láctea, nebulosas e estrelas nítidas.',
  },
  {
    code: '/lightpainting',
    category: 'extras',
    description: 'Desenhos luminosos traçados no ar durante exposição longa no escuro.',
  },
  {
    code: '/crossprocess',
    category: 'extras',
    description: 'Revelação cruzada C-41/E-6 gerando contrastes intensos e desvios cromáticos.',
  },
];

export const PROMPT_CODES: PromptCode[] = RAW_CODES.map((entry) => {
  const id = entry.code.replace(/^\//, '');
  return {
    id,
    code: entry.code,
    category: entry.category,
    description: entry.description,
    image: `/examples/${id.toLowerCase()}.jpg`,
  };
});
