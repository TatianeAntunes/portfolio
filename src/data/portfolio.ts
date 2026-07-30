const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const profile = {
  name: "Tatiane Antunes",
  shortName: "Tatiane",
  role: "Desenvolvedora Front-end Jr.",
  location: "Piracicaba - SP",
  availability: "Imediata",
  email: "antunes.tatiane.s@gmail.com",
  whatsapp: "5519999098046",
  github: "https://github.com/TatianeAntunes",
  linkedin: "https://www.linkedin.com/in/tatiane-antunes-devfront-end",
  instagram: "https://www.instagram.com/tatiane.antunes.s/",
  profileImage: asset("/images/tatiDev.png"),
};

export const about =
  "Transformo ideias em aplicações web modernas, responsivas e intuitivas, desenvolvendo soluções que unem tecnologia, estratégia e experiência do usuário para gerar resultados reais. Desenvolvedora Front-end autônoma, com sede em Piracicaba - SP. Sou graduada em Análise e Desenvolvimento de Sistemas pelo Instituto Federal de Educação, Ciência e Tecnologia de São Paulo e atuo criando soluções digitais eficientes. Desafios me motivam, inovação me guia e manter-me à frente das tendências tecnológicas é parte essencial da forma como trabalho.";

export const services = [
  {
    icon: "code",
    title: "Desenvolvimento Web",
    description:
      "Criação de aplicações web modernas e responsivas utilizando as mais recentes tecnologias do mercado.",
    technologies: [
      "React/Next.js",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "APIs RESTful",
      "Cypress",
      "Jest",
      "Testing Library",
      "BrowserStack",
      "Feature Flags",
      "BEMIT",
      "Bootstrap",
      "SCSS",
    ],
  },
  {
    icon: "globe",
    title: "Integração de Sistemas",
    description:
      "Integração de diferentes sistemas e APIs para otimizar processos empresariais.",
    technologies: ["APIs REST", "Make", "Webhooks", "Microserviços", "Prisma", "FastAPI"],
  },
  {
    icon: "paintbrush",
    title: "UI/UX Design",
    description:
      "Design de interfaces modernas e intuitivas focadas na experiência do usuário.",
    technologies: ["Figma", "Prototipagem", "Design System"],
  },
];

type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  articleUrl?: string;
};

export const projects: Project[] = [
  {
    title: "App de Previsão do Tempo com IA",
    category: "Previsão do tempo",
    description:
      "Este é um aplicativo web interativo de previsão do tempo. O usuário pode digitar ou utilizar comandos de voz para buscar uma cidade e visualizar, em tempo real, a temperatura e a umidade local. O grande diferencial é a integração com inteligência artificial, que analisa as condições climáticas e sugere o look ideal para o dia através de um clique.",
    image: asset("/images/app-previsaoIA.jpg"),
    technologies: ["JavaScript", "HTML5", "CSS3", "Node.js", "Integração de IA"],
  },
  {
    title: "Cafeteria com Agente de IA",
    category: "Landing page para cafeteria",
    description:
      "Landing page desenvolvida para uma cafeteria, com seção de boas-vindas, apresentação da marca, cardápio de produtos com preços e localização integrada ao Google Maps. O site conta com um agente de IA integrado, que funciona como assistente virtual para tirar dúvidas e atender os clientes em tempo real.",
    image: asset("/images/projeto-cafeteria-ia.png"),
    technologies: ["JavaScript", "HTML5", "CSS3", "Agente de IA"],
  },
  {
    title: "CSS Gerador com IA",
    category: "Gerador de código com IA",
    description:
      "Ferramenta web que transforma descrições em texto em animações CSS prontas. O usuário digita a forma que imagina — como uma bola pingando — e uma IA integrada interpreta o pedido, gera o código HTML/CSS correspondente e exibe ao mesmo tempo o código gerado e o preview da animação funcionando em tempo real.",
    image: asset("/images/projeto-css-gerador-ia.png"),
    technologies: ["JavaScript", "HTML5", "CSS3", "Integração de IA"],
  },
];

export const education = [
  {
    title: "Faculdade de Análise e Desenvolvimento de Sistemas",
    institution: "Instituto Federal de Educação, Ciência e Tecnologia de São Paulo",
    location: "Piracicaba - SP",
    description:
      "Curso superior que forma profissionais aptos a projetar, desenvolver e manter sistemas e aplicações, unindo tecnologia e inovação para atender às demandas do mercado.",
    status: "Concluído",
  },
  {
    title: "Especialização em Front-end",
    institution: "Udemy",
    location: "Brasil (Remoto)",
    description:
      "Especialização em desenvolvimento frontend moderno com React. Criação de interfaces intuitivas e aplicações web performáticas.",
    status: "Em Andamento",
  },
  {
    title: "Especialização em Front-end",
    institution: "Instituto Hardware BR",
    location: "Presencial",
    description:
      "Especialização em desenvolvimento frontend com JavaScript, HTML5, CSS3, Node.js e frameworks modernos, com foco na construção de aplicações web interativas e com excelente experiência do usuário (UX). Bolsista pelo programa Futuro Digital.",
    status: "Em Andamento",
  },
];

export const experiences = [
  {
    title: "Desenvolvedora Front-end Jr.",
    company: "Grupo Santinoni",
    period: "2025 - atual",
    location: "Presidente Prudente - SP (Presencial)",
    description:
      "Desenvolvimento e aprimoramento de sistemas e automações internos e aplicativos com foco em eficiência operacional e inovação tecnológica.",
    isCurrent: true,
    achievements: [
      "Implementar funcionalidades, corrigir bugs e refatorar códigos garantindo soluções robustas e de alta performance.",
      "Reorganizar bases de dados e criar templates, views e automações no Notion para facilitar o acesso e uso das informações.",
      "Desenvolver automações em Make, Zapier e Apps Script para reduzir tarefas manuais e aumentar produtividade.",
      "Levantar requisitos, criar protótipos e planos de ação para atender às necessidades do negócio.",
      "Executar testes unitários, de integração e manuais, garantindo qualidade e estabilidade das funcionalidades.",
      "Elaborar manuais de uso e registros de mudanças para manter histórico e rastreabilidade das alterações.",
      "Desenvolver e atualizar landing pages, mantendo informações institucionais e campanhas sempre ativas.",
    ],
  },
  {
    title: "Desenvolvedora Front-end Jr.",
    company: "Foregon",
    period: "2022 - 2025",
    location: "Presidente Prudente - SP (Híbrido)",
    description:
      "Desenvolvimento completo de interfaces modernas com foco em experiência do usuário e qualidade de código.",
    isCurrent: false,
    achievements: [
      "Desenvolvimento de componentes em Pug e Lit-html.",
      "Uso do Storybook para desenvolvimento, documentação e teste de componentes isolados.",
      "Criação e manutenção de Design Systems garantindo consistência visual.",
      "Desenvolvimento de experimentos utilizando feature flags.",
      "Criação de layouts responsivos para e-mails.",
      "Implementação de testes automatizados E2E e integração com Cypress, Jest e Testing Library.",
      "Consumo de APIs REST e gerenciamento de estado.",
      "Gerenciamento de pacotes com NPM e controle de versão com Git/GitFlow.",
      "Atuação com metodologias ágeis Scrum e Kanban.",
      "Aplicação do padrão BEMIT para código limpo e organizado.",
      "Testes cross-browser com BrowserStack.",
      "Desenvolvimento responsivo com Bootstrap e SCSS.",
    ],
  },
];

export const curiosityText = [
  "Minha trajetória na tecnologia começou a partir de um olhar atento para as transformações do mundo. Percebi que a tecnologia deixava de ser apenas um diferencial para se tornar parte essencial da vida das pessoas e das empresas. Essa percepção despertou minha curiosidade e me motivou a ingressar no curso de Análise e Desenvolvimento de Sistemas pelo Instituto Federal de Educação, Ciência e Tecnologia de São Paulo, onde descobri minha verdadeira paixão pelo desenvolvimento Front-end.",
  "Foi durante minha especialização no Instituto Hardware BR, por meio de uma bolsa do programa Futuro Digital, que mergulhei de vez no desenvolvimento web. Estudei Lógica de Programação com JavaScript, Orientação a Objetos, HTML, CSS/SASS, Web Services (Client) e fundamentos de UX, construindo a base técnica que sustenta meu trabalho até hoje.",
  "Desde então, mantenho uma rotina constante de aprendizado. Aprofundo meus conhecimentos por meio de cursos na Udemy, desenvolvo novos projetos, atendo clientes como desenvolvedora freelancer e participo ativamente de comunidades como Dev Pira e Agile Campinas e Região, acompanhando tendências, compartilhando experiências e fortalecendo minha conexão com o ecossistema de tecnologia.",
  "Também atuei como Assistente Administrativa na Secretaria Municipal de Educação, experiência que fortaleceu competências em organização, gestão de processos, comunicação e resolução de problemas. O contato com ferramentas como Trello, Microsoft Planner e metodologias ágeis, como Kanban e Scrum, ampliou minha visão sobre colaboração, planejamento e desenvolvimento de projetos.",
  "Antes de atuar no desenvolvimento web, também trabalhei com criação de peças gráficas para o comércio e o varejo utilizando CorelDRAW, Adobe Photoshop e Canva. Desenvolvi materiais para campanhas promocionais, eventos, datas comemorativas e divulgação de produtos, incluindo artes publicadas no Jornal Cidade de Rio Claro para campanha comercial. Essa experiência aprimorou meu olhar para composição visual, tipografia, hierarquia da informação, uso estratégico das cores e comunicação voltada para resultados — conhecimentos que hoje aplico na criação de interfaces mais intuitivas, atrativas e centradas no usuário.",
  "Hoje, atuo como Desenvolvedora Front-end e empreendedora de soluções web, ajudando empresas e profissionais a transformarem ideias em produtos digitais modernos, funcionais e intuitivos. Além do desenvolvimento, realizo a prospecção de clientes, compreendo suas necessidades, proponho soluções personalizadas e acompanho cada projeto do planejamento à entrega, unindo tecnologia, estratégia e experiência do usuário.",
  "Meu foco é criar interfaces responsivas, acessíveis e de alta performance utilizando HTML, CSS/SASS e JavaScript. Desenvolvo componentes reutilizáveis, aplico boas práticas de arquitetura, otimização de desempenho e código limpo, sempre buscando construir aplicações escaláveis e centradas no usuário. Para mim, uma interface bem construída vai além da estética: ela precisa resolver problemas, gerar resultados para o negócio e proporcionar uma experiência memorável para quem a utiliza.",
  "Acredito que uma boa desenvolvedora nunca para de evoluir. Por isso, mantenho uma rotina constante de estudos, desenvolvo novos projetos e estou sempre em busca de desafios que ampliem meus conhecimentos e fortaleçam minha atuação profissional.",
  "Fora do código, busco o equilíbrio que me define: você me encontra correndo em parques, jogando board games com amigos ou passeando com o Sr. Taz. Afinal, cuidar da mente e do corpo também faz parte de quem eu sou.",
  "Acredito que a tecnologia é uma ferramenta para transformar ideias em resultados. É isso que busco entregar em cada projeto: soluções digitais que unam qualidade técnica, experiência do usuário e valor para o negócio.",
];

export const curiosityImages = [
  { src: asset("/images/curiosidade-gastronomia.jpeg"), alt: "Prato de risoto negro com camarão" },
  { src: asset("/images/curiosidade-taz.jpeg"), alt: "Sr. Taz" },
  { src: asset("/images/curiosidade-hackathon.jpeg"), alt: "Evento de tecnologia" },
  { src: asset("/images/curiosidade-xadrez.jpeg"), alt: "Partida de xadrez" },
];

export const galleryImages = [
  { src: asset("/images/curiosidade-gwent.jpeg"), alt: "Partida de Gwent" },
  { src: asset("/images/curiosidade-cafe-chocolate.jpeg"), alt: "Cafezinho e chocolate" },
  { src: asset("/images/curiosidade-patins.jpeg"), alt: "Patinando ao ar livre" },
  { src: asset("/images/curiosidade-cafe-anotacoes.jpeg"), alt: "Cafezinho e anotações" },
  { src: asset("/images/curiosidade-totvs.jpeg"), alt: "Apresentando na TOTVS" },
];

export const curiosities = [
  {
    icon: "cup",
    title: "Adoro um cafezinho",
    description:
      "Aprecio tomar um cafezinho pela manhã e um à tarde.",
  },
  {
    icon: "gamepad",
    title: "Jogatinas de Board Game",
    description:
      "Quando surge uma folguinha, chamo a galera para a jogatina. Os meus board games prediletos são os de estratégia e cooperativos.",
  },
  {
    icon: "palette",
    title: "Corridas em parques",
    description:
      "Me esforço para encaixar na minha rotina um tempo para as minhas corridas ao ar livre. Adoro realizar esta atividade junto à natureza, é revigorante!",
  },
  {
    icon: "heart",
    title: "O Sr. Taz",
    description:
      "Eu moro com um doguinho muito especial e muito inteligente chamado Taz.",
  },
  {
    icon: "music",
    title: "Música para Programar",
    description: "Adoro ouvir músicas instrumentais quando estou trabalhando.",
  },
  {
    icon: "camera",
    title: "Gastronomia Japonesa",
    description:
      "Adoro comida japonesa, mas tudo fica ainda mais especial quando reúno os meus amores para saborearmos juntos um bom prato dessa culinária.",
  },
];
