(() => {
  const FAVORITES_KEY = 'chatgpt_image_codes_favorites_v1';
  const DEFAULT_SUBJECT = 'Retrato de uma pessoa em ambiente urbano';

  const CATEGORIES = [
  {
    "id": "camera-angulos",
    "label": "Câmera e ângulos",
    "pillBg": "#ea580c",
    "pillText": "#ffffff",
    "badgeBg": "#392518",
    "badgeText": "#e3914a"
  },
  {
    "id": "enquadramento",
    "label": "Enquadramento",
    "pillBg": "#e8559e",
    "pillText": "#ffffff",
    "badgeBg": "#3d1c31",
    "badgeText": "#e568ae"
  },
  {
    "id": "looks-cinema",
    "label": "Looks de cinema",
    "pillBg": "#7952f5",
    "pillText": "#ffffff",
    "badgeBg": "#282046",
    "badgeText": "#9d80f5"
  },
  {
    "id": "luz",
    "label": "Luz",
    "pillBg": "#4076f6",
    "pillText": "#ffffff",
    "badgeBg": "#1a2747",
    "badgeText": "#6895fa"
  },
  {
    "id": "produto-anuncio",
    "label": "Produto e anúncio",
    "pillBg": "#2bbdf8",
    "pillText": "#ffffff",
    "badgeBg": "#143346",
    "badgeText": "#38c2f8"
  },
  {
    "id": "acao-movimento",
    "label": "Ação e movimento",
    "pillBg": "#2ec971",
    "pillText": "#ffffff",
    "badgeBg": "#133827",
    "badgeText": "#34d399"
  },
  {
    "id": "surreal",
    "label": "Surreal",
    "pillBg": "#ea580c",
    "pillText": "#ffffff",
    "badgeBg": "#392518",
    "badgeText": "#e3914a"
  },
  {
    "id": "foto-editorial",
    "label": "Foto e editorial",
    "pillBg": "#e8559e",
    "pillText": "#ffffff",
    "badgeBg": "#3d1c31",
    "badgeText": "#e568ae"
  },
  {
    "id": "bastidores",
    "label": "Bastidores",
    "pillBg": "#7952f5",
    "pillText": "#ffffff",
    "badgeBg": "#282046",
    "badgeText": "#9d80f5"
  },
  {
    "id": "experimentos",
    "label": "Experimentos",
    "pillBg": "#4076f6",
    "pillText": "#ffffff",
    "badgeBg": "#1a2747",
    "badgeText": "#6895fa"
  },
  {
    "id": "extras",
    "label": "Extras",
    "pillBg": "#2bbdf8",
    "pillText": "#ffffff",
    "badgeBg": "#143346",
    "badgeText": "#38c2f8"
  }
];

  const PROMPT_CODES = [
  {
    "id": "lowangle",
    "code": "/lowangle",
    "category": "camera-angulos",
    "description": "Câmera abaixo do assunto, para uma perspectiva dominante e imponente.",
    "image": "examples/lowangle.jpg"
  },
  {
    "id": "highangle",
    "code": "/highangle",
    "category": "camera-angulos",
    "description": "Câmera acima do assunto, para vulnerabilidade, escala ou composição gráfica.",
    "image": "examples/highangle.jpg"
  },
  {
    "id": "eyelevel",
    "code": "/eyelevel",
    "category": "camera-angulos",
    "description": "Altura natural dos olhos, com proporções realistas e equilibradas.",
    "image": "examples/eyelevel.jpg"
  },
  {
    "id": "dutchangle",
    "code": "/dutchangle",
    "category": "camera-angulos",
    "description": "Horizonte inclinado que gera tensão psicológica, desorientação ou dinamismo.",
    "image": "examples/dutchangle.jpg"
  },
  {
    "id": "OTS",
    "code": "/OTS",
    "category": "camera-angulos",
    "description": "Enquadramento por cima do ombro de outro personagem para criar intimidade.",
    "image": "examples/ots.jpg"
  },
  {
    "id": "POV",
    "code": "/POV",
    "category": "camera-angulos",
    "description": "Ponto de vista em primeira pessoa, colocando o espectador dentro da cena.",
    "image": "examples/pov.jpg"
  },
  {
    "id": "wormsview",
    "code": "/wormsview",
    "category": "camera-angulos",
    "description": "Ângulo extremo rente ao chão olhando para cima, exagerando altura e grandiosidade.",
    "image": "examples/wormsview.jpg"
  },
  {
    "id": "birdsview",
    "code": "/birdsview",
    "category": "camera-angulos",
    "description": "Visão vertical de cima para baixo em 90 graus, revelando padrões e geometria.",
    "image": "examples/birdsview.jpg"
  },
  {
    "id": "droneview",
    "code": "/droneview",
    "category": "camera-angulos",
    "description": "Perspectiva aérea elevada capturando amplitude geográfica e arquitetura.",
    "image": "examples/droneview.jpg"
  },
  {
    "id": "isometric",
    "code": "/isometric",
    "category": "camera-angulos",
    "description": "Projeção diagonal em três quartos sem ponto de fuga, estilo maquete precisa.",
    "image": "examples/isometric.jpg"
  },
  {
    "id": "groundlevel",
    "code": "/groundlevel",
    "category": "camera-angulos",
    "description": "Câmera apoiada diretamente no solo destacando texturas e reflexos no piso.",
    "image": "examples/groundlevel.jpg"
  },
  {
    "id": "hipshot",
    "code": "/hipshot",
    "category": "camera-angulos",
    "description": "Disparo espontâneo na altura da cintura com estética documental de rua.",
    "image": "examples/hipshot.jpg"
  },
  {
    "id": "profileview",
    "code": "/profileview",
    "category": "camera-angulos",
    "description": "Enquadramento lateral exato em 90 graus evidenciando contorno e silhueta.",
    "image": "examples/profileview.jpg"
  },
  {
    "id": "threequarterview",
    "code": "/threequarterview",
    "category": "camera-angulos",
    "description": "Ângulo clássico em três quartos equilibrando profundidade facial e volume.",
    "image": "examples/threequarterview.jpg"
  },
  {
    "id": "backview",
    "code": "/backview",
    "category": "camera-angulos",
    "description": "Câmera posicionada atrás do sujeito, enfatizando mistério e o cenário à frente.",
    "image": "examples/backview.jpg"
  },
  {
    "id": "snorricam",
    "code": "/snorricam",
    "category": "camera-angulos",
    "description": "Câmera acoplada ao corpo do personagem mantendo o rosto fixo e o fundo dinâmico.",
    "image": "examples/snorricam.jpg"
  },
  {
    "id": "peephole",
    "code": "/peephole",
    "category": "camera-angulos",
    "description": "Lente extrema de olho mágico com vinheta circular e forte distorção central.",
    "image": "examples/peephole.jpg"
  },
  {
    "id": "craneshot",
    "code": "/craneshot",
    "category": "camera-angulos",
    "description": "Plano amplo em altura de grua descendo ou subindo com fluidez cinematográfica.",
    "image": "examples/craneshot.jpg"
  },
  {
    "id": "dashcam",
    "code": "/dashcam",
    "category": "camera-angulos",
    "description": "Ângulo fixo de painel automotivo capturando o para-brisa e a via à frente.",
    "image": "examples/dashcam.jpg"
  },
  {
    "id": "bodycam",
    "code": "/bodycam",
    "category": "camera-angulos",
    "description": "Câmera corporal em grande angular na altura do peito com realismo imediato.",
    "image": "examples/bodycam.jpg"
  },
  {
    "id": "mirrorselfie",
    "code": "/mirrorselfie",
    "category": "camera-angulos",
    "description": "Autorretrato enquadrado através de reflexo no espelho com profundidade ambiental.",
    "image": "examples/mirrorselfie.jpg"
  },
  {
    "id": "closeup",
    "code": "/closeup",
    "category": "enquadramento",
    "description": "Plano fechado no rosto ou detalhe principal, priorizando emoção e expressão.",
    "image": "examples/closeup.jpg"
  },
  {
    "id": "extremecloseup",
    "code": "/extremecloseup",
    "category": "enquadramento",
    "description": "Foco hiperfechado em olhos, lábios ou textura mínima ocupando todo o quadro.",
    "image": "examples/extremecloseup.jpg"
  },
  {
    "id": "mediumshot",
    "code": "/mediumshot",
    "category": "enquadramento",
    "description": "Corte clássico da cintura para cima equilibrando linguagem corporal e cenário.",
    "image": "examples/mediumshot.jpg"
  },
  {
    "id": "fullbody",
    "code": "/fullbody",
    "category": "enquadramento",
    "description": "Corpo inteiro visível da cabeça aos pés, valorizando postura e figurino.",
    "image": "examples/fullbody.jpg"
  },
  {
    "id": "wideframe",
    "code": "/wideframe",
    "category": "enquadramento",
    "description": "Plano aberto abrangente situando o personagem dentro da escala do ambiente.",
    "image": "examples/wideframe.jpg"
  },
  {
    "id": "symmetry",
    "code": "/symmetry",
    "category": "enquadramento",
    "description": "Composição perfeitamente espelhada ao longo do eixo central para rigor visual.",
    "image": "examples/symmetry.jpg"
  },
  {
    "id": "centerframe",
    "code": "/centerframe",
    "category": "enquadramento",
    "description": "Sujeito cravado no centro geométrico da imagem com impacto direto e solene.",
    "image": "examples/centerframe.jpg"
  },
  {
    "id": "ruleofthirds",
    "code": "/ruleofthirds",
    "category": "enquadramento",
    "description": "Alinhamento harmônico nos pontos de interseção da grade de terços.",
    "image": "examples/ruleofthirds.jpg"
  },
  {
    "id": "negativeSpace",
    "code": "/negativeSpace",
    "category": "enquadramento",
    "description": "Uso intencional de amplas áreas vazias ao redor do sujeito para respiro visual.",
    "image": "examples/negativespace.jpg"
  },
  {
    "id": "foregroundframe",
    "code": "/foregroundframe",
    "category": "enquadramento",
    "description": "Elementos desfocados no primeiro plano emoldurando o assunto principal.",
    "image": "examples/foregroundframe.jpg"
  },
  {
    "id": "cowboyshot",
    "code": "/cowboyshot",
    "category": "enquadramento",
    "description": "Plano americano cortando na altura das coxas, com presença heroica e firme.",
    "image": "examples/cowboyshot.jpg"
  },
  {
    "id": "establishing",
    "code": "/establishing",
    "category": "enquadramento",
    "description": "Plano geral introdutório que revela geografia, época e atmosfera da cena.",
    "image": "examples/establishing.jpg"
  },
  {
    "id": "twoshot",
    "code": "/twoshot",
    "category": "enquadramento",
    "description": "Composição dedicada a dois personagens em interação no mesmo quadro.",
    "image": "examples/twoshot.jpg"
  },
  {
    "id": "ultrawide",
    "code": "/ultrawide",
    "category": "enquadramento",
    "description": "Campo de visão panorâmico extremo que amplia espaços e exagera perspectivas.",
    "image": "examples/ultrawide.jpg"
  },
  {
    "id": "splitdiopter",
    "code": "/splitdiopter",
    "category": "enquadramento",
    "description": "Foco simultâneo e nítido em um objeto muito próximo e outro distante.",
    "image": "examples/splitdiopter.jpg"
  },
  {
    "id": "shallowdof",
    "code": "/shallowdof",
    "category": "enquadramento",
    "description": "Profundidade de campo rasa isolando o sujeito com fundo cremosamente desfocado.",
    "image": "examples/shallowdof.jpg"
  },
  {
    "id": "xpan",
    "code": "/xpan",
    "category": "enquadramento",
    "description": "Proporção panorâmica cinematográfica 65:24 inspirada na Hasselblad XPan.",
    "image": "examples/xpan.jpg"
  },
  {
    "id": "macro",
    "code": "/macro",
    "category": "enquadramento",
    "description": "Ampliação extrema revelando detalhes microscópicos invisíveis a olho nu.",
    "image": "examples/macro.jpg"
  },
  {
    "id": "mediumcloseup",
    "code": "/mediumcloseup",
    "category": "enquadramento",
    "description": "Corte do peito para cima ideal para retratos íntimos sem perder contexto.",
    "image": "examples/mediumcloseup.jpg"
  },
  {
    "id": "insertshot",
    "code": "/insertshot",
    "category": "enquadramento",
    "description": "Plano isolado e cirúrgico de um objeto ou gesto essencial para a narrativa.",
    "image": "examples/insertshot.jpg"
  },
  {
    "id": "framewithinframe",
    "code": "/framewithinframe",
    "category": "enquadramento",
    "description": "Portas, janelas ou arcos usados como moldura natural dentro da fotografia.",
    "image": "examples/framewithinframe.jpg"
  },
  {
    "id": "leadinglines",
    "code": "/leadinglines",
    "category": "enquadramento",
    "description": "Linhas arquitetônicas ou naturais que conduzem o olhar direto ao ponto focal.",
    "image": "examples/leadinglines.jpg"
  },
  {
    "id": "deepfocus",
    "code": "/deepfocus",
    "category": "enquadramento",
    "description": "Nitidez absoluta do primeiro plano até o horizonte sem desfoque de fundo.",
    "image": "examples/deepfocus.jpg"
  },
  {
    "id": "50mm",
    "code": "/50mm",
    "category": "enquadramento",
    "description": "Perspectiva natural equivalente à visão humana com distorção mínima.",
    "image": "examples/50mm.jpg"
  },
  {
    "id": "85mm",
    "code": "/85mm",
    "category": "enquadramento",
    "description": "Lente clássica de retrato com compressão elegante e bokeh suave.",
    "image": "examples/85mm.jpg"
  },
  {
    "id": "cinematic",
    "code": "/cinematic",
    "category": "looks-cinema",
    "description": "Estética fílmica refinada com color grading dramático e alcance dinâmico amplo.",
    "image": "examples/cinematic.jpg"
  },
  {
    "id": "filmstill",
    "code": "/filmstill",
    "category": "looks-cinema",
    "description": "Frame que parece pausado diretamente de um longa-metragem em película.",
    "image": "examples/filmstill.jpg"
  },
  {
    "id": "anamorphic",
    "code": "/anamorphic",
    "category": "looks-cinema",
    "description": "Proporção widescreen 2.39:1 com bokeh oval e flares horizontais sutis.",
    "image": "examples/anamorphic.jpg"
  },
  {
    "id": "imax",
    "code": "/imax",
    "category": "looks-cinema",
    "description": "Resolução monumental, escala épica e clareza imersiva de grande formato 70mm.",
    "image": "examples/imax.jpg"
  },
  {
    "id": "noir",
    "code": "/noir",
    "category": "looks-cinema",
    "description": "Preto e branco de alto contraste com sombras recortadas de persianas e mistério.",
    "image": "examples/noir.jpg"
  },
  {
    "id": "neonnoir",
    "code": "/neonnoir",
    "category": "looks-cinema",
    "description": "Noir contemporâneo banhado por reflexos noturnos em néon úmido e sombras densas.",
    "image": "examples/neonnoir.jpg"
  },
  {
    "id": "vintagefilm",
    "code": "/vintagefilm",
    "category": "looks-cinema",
    "description": "Emulsão retrô com pretos suavizados, grão orgânico e nostalgia cromática.",
    "image": "examples/vintagefilm.jpg"
  },
  {
    "id": "70scinema",
    "code": "/70scinema",
    "category": "looks-cinema",
    "description": "Paleta terrosa dos anos 70 com grão aparente e estética do Novo Cinema.",
    "image": "examples/70scinema.jpg"
  },
  {
    "id": "80saction",
    "code": "/80saction",
    "category": "looks-cinema",
    "description": "Visual de cinema de ação dos anos 80 com contraste forte, fumaça e contraluz.",
    "image": "examples/80saction.jpg"
  },
  {
    "id": "indiefilm",
    "code": "/indiefilm",
    "category": "looks-cinema",
    "description": "Fotografia autoral intimista, luz naturalista e texturas sutis de filme A24.",
    "image": "examples/indiefilm.jpg"
  },
  {
    "id": "technicolor",
    "code": "/technicolor",
    "category": "looks-cinema",
    "description": "Cores ricas e saturadas de três tiras com vermelhos vibrantes e cianos profundos.",
    "image": "examples/technicolor.jpg"
  },
  {
    "id": "giallo",
    "code": "/giallo",
    "category": "looks-cinema",
    "description": "Cinema italiano estilizado com géis primários intensos e enquadramentos tensos.",
    "image": "examples/giallo.jpg"
  },
  {
    "id": "frenchnewwave",
    "code": "/frenchnewwave",
    "category": "looks-cinema",
    "description": "Espontaneidade parisiense em preto e branco com câmera livre e luz natural.",
    "image": "examples/frenchnewwave.jpg"
  },
  {
    "id": "stepprinting",
    "code": "/stepprinting",
    "category": "looks-cinema",
    "description": "Efeito de quadros arrastados com rastro fantasma poético no movimento.",
    "image": "examples/stepprinting.jpg"
  },
  {
    "id": "documentary",
    "code": "/documentary",
    "category": "looks-cinema",
    "description": "Realismo cru sem artifícios, iluminação ambiente e sensação de registro real.",
    "image": "examples/documentary.jpg"
  },
  {
    "id": "foundfootage",
    "code": "/foundfootage",
    "category": "looks-cinema",
    "description": "Estética de gravação encontrada com câmera portátil, imperfeições e imediatismo.",
    "image": "examples/foundfootage.jpg"
  },
  {
    "id": "goldenhour",
    "code": "/goldenhour",
    "category": "luz",
    "description": "Luz solar baixa e dourada próxima ao pôr do sol com sombras longas e acolhedoras.",
    "image": "examples/goldenhour.jpg"
  },
  {
    "id": "bluehour",
    "code": "/bluehour",
    "category": "luz",
    "description": "Crepúsculo azul profundo equilibrado com luzes quentes artificiais da cidade.",
    "image": "examples/bluehour.jpg"
  },
  {
    "id": "hardlight",
    "code": "/hardlight",
    "category": "luz",
    "description": "Iluminação direta sem difusão gerando sombras nítidas e contraste marcado.",
    "image": "examples/hardlight.jpg"
  },
  {
    "id": "softlight",
    "code": "/softlight",
    "category": "luz",
    "description": "Luz amplamente difusa envolvendo o rosto com transições suaves de sombra.",
    "image": "examples/softlight.jpg"
  },
  {
    "id": "rimlight",
    "code": "/rimlight",
    "category": "luz",
    "description": "Filete de luz traseira contornando cabelos e ombros para separar do fundo.",
    "image": "examples/rimlight.jpg"
  },
  {
    "id": "backlight",
    "code": "/backlight",
    "category": "luz",
    "description": "Fonte luminosa posicionada atrás do assunto criando brilho atmosférico e halo.",
    "image": "examples/backlight.jpg"
  },
  {
    "id": "silhouette",
    "code": "/silhouette",
    "category": "luz",
    "description": "Contorno totalmente escuro recortado contra um fundo intensamente iluminado.",
    "image": "examples/silhouette.jpg"
  },
  {
    "id": "chiaroscuro",
    "code": "/chiaroscuro",
    "category": "luz",
    "description": "Contraste dramático renascentista entre zonas luminosas e escuridão profunda.",
    "image": "examples/chiaroscuro.jpg"
  },
  {
    "id": "spotlight",
    "code": "/spotlight",
    "category": "luz",
    "description": "Feixe direcionado e concentrado isolando o protagonista no palco escuro.",
    "image": "examples/spotlight.jpg"
  },
  {
    "id": "practicallight",
    "code": "/practicallight",
    "category": "luz",
    "description": "Iluminação motivada por abajures, letreiros ou lâmpadas visíveis na cena.",
    "image": "examples/practicallight.jpg"
  },
  {
    "id": "gelledlight",
    "code": "/gelledlight",
    "category": "luz",
    "description": "Luzes coloridas com filtros de gel criando atmosferas expressivas e duais.",
    "image": "examples/gelledlight.jpg"
  },
  {
    "id": "gobo",
    "code": "/gobo",
    "category": "luz",
    "description": "Padrões geométricos de sombra projetados sobre o sujeito através de recortes.",
    "image": "examples/gobo.jpg"
  },
  {
    "id": "candlelight",
    "code": "/candlelight",
    "category": "luz",
    "description": "Brilho íntimo, tremulante e muito quente vindo exclusivamente de chamas de vela.",
    "image": "examples/candlelight.jpg"
  },
  {
    "id": "moonlight",
    "code": "/moonlight",
    "category": "luz",
    "description": "Claridade noturna prateada e fria filtrada suavemente pela noite aberta.",
    "image": "examples/moonlight.jpg"
  },
  {
    "id": "uvlight",
    "code": "/uvlight",
    "category": "luz",
    "description": "Iluminação ultravioleta fazendo pigmentos e tecidos brilharem no escuro.",
    "image": "examples/uvlight.jpg"
  },
  {
    "id": "rembrandt",
    "code": "/rembrandt",
    "category": "luz",
    "description": "Esquema clássico a 45 graus formando um triângulo luminoso sob o olho oposto.",
    "image": "examples/rembrandt.jpg"
  },
  {
    "id": "butterfly",
    "code": "/butterfly",
    "category": "luz",
    "description": "Luz alta frontal esculpindo maçãs do rosto com pequena sombra sob o nariz.",
    "image": "examples/butterfly.jpg"
  },
  {
    "id": "splitlight",
    "code": "/splitlight",
    "category": "luz",
    "description": "Metade exata do rosto iluminada e a outra metade mergulhada em sombra.",
    "image": "examples/splitlight.jpg"
  },
  {
    "id": "clamshell",
    "code": "/clamshell",
    "category": "luz",
    "description": "Iluminação de beleza com fonte superior e rebatedor inferior eliminando olheiras.",
    "image": "examples/clamshell.jpg"
  },
  {
    "id": "ringlight",
    "code": "/ringlight",
    "category": "luz",
    "description": "Luz circular frontal produzindo iluminação uniforme e reflexo anelar nos olhos.",
    "image": "examples/ringlight.jpg"
  },
  {
    "id": "windowlight",
    "code": "/windowlight",
    "category": "luz",
    "description": "Luz natural lateral atravessando uma janela com queda suave pela sala.",
    "image": "examples/windowlight.jpg"
  },
  {
    "id": "dappledlight",
    "code": "/dappledlight",
    "category": "luz",
    "description": "Raios de sol filtrados por folhagens desenhando manchas orgânicas de luz.",
    "image": "examples/dappledlight.jpg"
  },
  {
    "id": "firelight",
    "code": "/firelight",
    "category": "luz",
    "description": "Iluminação dinâmica em âmbar alaranjado vinda de lareira ou fogueira.",
    "image": "examples/firelight.jpg"
  },
  {
    "id": "overcast",
    "code": "/overcast",
    "category": "luz",
    "description": "Céu nublado atuando como gigante difusor natural sem sombras duras.",
    "image": "examples/overcast.jpg"
  },
  {
    "id": "producthero",
    "code": "/producthero",
    "category": "produto-anuncio",
    "description": "Enquadramento publicitário nobre destacando o produto como protagonista absoluto.",
    "image": "examples/producthero.jpg"
  },
  {
    "id": "luxuryad",
    "code": "/luxuryad",
    "category": "produto-anuncio",
    "description": "Campanha de alto luxo com superfícies nobres, brilho controlado e sofisticação.",
    "image": "examples/luxuryad.jpg"
  },
  {
    "id": "applestyle",
    "code": "/applestyle",
    "category": "produto-anuncio",
    "description": "Minimalismo industrial impecável com reflexos precisos e fundo limpo.",
    "image": "examples/applestyle.jpg"
  },
  {
    "id": "billboard",
    "code": "/billboard",
    "category": "produto-anuncio",
    "description": "Composição de alto impacto legível a distância com espaço limpo para marca.",
    "image": "examples/billboard.jpg"
  },
  {
    "id": "editorialad",
    "code": "/editorialad",
    "category": "produto-anuncio",
    "description": "Anúncio com linguagem de revista de moda integrando produto e narrativa.",
    "image": "examples/editorialad.jpg"
  },
  {
    "id": "beautyshot",
    "code": "/beautyshot",
    "category": "produto-anuncio",
    "description": "Close impecável de cosmético ou pele com textura sedosa e reflexos limpos.",
    "image": "examples/beautyshot.jpg"
  },
  {
    "id": "floatingproduct",
    "code": "/floatingproduct",
    "category": "produto-anuncio",
    "description": "Produto suspenso no ar em gravidade zero com sombras suaves e precisão.",
    "image": "examples/floatingproduct.jpg"
  },
  {
    "id": "macroproduct",
    "code": "/macroproduct",
    "category": "produto-anuncio",
    "description": "Detalhe extremo de costura, metal escovado, gotas ou acabamento artesanal.",
    "image": "examples/macroproduct.jpg"
  },
  {
    "id": "explodedview",
    "code": "/explodedview",
    "category": "produto-anuncio",
    "description": "Componentes internos separados em suspensão alinhada revelando engenharia.",
    "image": "examples/explodedview.jpg"
  },
  {
    "id": "packshot",
    "code": "/packshot",
    "category": "produto-anuncio",
    "description": "Fotografia comercial frontal perfeitamente nivelada sobre fundo neutro.",
    "image": "examples/packshot.jpg"
  },
  {
    "id": "freezeaction",
    "code": "/freezeaction",
    "category": "acao-movimento",
    "description": "Obturador ultrarrápido congelando partículas, respingos e gestos no ar.",
    "image": "examples/freezeaction.jpg"
  },
  {
    "id": "motionblur",
    "code": "/motionblur",
    "category": "acao-movimento",
    "description": "Arrasto intencional de movimento transmitindo velocidade e energia cinética.",
    "image": "examples/motionblur.jpg"
  },
  {
    "id": "speedramp",
    "code": "/speedramp",
    "category": "acao-movimento",
    "description": "Sensação visual de aceleração súbita e desaceleração dramática no impacto.",
    "image": "examples/speedramp.jpg"
  },
  {
    "id": "midair",
    "code": "/midair",
    "category": "acao-movimento",
    "description": "Corpo ou objeto capturado no ápice de um salto suspenso acima do solo.",
    "image": "examples/midair.jpg"
  },
  {
    "id": "impactframe",
    "code": "/impactframe",
    "category": "acao-movimento",
    "description": "Instante exato da colisão ou golpe com ondas de choque e tensão máxima.",
    "image": "examples/impactframe.jpg"
  },
  {
    "id": "windblown",
    "code": "/windblown",
    "category": "acao-movimento",
    "description": "Cabelos, tecidos e poeira em movimento intenso sob rajada de vento.",
    "image": "examples/windblown.jpg"
  },
  {
    "id": "runningframe",
    "code": "/runningframe",
    "category": "acao-movimento",
    "description": "Câmera acompanhando corrida em alta velocidade com fundo em panning dinâmico.",
    "image": "examples/runningframe.jpg"
  },
  {
    "id": "jumpcutframe",
    "code": "/jumpcutframe",
    "category": "acao-movimento",
    "description": "Energia fragmentada e rítmica evocando cortes secos de edição acelerada.",
    "image": "examples/jumpcutframe.jpg"
  },
  {
    "id": "collision",
    "code": "/collision",
    "category": "acao-movimento",
    "description": "Encontro violento de elementos gerando estilhaços, faíscas ou água.",
    "image": "examples/collision.jpg"
  },
  {
    "id": "chaosframe",
    "code": "/chaosframe",
    "category": "acao-movimento",
    "description": "Múltiplas ações simultâneas preenchendo o quadro com urgência frenética.",
    "image": "examples/chaosframe.jpg"
  },
  {
    "id": "impossibleangle",
    "code": "/impossibleangle",
    "category": "surreal",
    "description": "Geometria que desafia a gravidade e a óptica física convencional.",
    "image": "examples/impossibleangle.jpg"
  },
  {
    "id": "gravityoff",
    "code": "/gravityoff",
    "category": "surreal",
    "description": "Objetos e pessoas flutuando livremente em um ambiente cotidiano comum.",
    "image": "examples/gravityoff.jpg"
  },
  {
    "id": "giantobject",
    "code": "/giantobject",
    "category": "surreal",
    "description": "Elemento comum ampliado em escala monumental dominando a paisagem.",
    "image": "examples/giantobject.jpg"
  },
  {
    "id": "miniworld",
    "code": "/miniworld",
    "category": "surreal",
    "description": "Cena inteira reduzida à escala de miniatura dentro de objetos do dia a dia.",
    "image": "examples/miniworld.jpg"
  },
  {
    "id": "mirrorworld",
    "code": "/mirrorworld",
    "category": "surreal",
    "description": "Realidade dobrada em espelhamentos arquitetônicos caleidoscópicos.",
    "image": "examples/mirrorworld.jpg"
  },
  {
    "id": "dreamlogic",
    "code": "/dreamlogic",
    "category": "surreal",
    "description": "Associações oníricas poéticas com transições suaves entre espaços irreais.",
    "image": "examples/dreamlogic.jpg"
  },
  {
    "id": "infinite",
    "code": "/infinite",
    "category": "surreal",
    "description": "Repetição recursiva infinita estilo efeito Droste até o centro da imagem.",
    "image": "examples/infinite.jpg"
  },
  {
    "id": "portal",
    "code": "/portal",
    "category": "surreal",
    "description": "Abertura luminosa conectando dois mundos ou climas distintos no mesmo quadro.",
    "image": "examples/portal.jpg"
  },
  {
    "id": "scaleillusion",
    "code": "/scaleillusion",
    "category": "surreal",
    "description": "Perspectiva forçada criando ilusão de proporções impossíveis entre planos.",
    "image": "examples/scaleillusion.jpg"
  },
  {
    "id": "realityshift",
    "code": "/realityshift",
    "category": "surreal",
    "description": "Fragmentação da cena onde matéria física se dissolve em abstração.",
    "image": "examples/realityshift.jpg"
  },
  {
    "id": "fashioneditorial",
    "code": "/fashioneditorial",
    "category": "foto-editorial",
    "description": "Editorial de alta costura com poses esculturais, styling forte e direção de arte.",
    "image": "examples/fashioneditorial.jpg"
  },
  {
    "id": "streetphoto",
    "code": "/streetphoto",
    "category": "foto-editorial",
    "description": "Instante decisivo urbano com luz natural, geometria e espontaneidade humana.",
    "image": "examples/streetphoto.jpg"
  },
  {
    "id": "paparazzi",
    "code": "/paparazzi",
    "category": "foto-editorial",
    "description": "Registro roubado com teleobjetiva longa ou flash duro em flagrante noturno.",
    "image": "examples/paparazzi.jpg"
  },
  {
    "id": "polaroid",
    "code": "/polaroid",
    "category": "foto-editorial",
    "description": "Filme instantâneo com moldura branca clássica, cores lavadas e flash direto.",
    "image": "examples/polaroid.jpg"
  },
  {
    "id": "35mm",
    "code": "/35mm",
    "category": "foto-editorial",
    "description": "Textura analógica clássica de filme 35mm com grão fino e tons equilibrados.",
    "image": "examples/35mm.jpg"
  },
  {
    "id": "mediumformat",
    "code": "/mediumformat",
    "category": "foto-editorial",
    "description": "Transição tonal riquíssima e tridimensionalidade de câmera médio formato 120.",
    "image": "examples/mediumformat.jpg"
  },
  {
    "id": "disposablecam",
    "code": "/disposablecam",
    "category": "foto-editorial",
    "description": "Visual nostálgico de câmera descartável com flash frontal e vinheta leve.",
    "image": "examples/disposablecam.jpg"
  },
  {
    "id": "contactsheet",
    "code": "/contactsheet",
    "category": "foto-editorial",
    "description": "Folha de contato analógica exibindo sequência de negativos numerados na borda.",
    "image": "examples/contactsheet.jpg"
  },
  {
    "id": "lookbook",
    "code": "/lookbook",
    "category": "foto-editorial",
    "description": "Fotografia limpa de catálogo de moda focada em caimento, tecido e silhueta.",
    "image": "examples/lookbook.jpg"
  },
  {
    "id": "coverstory",
    "code": "/coverstory",
    "category": "foto-editorial",
    "description": "Retrato principal de capa de revista com presença magnética e respiro no topo.",
    "image": "examples/coverstory.jpg"
  },
  {
    "id": "monochrome",
    "code": "/monochrome",
    "category": "foto-editorial",
    "description": "Fotografia em preto e branco puro valorizando forma, textura e gradação tonal.",
    "image": "examples/monochrome.jpg"
  },
  {
    "id": "lomography",
    "code": "/lomography",
    "category": "foto-editorial",
    "description": "Cores vibrantes saturadas, vinheta escura pronunciada e estética lo-fi analógica.",
    "image": "examples/lomography.jpg"
  },
  {
    "id": "directflash",
    "code": "/directflash",
    "category": "foto-editorial",
    "description": "Flash frontal duro sobre a câmera criando sombras coladas e brilho editorial.",
    "image": "examples/directflash.jpg"
  },
  {
    "id": "kodachrome",
    "code": "/kodachrome",
    "category": "foto-editorial",
    "description": "Paleta clássica Kodachrome com vermelhos ricos, amarelos quentes e contraste firme.",
    "image": "examples/kodachrome.jpg"
  },
  {
    "id": "cinestill800t",
    "code": "/cinestill800t",
    "category": "foto-editorial",
    "description": "Película noturna balanceada para tungstênio com halation avermelhado nas luzes.",
    "image": "examples/cinestill800t.jpg"
  },
  {
    "id": "digicam",
    "code": "/digicam",
    "category": "foto-editorial",
    "description": "Estética nostálgica de câmera digital compacta dos anos 2000 com sensor CCD.",
    "image": "examples/digicam.jpg"
  },
  {
    "id": "photobooth",
    "code": "/photobooth",
    "category": "foto-editorial",
    "description": "Tira vertical de cabine fotográfica com fundo simples, flash e poses espontâneas.",
    "image": "examples/photobooth.jpg"
  },
  {
    "id": "BTS",
    "code": "/BTS",
    "category": "bastidores",
    "description": "Registro autêntico de bastidores mostrando equipe, equipamentos e preparação.",
    "image": "examples/bts.jpg"
  },
  {
    "id": "behindthescenes",
    "code": "/behindthescenes",
    "category": "bastidores",
    "description": "Olhar aberto para fora do cenário revelando rebatedores, trilhos e produção.",
    "image": "examples/behindthescenes.jpg"
  },
  {
    "id": "setphoto",
    "code": "/setphoto",
    "category": "bastidores",
    "description": "Foto oficial de cena em estúdio com cenário construído e iluminação armada.",
    "image": "examples/setphoto.jpg"
  },
  {
    "id": "camerarig",
    "code": "/camerarig",
    "category": "bastidores",
    "description": "Destaque técnico para câmera de cinema montada com matte box, gaiola e follow focus.",
    "image": "examples/camerarig.jpg"
  },
  {
    "id": "lightingrig",
    "code": "/lightingrig",
    "category": "bastidores",
    "description": "Estrutura aérea de treliças, softboxes, bandeiras e refletores de estúdio.",
    "image": "examples/lightingrig.jpg"
  },
  {
    "id": "directorview",
    "code": "/directorview",
    "category": "bastidores",
    "description": "Perspectiva do diretor observando a cena através de monitor ou visor óptico.",
    "image": "examples/directorview.jpg"
  },
  {
    "id": "videovillage",
    "code": "/videovillage",
    "category": "bastidores",
    "description": "Área de monitores calibrados e tendas de controle no set de filmagem.",
    "image": "examples/videovillage.jpg"
  },
  {
    "id": "studiofloor",
    "code": "/studiofloor",
    "category": "bastidores",
    "description": "Visão ampla do chão de estúdio com fundo infinito, cabos e tripés C-stand.",
    "image": "examples/studiofloor.jpg"
  },
  {
    "id": "beforeafter",
    "code": "/beforeafter",
    "category": "bastidores",
    "description": "Comparativo direto entre cena bruta sem tratamento e resultado finalizado.",
    "image": "examples/beforeafter.jpg"
  },
  {
    "id": "makingof",
    "code": "/makingof",
    "category": "bastidores",
    "description": "Documentação narrativa do processo criativo entre ensaio e tomada final.",
    "image": "examples/makingof.jpg"
  },
  {
    "id": "fisheye",
    "code": "/fisheye",
    "category": "experimentos",
    "description": "Lente olho de peixe extrema de 180 graus curvando todas as linhas retas.",
    "image": "examples/fisheye.jpg"
  },
  {
    "id": "tinyplanet",
    "code": "/tinyplanet",
    "category": "experimentos",
    "description": "Projeção estereográfica circular transformando o horizonte em um pequeno planeta.",
    "image": "examples/tinyplanet.jpg"
  },
  {
    "id": "reflection",
    "code": "/reflection",
    "category": "experimentos",
    "description": "Composição construída integralmente sobre reflexos em poças, metal ou vidro.",
    "image": "examples/reflection.jpg"
  },
  {
    "id": "throughglass",
    "code": "/throughglass",
    "category": "experimentos",
    "description": "Fotografia capturada através de vidro com gotas, reflexos e dupla camada.",
    "image": "examples/throughglass.jpg"
  },
  {
    "id": "underwater",
    "code": "/underwater",
    "category": "experimentos",
    "description": "Cena submersa com refração azulada, bolhas e suspensão aquática.",
    "image": "examples/underwater.jpg"
  },
  {
    "id": "xraystyle",
    "code": "/xraystyle",
    "category": "experimentos",
    "description": "Visual translúcido radiográfico revelando estruturas internas em brilho ciano.",
    "image": "examples/xraystyle.jpg"
  },
  {
    "id": "thermal",
    "code": "/thermal",
    "category": "experimentos",
    "description": "Mapa térmico infravermelho com gradação de calor em violeta, laranja e amarelo.",
    "image": "examples/thermal.jpg"
  },
  {
    "id": "blueprint",
    "code": "/blueprint",
    "category": "experimentos",
    "description": "Estética de desenho técnico cianográfico com linhas brancas sobre azul prussiano.",
    "image": "examples/blueprint.jpg"
  },
  {
    "id": "cutaway",
    "code": "/cutaway",
    "category": "experimentos",
    "description": "Corte transversal limpo revelando camadas e mecanismos interiores do objeto.",
    "image": "examples/cutaway.jpg"
  },
  {
    "id": "conceptart",
    "code": "/conceptart",
    "category": "experimentos",
    "description": "Linguagem pictórica de arte conceitual para cinema com pinceladas atmosféricas.",
    "image": "examples/conceptart.jpg"
  },
  {
    "id": "infrared",
    "code": "/infrared",
    "category": "experimentos",
    "description": "Fotografia infravermelha Aerochrome transformando folhagens em branco ou magenta.",
    "image": "examples/infrared.jpg"
  },
  {
    "id": "wetplate",
    "code": "/wetplate",
    "category": "experimentos",
    "description": "Processo histórico de colódio úmido com bordas imperfeitas e tons prateados.",
    "image": "examples/wetplate.jpg"
  },
  {
    "id": "cyanotype",
    "code": "/cyanotype",
    "category": "experimentos",
    "description": "Impressão artesanal monocromática em azul da Prússia com textura de papel.",
    "image": "examples/cyanotype.jpg"
  },
  {
    "id": "vhs",
    "code": "/vhs",
    "category": "experimentos",
    "description": "Textura de fita magnética VHS com linhas de varredura, ruído e aberração cromática.",
    "image": "examples/vhs.jpg"
  },
  {
    "id": "cctv",
    "code": "/cctv",
    "category": "experimentos",
    "description": "Câmera de segurança angular elevada com baixa resolução e carimbo de data.",
    "image": "examples/cctv.jpg"
  },
  {
    "id": "nightvision",
    "code": "/nightvision",
    "category": "experimentos",
    "description": "Óculos de visão noturna em verde fósforo granulado e amplificação de luz.",
    "image": "examples/nightvision.jpg"
  },
  {
    "id": "pinhole",
    "code": "/pinhole",
    "category": "experimentos",
    "description": "Câmera estenopeica sem lente gerando foco etéreo, vinheta forte e tempo longo.",
    "image": "examples/pinhole.jpg"
  },
  {
    "id": "stopmotion",
    "code": "/stopmotion",
    "category": "experimentos",
    "description": "Estética tátil quadro a quadro com miniaturas artesanais e iluminação de maquete.",
    "image": "examples/stopmotion.jpg"
  },
  {
    "id": "probelens",
    "code": "/probelens",
    "category": "experimentos",
    "description": "Lente macro tubular entrando por espaços minúsculos com profundidade curiosa.",
    "image": "examples/probelens.jpg"
  },
  {
    "id": "swirlybokeh",
    "code": "/swirlybokeh",
    "category": "experimentos",
    "description": "Desfoque giratório característico de lentes vintage Petzval ou Helios-44.",
    "image": "examples/swirlybokeh.jpg"
  },
  {
    "id": "freelensing",
    "code": "/freelensing",
    "category": "experimentos",
    "description": "Lente desacoplada inclinada à mão criando plano focal inclinado e vazamentos de luz.",
    "image": "examples/freelensing.jpg"
  },
  {
    "id": "prism",
    "code": "/prism",
    "category": "experimentos",
    "description": "Refração de prisma de vidro diante da lente duplicando luzes e arco-íris.",
    "image": "examples/prism.jpg"
  },
  {
    "id": "daguerreotype",
    "code": "/daguerreotype",
    "category": "experimentos",
    "description": "Placa metálica espelhada do século XIX com microdetalhes e pátina envelhecida.",
    "image": "examples/daguerreotype.jpg"
  },
  {
    "id": "platinumprint",
    "code": "/platinumprint",
    "category": "experimentos",
    "description": "Cópia nobre em platina-paládio com escala de cinzas aveludada e tons neutros.",
    "image": "examples/platinumprint.jpg"
  },
  {
    "id": "solarization",
    "code": "/solarization",
    "category": "experimentos",
    "description": "Inversão tonal parcial estilo Man Ray criando contornos brilhantes metálicos.",
    "image": "examples/solarization.jpg"
  },
  {
    "id": "photogram",
    "code": "/photogram",
    "category": "experimentos",
    "description": "Imagem sem câmera gerada pela sombra direta de objetos sobre papel fotossensível.",
    "image": "examples/photogram.jpg"
  },
  {
    "id": "longexposure",
    "code": "/longexposure",
    "category": "extras",
    "description": "Exposição prolongada transformando água em véu sedoso e faróis em trilhas.",
    "image": "examples/longexposure.jpg"
  },
  {
    "id": "tiltshift",
    "code": "/tiltshift",
    "category": "extras",
    "description": "Plano focal seletivo fazendo cidades e multidões parecerem miniaturas de maquete.",
    "image": "examples/tiltshift.jpg"
  },
  {
    "id": "doubleexposure",
    "code": "/doubleexposure",
    "category": "extras",
    "description": "Sobreposição artística de duas exposições fundindo retrato e paisagem.",
    "image": "examples/doubleexposure.jpg"
  },
  {
    "id": "highkey",
    "code": "/highkey",
    "category": "extras",
    "description": "Predomínio luminoso em tons brancos e claros com poucas sombras e leveza.",
    "image": "examples/highkey.jpg"
  },
  {
    "id": "lowkey",
    "code": "/lowkey",
    "category": "extras",
    "description": "Predomínio de tons escuros e negros profundos com pontos mínimos de luz.",
    "image": "examples/lowkey.jpg"
  },
  {
    "id": "volumetric",
    "code": "/volumetric",
    "category": "extras",
    "description": "Feixes de luz visíveis cortando neblina, poeira ou fumaça atmosférica.",
    "image": "examples/volumetric.jpg"
  },
  {
    "id": "caustics",
    "code": "/caustics",
    "category": "extras",
    "description": "Padrões brilhantes de luz refratada dançando através de água ou vidro.",
    "image": "examples/caustics.jpg"
  },
  {
    "id": "telephoto",
    "code": "/telephoto",
    "category": "extras",
    "description": "Lente longa comprimindo planos distantes e aproximando fundo e sujeito.",
    "image": "examples/telephoto.jpg"
  },
  {
    "id": "flatlay",
    "code": "/flatlay",
    "category": "extras",
    "description": "Arranjo organizado visto perfeitamente de cima sobre superfície plana.",
    "image": "examples/flatlay.jpg"
  },
  {
    "id": "duotone",
    "code": "/duotone",
    "category": "extras",
    "description": "Imagem reinterpretada em apenas duas cores contrastantes de alto impacto gráfico.",
    "image": "examples/duotone.jpg"
  },
  {
    "id": "halftone",
    "code": "/halftone",
    "category": "extras",
    "description": "Retícula de pontos gráficos impressos evocando serigrafia e jornais clássicos.",
    "image": "examples/halftone.jpg"
  },
  {
    "id": "handheld",
    "code": "/handheld",
    "category": "extras",
    "description": "Micro-oscilação orgânica de câmera na mão conferindo presença imediata.",
    "image": "examples/handheld.jpg"
  },
  {
    "id": "astrophotography",
    "code": "/astrophotography",
    "category": "extras",
    "description": "Longa exposição noturna revelando Via Láctea, nebulosas e estrelas nítidas.",
    "image": "examples/astrophotography.jpg"
  },
  {
    "id": "lightpainting",
    "code": "/lightpainting",
    "category": "extras",
    "description": "Desenhos luminosos traçados no ar durante exposição longa no escuro.",
    "image": "examples/lightpainting.jpg"
  },
  {
    "id": "crossprocess",
    "code": "/crossprocess",
    "category": "extras",
    "description": "Revelação cruzada C-41/E-6 gerando contrastes intensos e desvios cromáticos.",
    "image": "examples/crossprocess.jpg"
  }
];

  const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  let state = {
    searchQuery: '',
    activeCategory: 'tudo',
    onlyFavorites: false,
    favorites: loadFavorites(),
    builderIds: [],
    promptSubject: DEFAULT_SUBJECT,
    isExpanded: false,
    lightboxId: null,
    copiedId: null,
  };

  let toastTimer = null;
  let copiedTimer = null;

  const els = {
    main: document.getElementById('app-main'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    favToggleBtn: document.getElementById('favorites-toggle-btn'),
    favCountBadge: document.getElementById('favorites-count-badge'),
    categoryBar: document.getElementById('category-bar'),
    statusText: document.getElementById('status-text'),
    statusCatBadge: document.getElementById('status-category-badge'),
    statusFavBadge: document.getElementById('status-fav-badge'),
    resetAllBtn: document.getElementById('reset-all-btn'),
    cardsGrid: document.getElementById('cards-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyClearBtn: document.getElementById('empty-clear-btn'),
    lightbox: document.getElementById('lightbox'),
    lbImg: document.getElementById('lb-img'),
    lbCode: document.getElementById('lb-code'),
    lbCategory: document.getElementById('lb-category'),
    lbDesc: document.getElementById('lb-desc'),
    lbCopyBtn: document.getElementById('lb-copy-btn'),
    lbBuilderBtn: document.getElementById('lb-builder-btn'),
    lbFavBtn: document.getElementById('lb-fav-btn'),
    lbCloseBtn: document.getElementById('lb-close-btn'),
    lbPrevDesktop: document.getElementById('lb-prev-desktop'),
    lbNextDesktop: document.getElementById('lb-next-desktop'),
    lbPrevMobile: document.getElementById('lb-prev-mobile'),
    lbNextMobile: document.getElementById('lb-next-mobile'),
    builder: document.getElementById('prompt-builder'),
    pbCount: document.getElementById('pb-count'),
    pbChips: document.getElementById('pb-chips'),
    pbClearBtn: document.getElementById('pb-clear-btn'),
    pbExpandBtn: document.getElementById('pb-expand-btn'),
    pbExpanded: document.getElementById('pb-expanded'),
    pbSubjectInput: document.getElementById('pb-subject-input'),
    pbPreview: document.getElementById('pb-preview'),
    pbCopyBtn: document.getElementById('pb-copy-btn'),
    toast: document.getElementById('toast'),
    toastMsg: document.getElementById('toast-msg'),
  };

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function loadFavorites() {
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  }

  function saveFavorites() {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
    } catch {
      // ignore
    }
  }

  function showToast(msg) {
    els.toastMsg.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 2400);
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function getFilteredCodes() {
    const favSet = new Set(state.favorites);
    const q = normalizeText(state.searchQuery);
    return PROMPT_CODES.filter((item) => {
      if (state.onlyFavorites && !favSet.has(item.id)) return false;
      if (state.activeCategory !== 'tudo' && item.category !== state.activeCategory) return false;
      if (!q) return true;
      const cat = CATEGORY_MAP[item.category];
      const hay = normalizeText(`${item.code} ${cat ? cat.label : ''} ${item.description}`);
      return hay.includes(q);
    });
  }

  function getCategoryCounts() {
    const counts = {};
    CATEGORIES.forEach((c) => {
      counts[c.id] = 0;
    });
    PROMPT_CODES.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderTopControls() {
    els.clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
    els.favToggleBtn.classList.toggle('active', state.onlyFavorites);
    els.favToggleBtn.setAttribute('aria-pressed', String(state.onlyFavorites));
    els.favCountBadge.textContent = String(state.favorites.length);
    els.favCountBadge.classList.toggle('hidden', state.favorites.length === 0);
  }

  function renderCategories() {
    const counts = getCategoryCounts();
    const isAll = state.activeCategory === 'tudo';
    let html = `<button type="button" data-cat="tudo" class="cat-pill cat-pill-all ${isAll ? 'active' : ''}" aria-pressed="${isAll}">tudo</button>`;

    CATEGORIES.forEach((cat) => {
      const isActive = state.activeCategory === cat.id;
      const style = isActive ? `style="background-color:${cat.pillBg};color:${cat.pillText}"` : '';
      const countHtml = isActive ? '' : `<span class="cat-count">(${counts[cat.id] || 0})</span>`;
      html += `<button type="button" data-cat="${cat.id}" ${style} class="cat-pill ${isActive ? 'active' : ''}" aria-pressed="${isActive}"><span>${escapeHtml(cat.label)}</span>${countHtml}</button>`;
    });

    els.categoryBar.innerHTML = html;
  }

  function renderStatus(filtered) {
    els.statusText.innerHTML = `Mostrando <strong>${filtered.length}</strong> de <span class="mono">${PROMPT_CODES.length}</span> códigos`;

    if (state.activeCategory !== 'tudo') {
      const cat = CATEGORY_MAP[state.activeCategory];
      els.statusCatBadge.textContent = cat.label;
      els.statusCatBadge.style.backgroundColor = cat.badgeBg;
      els.statusCatBadge.style.color = cat.badgeText;
      els.statusCatBadge.classList.remove('hidden');
    } else {
      els.statusCatBadge.classList.add('hidden');
    }

    els.statusFavBadge.classList.toggle('hidden', !state.onlyFavorites);
    const hasFilters = state.activeCategory !== 'tudo' || state.onlyFavorites || state.searchQuery.trim().length > 0;
    els.resetAllBtn.classList.toggle('hidden', !hasFilters);
  }

  function renderCards(filtered) {
    if (filtered.length === 0) {
      els.cardsGrid.innerHTML = '';
      els.cardsGrid.classList.add('hidden');
      els.emptyState.classList.remove('hidden');
      return;
    }

    els.emptyState.classList.add('hidden');
    els.cardsGrid.classList.remove('hidden');

    const favSet = new Set(state.favorites);
    const builderSet = new Set(state.builderIds);

    els.cardsGrid.innerHTML = filtered
      .map((item) => {
        const cat = CATEGORY_MAP[item.category];
        const isFav = favSet.has(item.id);
        const isInBuilder = builderSet.has(item.id);
        const isCopied = state.copiedId === item.id;

        return `
          <article class="code-card" data-id="${escapeHtml(item.id)}">
            <div class="card-media">
              <img src="${escapeHtml(item.image)}" alt="Exemplo visual do comando ${escapeHtml(item.code)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=\'card-img-fallback\'><span>${escapeHtml(item.code)}</span></div>'" />
              <button type="button" class="card-zoom-trigger" data-action="zoom" data-id="${escapeHtml(item.id)}" aria-label="Ampliar exemplo de ${escapeHtml(item.code)}"></button>
              <div class="card-scrim-top" aria-hidden="true"></div>
              <div class="card-scrim-bottom" aria-hidden="true"></div>
              <span class="card-badge" style="background-color:${cat.badgeBg};color:${cat.badgeText}">${escapeHtml(cat.label)}</span>
              <div class="card-overlay-actions">
                <button type="button" class="icon-circle-btn ${isInBuilder ? 'builder-active' : ''}" data-action="builder" data-id="${escapeHtml(item.id)}" aria-pressed="${isInBuilder}" aria-label="${isInBuilder ? 'Remover do construtor' : 'Adicionar ao construtor'}">
                  ${isInBuilder
                    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>'
                    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14"/><path d="M5 12h14"/></svg>'}
                </button>
                <button type="button" class="icon-circle-btn ${isFav ? 'fav-active' : ''}" data-action="favorite" data-id="${escapeHtml(item.id)}" aria-pressed="${isFav}" aria-label="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                </button>
              </div>
              <span class="zoom-pill" aria-hidden="true">Ampliar</span>
            </div>
            <div class="card-body">
              <div>
                <div class="card-head">
                  <button type="button" class="card-code-btn" data-action="copy" data-id="${escapeHtml(item.id)}">${escapeHtml(item.code)}</button>
                  <button type="button" class="copy-mini-btn ${isCopied ? 'copied' : ''}" data-action="copy" data-id="${escapeHtml(item.id)}">${isCopied ? 'copiado' : 'copiar'}</button>
                </div>
                <button type="button" class="card-desc-btn" data-action="copy" data-id="${escapeHtml(item.id)}">${escapeHtml(item.description)}</button>
              </div>
              <div class="card-footer">
                <span>clique no texto para copiar</span>
                <span class="card-footer-hint">clique na foto para ampliar</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderBuilder() {
    const byId = new Map(PROMPT_CODES.map((c) => [c.id, c]));
    const selected = state.builderIds.map((id) => byId.get(id)).filter(Boolean);

    els.main.classList.toggle('has-builder', selected.length > 0);
    els.builder.classList.toggle('hidden', selected.length === 0);
    if (selected.length === 0) return;

    els.pbCount.textContent = `${selected.length} ${selected.length === 1 ? 'código selecionado' : 'códigos selecionados'}`;

    els.pbChips.innerHTML = selected
      .map((item) => {
        const cat = CATEGORY_MAP[item.category];
        return `<span class="pb-chip" style="background-color:${cat.badgeBg};color:${cat.badgeText}"><span>${escapeHtml(item.code)}</span><button type="button" data-remove-id="${escapeHtml(item.id)}" aria-label="Remover ${escapeHtml(item.code)}">&times;</button></span>`;
      })
      .join('');

    els.pbExpanded.classList.toggle('hidden', !state.isExpanded);
    els.pbExpandBtn.textContent = state.isExpanded ? 'Recolher' : 'Expandir';
    els.pbExpandBtn.setAttribute('aria-expanded', String(state.isExpanded));

    const cleanSub = state.promptSubject.trim();
    const tokens = selected.map((c) => c.code).join(' ');
    els.pbPreview.textContent = cleanSub ? `${cleanSub} ${tokens}` : tokens;
  }

  function renderLightbox(filtered) {
    if (!state.lightboxId) {
      els.lightbox.classList.add('hidden');
      return;
    }

    const idx = filtered.findIndex((c) => c.id === state.lightboxId);
    if (idx < 0) {
      state.lightboxId = null;
      els.lightbox.classList.add('hidden');
      return;
    }

    const item = filtered[idx];
    const cat = CATEGORY_MAP[item.category];
    const isFav = state.favorites.includes(item.id);
    const isInBuilder = state.builderIds.includes(item.id);
    const isCopied = state.copiedId === item.id;

    els.lbImg.src = item.image;
    els.lbImg.alt = `Exemplo ampliado de ${item.code}`;
    els.lbCode.textContent = item.code;
    els.lbCategory.textContent = cat.label;
    els.lbCategory.style.backgroundColor = cat.badgeBg;
    els.lbCategory.style.color = cat.badgeText;
    els.lbDesc.textContent = item.description;

    els.lbCopyBtn.textContent = isCopied ? 'Copiado!' : `Copiar ${item.code}`;
    els.lbBuilderBtn.textContent = isInBuilder ? 'Adicionado ao Prompt' : '+ Adicionar ao Prompt';
    els.lbBuilderBtn.classList.toggle('active', isInBuilder);
    els.lbFavBtn.textContent = isFav ? 'Favoritado' : 'Favoritar';
    els.lbFavBtn.classList.toggle('active', isFav);

    const hasPrev = idx > 0;
    const hasNext = idx < filtered.length - 1;
    els.lbPrevDesktop.classList.toggle('hidden', !hasPrev);
    els.lbNextDesktop.classList.toggle('hidden', !hasNext);
    els.lbPrevMobile.disabled = !hasPrev;
    els.lbNextMobile.disabled = !hasNext;

    els.lightbox.classList.remove('hidden');
  }

  function render() {
    const filtered = getFilteredCodes();
    renderTopControls();
    renderCategories();
    renderStatus(filtered);
    renderCards(filtered);
    renderBuilder();
    renderLightbox(filtered);
  }

  async function copyCode(id) {
    const item = PROMPT_CODES.find((c) => c.id === id);
    if (!item) return;
    await copyToClipboard(item.code);
    state.copiedId = id;
    showToast(`${item.code} copiado!`);
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
      state.copiedId = null;
      render();
    }, 1600);
    render();
  }

  function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
      state.favorites = state.favorites.filter((x) => x !== id);
    } else {
      state.favorites = [...state.favorites, id];
    }
    saveFavorites();
    render();
  }

  function toggleBuilder(id) {
    if (state.builderIds.includes(id)) {
      state.builderIds = state.builderIds.filter((x) => x !== id);
    } else {
      state.builderIds = [...state.builderIds, id];
    }
    render();
  }

  function resetAll() {
    state.searchQuery = '';
    state.activeCategory = 'tudo';
    state.onlyFavorites = false;
    els.searchInput.value = '';
    render();
  }

  function stepLightbox(delta) {
    const filtered = getFilteredCodes();
    const idx = filtered.findIndex((c) => c.id === state.lightboxId);
    if (idx < 0) return;
    const next = filtered[idx + delta];
    if (next) {
      state.lightboxId = next.id;
      render();
    }
  }

  // Event listeners
  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    render();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    els.searchInput.value = '';
    els.searchInput.focus();
    render();
  });

  els.favToggleBtn.addEventListener('click', () => {
    state.onlyFavorites = !state.onlyFavorites;
    render();
  });

  els.categoryBar.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat]');
    if (!btn) return;
    const cat = btn.getAttribute('data-cat');
    state.activeCategory = state.activeCategory === cat && cat !== 'tudo' ? 'tudo' : cat;
    render();
  });

  els.resetAllBtn.addEventListener('click', resetAll);
  els.emptyClearBtn.addEventListener('click', resetAll);

  els.cardsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');
    if (!id) return;
    if (action === 'copy') copyCode(id);
    if (action === 'favorite') toggleFavorite(id);
    if (action === 'builder') toggleBuilder(id);
    if (action === 'zoom') {
      state.lightboxId = id;
      render();
    }
  });

  els.pbChips.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-remove-id]');
    if (!btn) return;
    toggleBuilder(btn.getAttribute('data-remove-id'));
  });

  els.pbClearBtn.addEventListener('click', () => {
    state.builderIds = [];
    render();
  });

  els.pbExpandBtn.addEventListener('click', () => {
    state.isExpanded = !state.isExpanded;
    render();
  });

  els.pbSubjectInput.addEventListener('input', (e) => {
    state.promptSubject = e.target.value;
    renderBuilder();
  });

  els.pbCopyBtn.addEventListener('click', async () => {
    const byId = new Map(PROMPT_CODES.map((c) => [c.id, c]));
    const tokens = state.builderIds.map((id) => byId.get(id)?.code).filter(Boolean).join(' ');
    const cleanSub = state.promptSubject.trim();
    const promptText = cleanSub ? `${cleanSub} ${tokens}` : tokens;
    if (!promptText) return;
    await copyToClipboard(promptText);
    showToast('Prompt completo copiado!');
  });

  els.lbCloseBtn.addEventListener('click', () => {
    state.lightboxId = null;
    render();
  });
  els.lightbox.addEventListener('click', (e) => {
    if (e.target === els.lightbox) {
      state.lightboxId = null;
      render();
    }
  });
  els.lbPrevDesktop.addEventListener('click', () => stepLightbox(-1));
  els.lbNextDesktop.addEventListener('click', () => stepLightbox(1));
  els.lbPrevMobile.addEventListener('click', () => stepLightbox(-1));
  els.lbNextMobile.addEventListener('click', () => stepLightbox(1));
  els.lbCopyBtn.addEventListener('click', () => state.lightboxId && copyCode(state.lightboxId));
  els.lbBuilderBtn.addEventListener('click', () => state.lightboxId && toggleBuilder(state.lightboxId));
  els.lbFavBtn.addEventListener('click', () => state.lightboxId && toggleFavorite(state.lightboxId));

  window.addEventListener('keydown', (e) => {
    if (state.lightboxId) {
      if (e.key === 'Escape') {
        state.lightboxId = null;
        render();
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        stepLightbox(1);
      }
      return;
    }

    const active = document.activeElement;
    const isInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');
    if (e.key === '/' && !isInput) {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === 'Escape' && active === els.searchInput) {
      if (state.searchQuery) {
        state.searchQuery = '';
        els.searchInput.value = '';
        render();
      } else {
        els.searchInput.blur();
      }
    }
  });

  render();
})();
