/* =====================================================================
   CONTEÚDO DO SITE — Dra. Valéria Simpionato
   Aqui ficam TODOS os textos e configurações. Para trocar um texto,
   edite o que está entre aspas "..." e salve o arquivo (Bloco de Notas,
   VS Code ou qualquer editor de texto).  Leia assets/LEIA-ME.txt.

   REGRAS (para o arquivo não "quebrar"):
   • Mantenha as aspas "..." e as vírgulas no fim de cada linha.
   • Não use aspas duplas dentro de um texto. Use aspas simples ou “ ”.
   • Para quebrar a linha de um título, escreva <br> no ponto da quebra.
   • Para adicionar um item (depoimento, serviço, parágrafo), copie um
     bloco inteiro { ... }, cole logo abaixo e edite.
   ===================================================================== */

window.CONTEUDO = {

  /* ---------- Configurações gerais ---------- */
  site: {
    whatsapp: "5511999999999",                         // DDI + DDD + número, só números
    instagram: "https://www.instagram.com/SEU_USUARIO/",
    supabaseUrl: "",                                    // banco de dados (opcional) — veja supabase-setup.sql
    supabaseChave: ""
  },

  /* ---------- Home: primeira tela ---------- */
  home: {
    titulo: "Especialista em Queda de Cabelo e todos os tipos de calvície",
    subtitulo: "Entrego também resultados incríveis na harmonização facial",
    botao: "Agende uma consulta"
  },

  /* ---------- Home: resultados (as fotos vêm da 1ª foto de resultado de cada serviço) ---------- */
  resultados: {
    titulo: "Resultados reais,<br>pessoas reais.",
    aviso: "Os resultados variam de paciente para paciente."
  },

  /* ---------- Home: vitrine de serviços (as fotos são vitrine-imagem1.jpg, vitrine-imagem2.jpg...) ---------- */
  vitrine: {
    titulo: "Do que nós<br>vamos cuidar hoje?"
  },

  /* ---------- Home: feedback de clientes (fotos opcionais: feedback-imagem1.jpg, feedback-imagem2.jpg...) ---------- */
  feedbacks: [
    { texto: "Depois de anos tentando de tudo, finalmente entendi a causa da minha queda. O cuidado e a atenção aos detalhes fizeram toda a diferença.", nome: "Mariana S.", procedimento: "Queda de cabelo feminina" },
    { texto: "Fui com receio e saí com a certeza de que estava em boas mãos. O resultado é natural, exatamente o que eu queria.", nome: "Camila A.", procedimento: "Harmonização facial" },
    { texto: "Atendimento sério e explicado passo a passo. Senti confiança desde a primeira consulta.", nome: "Rafael T.", procedimento: "Queda de cabelo masculina" },
    { texto: "Sutil e elegante. As pessoas dizem que estou ótima, mas ninguém sabe dizer o que mudou.", nome: "Juliana M.", procedimento: "Botox / Rejuvenescimento" }
  ],

  /* ---------- Página Sobre (foto: sobre-imagem1.jpg) ---------- */
  sobre: {
    kicker: "Sobre · Biomédica Esteta & Tricologista",
    titulo: "Ciência, escuta e um olhar atento à sua autoestima.",
    destaque: "Sou a Dra. Valéria Simpionato, especialista em queda de cabelo e em todos os tipos de calvície, e também em harmonização facial.",
    paragrafos: [
      "Acredito em tratamentos que começam por entender a história de cada pessoa. Cada paciente passa por uma avaliação cuidadosa, recebe um plano individual e é acompanhado de perto, do primeiro atendimento ao resultado.",
      "Na tricologia, o foco é descobrir a causa da queda e tratar o couro cabeludo com método. Na estética facial, o objetivo é realçar o que já é seu, com naturalidade, proporção e segurança."
    ],
    botao: "Agende uma consulta",
    pilaresTitulo: "Como eu cuido<br>de cada paciente",
    pilares: [
      { titulo: "Avaliação individual", texto: "Escuto a sua história e analiso com atenção, para chegar à causa e não apenas ao sintoma." },
      { titulo: "Plano sob medida", texto: "Cada protocolo é desenhado para o seu rosto, o seu cabelo e os seus objetivos." },
      { titulo: "Acompanhamento de perto", texto: "Do primeiro atendimento ao resultado, você tem suporte para ajustar o que for preciso." }
    ],
    atuacaoTitulo: "Áreas de atuação",
    atuacao: [
      { nome: "Tricologia", descricao: "Queda de cabelo, calvície e saúde do couro cabeludo" },
      { nome: "Harmonização facial", descricao: "Preenchimentos, rinomodelação e contorno do rosto" },
      { nome: "Biomedicina estética", descricao: "Botox e rejuvenescimento com naturalidade" }
    ],
    frase: "Meu trabalho é realçar quem você já é, com naturalidade e segurança.",
    autora: "Dra. Valéria Simpionato",
    chamadaTitulo: "Vamos conversar<br>sobre o seu caso?"
  },

  /* =====================================================================
     SERVIÇOS — cada bloco vira uma página interna.
     arquivo   = prefixo dos nomes das imagens (sem espaços, acentos ou maiúsculas)
     categoria = cabelo | preenchimento | botox
     resumo    = frase curta que aparece na home, em Resultados
     resultados= quantos casos de antes/depois a página tem (mínimo 3)
     A ORDEM abaixo é a ordem da vitrine (vitrine-imagem1 = 1º serviço, etc.)
     ===================================================================== */
  servicos: [
    {
      arquivo: "quedadecabelofeminina", nome: "Queda de Cabelo Feminina", categoria: "cabelo", resultados: 3,
      resumo: "Protocolo individual após avaliação detalhada do couro cabeludo, com acompanhamento em cada etapa do tratamento.",
      subtitulo: "Entender a causa para tratar com precisão.",
      textos: [
        "A queda de cabelo feminina pode ter várias origens, como alterações hormonais, estresse, deficiências nutricionais e condições do couro cabeludo. Por isso, o tratamento começa por uma avaliação detalhada, que une a sua história à análise do fio e do couro cabeludo.",
        "A partir do diagnóstico, desenho um protocolo individual, com acompanhamento próximo para ajustar cada etapa e cuidar da saúde do cabelo a longo prazo."
      ],
      feedbacks: [
        { texto: "Quero deixar registrado todo o meu carinho e gratidão por você! ❤️ Além de uma excelente profissional, você foi uma pessoa muito especial em uma fase importante da minha vida. Sou grata por todo cuidado, dedicação, paciência e por cada orientação.", nome: "Beatriz C." },
        { texto: "O acompanhamento de perto fez toda a diferença para eu manter a constância no tratamento.", nome: "Paula R." }
      ]
    },
    {
      arquivo: "quedadecabelomasculina", nome: "Queda de Cabelo Masculina", categoria: "cabelo", resultados: 3,
      resumo: "Plano pensado para o padrão de calvície de cada paciente, com foco em densidade e na saúde do fio.",
      subtitulo: "Cuidado com método para cada fase da calvície.",
      textos: [
        "A calvície masculina costuma evoluir de forma gradual e tem padrões diferentes em cada pessoa. A avaliação tricológica identifica em que fase você está e quais fatores influenciam a sua queda.",
        "Com esse mapa, construo um plano personalizado, que pode combinar diferentes abordagens, com foco em densidade, saúde do fio e acompanhamento contínuo."
      ],
      feedbacks: [
        { texto: "Atendimento sério, explicado passo a passo. Saí da primeira consulta sabendo exatamente o plano.", nome: "Rafael T." },
        { texto: "Eu adiava procurar ajuda. Hoje me arrependo de não ter começado antes.", nome: "Bruno C." }
      ]
    },
    {
      arquivo: "botox", nome: "Botox / Rejuvenescimento", categoria: "botox", resultados: 3,
      resumo: "Suavização das linhas de expressão preservando a naturalidade do olhar e da expressão.",
      subtitulo: "Suavizar sem apagar a sua expressão.",
      textos: [
        "O botox atua nas linhas de expressão e ajuda a prevenir novas marcas, mantendo a pele com aspecto descansado. A aplicação é planejada de acordo com a sua musculatura e o seu jeito de se expressar.",
        "O objetivo é um resultado natural, que preserva a harmonia do rosto e a sua identidade, com avaliação cuidadosa antes de cada aplicação."
      ],
      feedbacks: [
        { texto: "Sutil e elegante. As pessoas dizem que estou ótima, mas ninguém sabe dizer o que mudou.", nome: "Juliana M." },
        { texto: "Ela explicou cada ponto de aplicação e respeitou o que eu queria. Ficou muito natural.", nome: "Renata L." }
      ]
    },
    {
      arquivo: "harmonizacaofacial", nome: "Harmonização Facial Completa", categoria: "preenchimento", resultados: 3,
      resumo: "Equilíbrio entre proporções, contornos e volumes do rosto, com naturalidade e em etapas.",
      subtitulo: "Equilíbrio entre os traços, com naturalidade.",
      textos: [
        "A harmonização facial reúne diferentes técnicas para equilibrar proporções, contornos e volumes do rosto. Tudo começa com uma análise global da face, para entender o que realmente faz sentido para você.",
        "O plano é feito sob medida e pode ser realizado em etapas, sempre respeitando a naturalidade e o seu tempo."
      ],
      feedbacks: [
        { texto: "Fui com receio e saí com a certeza de que estava em boas mãos. O resultado é exatamente o que eu queria.", nome: "Camila A." },
        { texto: "Cada etapa foi bem explicada. Me senti segura do começo ao fim.", nome: "Fernanda P." }
      ]
    },
    {
      arquivo: "preenchimentolabial", nome: "Preenchimento Labial", categoria: "preenchimento", resultados: 3,
      resumo: "Volume e contorno respeitando as proporções do rosto, para um resultado elegante e natural.",
      subtitulo: "Contorno e volume na medida certa.",
      textos: [
        "O preenchimento labial pode definir o contorno, hidratar e devolver volume, respeitando a proporção entre os lábios e o restante do rosto.",
        "A escolha do produto e da técnica é individual, para um resultado delicado, simétrico e com aparência natural."
      ],
      feedbacks: [
        { texto: "Eu tinha medo de ficar artificial. O resultado ficou delicado e do meu jeito.", nome: "Larissa V." },
        { texto: "Atenção aos detalhes em cada etapa. Recomendo de olhos fechados.", nome: "Bianca F." }
      ]
    },
    {
      arquivo: "rinomodelacao", nome: "Rinomodelação", categoria: "preenchimento", resultados: 3,
      resumo: "Refinamento do perfil sem cirurgia, com planejamento individual.",
      subtitulo: "Refinar o perfil, sem cirurgia.",
      textos: [
        "A rinomodelação é um procedimento não cirúrgico que usa preenchimento para corrigir pequenas irregularidades e melhorar a harmonia do nariz em relação ao rosto.",
        "A avaliação define se o procedimento é indicado ao seu caso, e cada detalhe é planejado para um perfil equilibrado e natural."
      ],
      feedbacks: [
        { texto: "Ela foi muito honesta sobre o que era possível. Isso me deu muita confiança.", nome: "Aline S." },
        { texto: "Um resultado discreto, que combinou com o meu rosto.", nome: "Thaís G." }
      ]
    },
    {
      arquivo: "preenchimentomentoniano", nome: "Preenchimento Mentoniano", categoria: "preenchimento", resultados: 3,
      resumo: "Mais equilíbrio para o perfil, com proporção e naturalidade.",
      subtitulo: "Mais equilíbrio para o perfil.",
      textos: [
        "O preenchimento do mento ajuda a projetar e alinhar o queixo, trazendo equilíbrio ao perfil e ao terço inferior do rosto.",
        "A técnica é escolhida conforme a sua anatomia, buscando proporção e naturalidade."
      ],
      feedbacks: [
        { texto: "O perfil ficou mais equilibrado, sem exageros. Exatamente o que eu pedi.", nome: "Gabriel N." },
        { texto: "Tudo explicado com calma. Foi uma experiência muito tranquila.", nome: "Carolina D." }
      ]
    },
    {
      arquivo: "preenchimentomandibular", nome: "Preenchimento Mandibular", categoria: "preenchimento", resultados: 3,
      resumo: "Definição do contorno facial com equilíbrio entre os terços do rosto.",
      subtitulo: "Contorno definido e rosto harmônico.",
      textos: [
        "O preenchimento mandibular valoriza a definição da linha do maxilar, criando um contorno mais marcado e equilibrado.",
        "A aplicação é planejada em conjunto com as demais proporções do rosto, para um resultado elegante e natural."
      ],
      feedbacks: [
        { texto: "Resultado elegante, que realçou o meu rosto sem mudar quem eu sou.", nome: "Priscila H." },
        { texto: "Planejamento cuidadoso e acompanhamento depois. Me senti muito bem cuidada.", nome: "Vanessa K." }
      ]
    }
  ]
};
