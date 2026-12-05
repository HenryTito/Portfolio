import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,

 
  threejs,
  replica,
  fatec,
  travia,
  vendas,
  newe,
  mysql,
  java,
  csharp,
  newMy,
  elo,
  alura,
  fatecLogo,
  freelancer,
  av2,
  biggerIcon,
  linked,
  zap,
  exp,
  proa,
  adaptab,
  trabalheq,
  coms,
  defesacivil

 

} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "Sobre",
  },
  {
    id: "work",
    title: "Trabalho",
  },
  {
    id: "contact",
    title: "Contato",
  },
];

const services = [
  {
    title: "Desenvolvedor Frontend",
    icon: web,
  },
  {
    title: "Desenvolvedor DevOps",
    icon: mobile,
  },
  {
    title: "Desenvolvedor Backend",
    icon: backend,
  },
  {
    title: "Arquitetura de Software",
    icon: creator,
  },
  {
    title:"Comunicativo",
    icon:coms,
  },
  {
    title:"Trabalho em equipe",
    icon:trabalheq,
  },
  {
    title:"Proativo",
    icon:proa,
  },
  {
    title:"Adaptativo",
    icon:adaptab,
  }
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySQL",
    icon: newMy,
  },
  {
    name: "csharp",
    icon: csharp,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Ensino Médio",
    company_name: "Elo Educacional",
    icon: elo,
    iconBg: "#383E56",
    date: "Janeiro 2022 - Dezembro 2024",
    points: [
      "Conclusão do Ensino Médio com início da trajetória na área de tecnologia.",
      "Primeiros estudos em programação, com foco principal em desenvolvimento Frontend.",
      "Desenvolvimento de diversos projetos práticos para consolidar lógica e fundamentos web.",
      "Criação de um site institucional para divulgação da Feira do Conhecimento do colégio.",
    ],
  },
  {
    title: "Desenvolvedor Backend",
    company_name: "Alura",
    icon: alura,
    iconBg: "#383E56",
    date: "Jan 2023 - Dezembro 2024",
    points: [
      "Aprofundamento em desenvolvimento Backend, computação em nuvem e práticas DevOps.",
      "Experiência com Docker, ambientes containerizados e deploy de aplicações na AWS e GCP.",
      "Desenvolvimento de projetos completos com bancos de dados relacionais e APIs REST.",
      "Participação em imersões técnicas envolvendo automação, fullstack e integração em nuvem.",
    ],
  },
  {
    title: "Freelancer",
    company_name: "",
    icon: freelancer,
    iconBg: "#383E56",
    date: "Jan 2023 - Jan 2025",
    points: [
      "Atuação em trabalhos independentes para clientes externos, com foco em soluções sob demanda.",
      "Destaque para o projeto Travia, sistema de análise de tráfego com IA financiado por professor do ITA (Instituto Tecnológico de Aeronáutica).",
      "Desenvolvimento de sistema de controle de vendas em Java com integração a banco de dados.",
      "Criação de automação de cadastros corporativos com Python, incluindo integração com chatbot.",
    ],
  },
  {
    title: "Desenvolvedor FullStack",
    company_name: "Fatec",
    icon: fatecLogo,
    iconBg: "#383E56",
    date: "Fev 2025 - Presente",
    points: [
      "Ingresso na Fatec em janeiro de 2025, atualmente cursando o 3º semestre.",
      "Evolução significativa das hard skills técnicas e aprofundamento das soft skills.",
      "Experiência em trabalhos em equipe utilizando metodologia ágil Scrum.",
      "Desenvolvimento de projetos acadêmicos e independentes com foco em soluções completas.",
    ],
  },
];






const projects = [
  {
    name: "Plataforma Newe",
    description:
      `Plataforma web corporativa desenvolvida em equipe para a empresa de logística Newe, com o objetivo de centralizar processos internos, aumentar a segurança das informações e otimizar a gestão de usuários. Atuei em todas as etapas do desenvolvimento, participando da definição dos requisitos, modelagem da solução e implementação dos módulos principais. No backend, desenvolvi a arquitetura MVC, sistema de autenticação e autorização baseado em tokens JWT, gerenciamento de usuários, sistema de lembretes automatizados e controle de migrations para versionamento do banco de dados. No frontend, participei da prototação das telas no Figma e da implementação das interfaces responsivas. Também fui responsável pela containerização da aplicação com Docker e configuração do ambiente de hospedagem na AWS. O projeto foi conduzido utilizando metodologia Scrum, exigindo colaboração constante com a equipe, alinhamento de demandas e comunicação eficiente para entrega contínua de valor ao cliente.`,
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
      {
        name: "Trabalho em Equipe",
        color: "orange-text-gradient",
      },
    ],
    image: newe,
    source_code_link:
      "https://github.com/Kernel-Panic-FatecSjc/KernelPanic-2DSM-API",
  },

  {
    name: "Análise Comercial SP",
    description:
      `Plataforma de Business Intelligence desenvolvida em equipe para análise e visualização de dados comerciais do Estado de São Paulo. O projeto envolveu a coleta, tratamento e normalização de mais de 12 milhões de registros, transformando grandes volumes de dados brutos em informações estratégicas para tomada de decisão. Atuei na modelagem e administração do banco de dados MySQL, construção de consultas otimizadas para processamento de grandes datasets e desenvolvimento de APIs em Python utilizando Flask. Também implementei filtros dinâmicos, rotinas de processamento de dados e mecanismos de integração entre backend e frontend. Além disso, participei da containerização da aplicação com Docker e do deploy em instâncias AWS EC2. O desafio de trabalhar com dados em larga escala fortaleceu minha capacidade analítica, atenção à performance e resolução de problemas complexos.`,
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "pandas",
        color: "green-text-gradient",
      },
      {
        name: "colab",
        color: "pink-text-gradient",
      },
      {
        name: "Resolução de Problemas",
        color: "orange-text-gradient",
      },
    ],
    image: exp,
    source_code_link:
      "https://github.com/Kernel-Panic-FatecSjc/KernelPanic-1DSM-API",
  },

  {
    name: "Travia",
    description:
      `Sistema de monitoramento inteligente de tráfego urbano desenvolvido em parceria com um professor do ITA (Instituto Tecnológico de Aeronáutica), utilizando Inteligência Artificial para reconhecimento automático de veículos em imagens aéreas. O projeto processou mais de 10 mil imagens para identificação e contagem de veículos, permitindo análises sobre fluxo viário e mobilidade urbana. Fui responsável pela preparação e validação dos dados utilizados no treinamento dos modelos, realizando a rotulação das imagens no CVAT, padronização dos datasets com Python e controle da qualidade das anotações. Também participei do treinamento dos modelos YOLOv8 no Google Colab e do desenvolvimento da aplicação responsável pela detecção e contagem automática dos veículos. A necessidade de garantir precisão nos resultados exigiu atenção aos detalhes, organização dos processos e constante validação dos dados utilizados no treinamento da IA.`,
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "cvat",
        color: "green-text-gradient",
      },
      {
        name: "yolov8",
        color: "pink-text-gradient",
      },
      {
        name: "Atenção aos Detalhes",
        color: "orange-text-gradient",
      },
    ],
    image: travia,
    source_code_link: "https://github.com/",
  },

  {
    name: "Sistema de Vendas",
    description:
      `Sistema desktop de gestão comercial desenvolvido com Java Swing e MySQL, projetado para controlar processos de vendas, estoque e cadastro de clientes. A aplicação foi estruturada seguindo o padrão MVC e utilizando DAO para abstração da camada de persistência de dados. Implementei funcionalidades de autenticação com diferentes níveis de acesso, CRUD completo de produtos, clientes e fornecedores, controle de estoque em tempo real, histórico de vendas e emissão de relatórios gerenciais. Também integrei a aplicação a um WebService para consulta automática de CEP, melhorando a experiência do usuário durante os cadastros. O projeto permitiu aprofundar conhecimentos em orientação a objetos, modelagem de sistemas e organização de regras de negócio em aplicações desktop robustas.`,
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "mysql",
        color: "green-text-gradient",
      },
      {
        name: "swing",
        color: "pink-text-gradient",
      },
      {
        name: "Organização",
        color: "orange-text-gradient",
      },
    ],
    image: vendas,
    source_code_link: "https://github.com/",
  },

  {
    name: "Aerocode",
    description:
      `Sistema web de gestão de produção aeronáutica desenvolvido para centralizar informações operacionais, melhorar o acompanhamento de processos e facilitar a tomada de decisão. Atuei no desenvolvimento full stack da aplicação utilizando Next.js, Node.js, Express e TypeScript, seguindo princípios de arquitetura MVC e boas práticas de desenvolvimento. Fui responsável pela modelagem do banco de dados relacional, implementação das APIs REST, autenticação de usuários e integração com MySQL através do Prisma ORM. Também desenvolvi interfaces responsivas voltadas para produtividade e usabilidade, garantindo uma experiência consistente entre diferentes dispositivos. O projeto fortaleceu minha capacidade de transformar requisitos complexos em soluções estruturadas, além de ampliar minha visão sistêmica sobre processos de negócio e desenvolvimento de software.`,
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "mysql/prisma",
        color: "pink-text-gradient",
      },
      {
        name: "Visão Sistêmica",
        color: "orange-text-gradient",
      },
    ],
    image: av2,
    source_code_link: "https://github.com/",
  },

  {
    name: "Réplica Spotify",
    description:
      `Aplicação web inspirada no Spotify desenvolvida com React e TypeScript, com foco na reprodução de músicas, gerenciamento de playlists e experiência moderna de streaming. O projeto foi construído utilizando uma arquitetura escalável baseada em componentes reutilizáveis, integração com APIs, banco de dados relacional e armazenamento de arquivos em nuvem para gerenciamento de conteúdo multimídia. Participei da implementação das interfaces responsivas, gerenciamento de estado da aplicação, integração entre frontend e backend e organização da estrutura do projeto visando escalabilidade e manutenção futura. O desenvolvimento permitiu aprofundar conhecimentos em aplicações SPA, boas práticas de frontend e experiência do usuário, além de estimular a criatividade na construção de interfaces inspiradas em produtos utilizados por milhões de pessoas.`,
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "postgreSQL",
        color: "pink-text-gradient",
      },
      {
        name: "Criatividade",
        color: "orange-text-gradient",
      },
    ],
    image: replica,
    source_code_link: "https://github.com/",
  },
  {
    name: "Sistema de Monitoramento da Defesa Civil",
    description:
      `Plataforma de monitoramento e alertas de desastres naturais desenvolvida em equipe no 4º semestre da Fatec, em parceria com a Tecsus, para atender Defesas Civis municipais. Recebe telemetria de estações meteorológicas e sensores via MQTT, exibe dashboards e relatórios, dispara alertas configuráveis por limites em tempo real e conta com controle de acesso, auditoria e gestão de licitações e contratos. Desenvolvido com NestJS, Prisma, PostgreSQL, Next.js e Tailwind CSS.`,
    tags: [
      {
        name: "nestjs",
        color: "blue-text-gradient",
      },
      {
        name: "nextjs",
        color: "green-text-gradient",
      },
      {
        name: "postgreSQL",
        color: "pink-text-gradient",
      },
      {
        name: "Trabalho em Equipe",
        color: "orange-text-gradient",
      },
    ],
    image: defesacivil,
    source_code_link:
      "https://github.com/Kernel-Panic-FatecSjc/KP-4DSM-API",
  },
];

const underNav = [{
  name:'github',
  icon: biggerIcon,
  link:'https://github.com/HenryTito'
},
{
  name:'linkedIn',
  icon:linked,
  link:'https://www.linkedin.com/in/henry-tito-989b4b354/'
},
{
name:'whatsapp',
icon:zap,
link:'https://wa.me/5512991358590'

}


]



export { services, technologies, experiences, projects, underNav };