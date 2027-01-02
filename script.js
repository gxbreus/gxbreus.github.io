(function(){
  "use strict";

  var translations = {
    "pt-BR": {
      title: "Gabriel Soares | Desenvolvedor Full-Stack e UX/UI Designer",
      description: "Portfólio de Gabriel Soares, desenvolvedor full-stack e UX/UI Designer. Projetos em React, TypeScript, Node.js, Python e Figma.",
      skipLink: "Pular para o conteúdo", brandLabel: "Gabriel Soares, início", navLabel: "Navegação principal",
      navProjects: "Projetos", navExperience: "Experiência", navAbout: "Sobre", navContact: "Contato",
      languageLabel: "Selecionar idioma", themeLabel: "Alternar tema claro/escuro", resumeLink: "Currículo PDF",
      heroKicker: "Desenvolvedor Full-Stack · UX/UI Designer",
      heroTitle: "Gabriel Soares.",
      heroLead: "Sou desenvolvedor full-stack e UX/UI Designer, e estudo Sistemas de Informação na UFLA. Crio produtos digitais do começo ao fim: entendo o problema, desenho as telas e desenvolvo o front-end e a API. Também uso IA e automação para resolver problemas do dia a dia.",
      viewProjects: "Ver projetos", contactMe: "Falar comigo", location: "Lavras, MG, Brasil",
      projectsTitle: "Projetos selecionados", filterLabel: "Filtrar projetos", filterAll: "Todos", mainProject: "Projeto principal",
      sidagroIntro: "O SIDAGRO é o sistema de defesa agropecuária do Instituto Mineiro de Agropecuária. No projeto, trabalho tanto no design das telas quanto na implementação do front-end.",
      sidagroShot: "Entrada de GTA, a guia de trânsito animal, vinda de outro estado: os dados da consulta ficam travados, e a pessoa corrige só o que estiver errado. Protótipo feito em equipe, com dados fictícios.",
      sidagroShotAlt: "Tela do SIDAGRO com os dados do destino somente para leitura e, abaixo, o formulário de correção com um campo alterado",
      sidagroDev: "No React, crio componentes e integro as APIs dos módulos de vacinação, arrecadação, produtos e propriedades.",
      sidagroUx: "No Figma, desenho os fluxos e protótipos que servem de base para a implementação.", prototyping: "Prototipagem",
      vistoriaPill: "DEV · Segurança · Em desenvolvimento",
      vistoriaDescription: "Criei uma ferramenta que testa a segurança e a qualidade de sistemas web e explica cada falha em português simples, com o que fazer para corrigir. Roda no próprio PC, pelo terminal ou por um painel com o andamento ao vivo.",
      alexaPill: "DEV · IA e Serverless", repositoryLink: "repositório ↗", siteLink: "site ↗", betaLink: "versão beta ↗", caseStudyLink: "estudo de caso →",
      alexaDescription: "Criei esta integração para fazer perguntas abertas à OpenAI pela Alexa. O código roda na AWS Lambda, consulta a web e mantém o contexto enquanto a sessão está aberta.",
      brieflyPill: "DEV · IA e Automação",
      brieflyDescription: "Construí no n8n um fluxo que transforma solicitações vagas em briefings estruturados com OpenAI, revisão humana, refinamento por feedback e histórico de decisões.",
      videoPipelinePill: "DEV · Agentes de IA", videoPipelineTitle: "Pipeline de Vídeo com IA", aiAgentsTag: "Agentes de IA",
      videoPipelineDescription: "Coordeno um pipeline de produção de vídeos com agentes de IA no Claude Code: skills e subagentes organizam cada etapa, do roteiro ao vídeo final, e eu reviso o que a IA gera. O conteúdo já passa de 100 mil visualizações somadas nas redes.",
      soMaisUmPill: "Produto próprio · Em produção",
      soMaisUmDescription: "Sou um dos criadores do Só+1, um produto para organizar partidas e quadras de vários esportes, que construo com amigos. Participo de tudo: decisões de produto, design das telas, front-end e API, das áreas de jogador e dono de quadra a estoque, assinaturas, LGPD e notificações em tempo real.",
      valenzaDescription: "Desenvolvo uma aplicação para gestão de talhões, atividades e lotes de café. A nova arquitetura usa React e FastAPI, com rastreabilidade pública por QR Code e cobertura automatizada dos fluxos principais.",
      campusDescription: "Criei uma automação que leva pendências do calendário acadêmico para o Notion e reúne dados do Moodle e do Google Drive.",
      leadershipPill: "UX/UI · Liderança", essayProjectTitle: "Redesign da Plataforma de Redação Inteligente",
      essayProjectDescription: "Como UX/UI Designer e Coordenador de Design, organizei o redesign dos principais fluxos de uma plataforma de correção de redações e preparei o handoff para desenvolvimento.",
      leadershipTag: "Coordenação", gedaiSiteTitle: "Site GEDAI", gedaiSiteDescription: "Implementei o site institucional do GEDAI a partir dos layouts no Figma, com páginas públicas, área interna e interfaces administrativas em React e TypeScript.",
      experienceTitle: "Experiência", gedaiDate: "jul/2025 - atual", gedaiRole: "UI/UX Designer (Bolsista)", gedaiOrg: "FUNDECC / Laboratório GEDAI", gedaiDescription: "No SIDAGRO, desenho interfaces no Figma e implemento o front-end em React, trabalhando diretamente com a equipe do projeto.",
      emakersDate: "jan/2025 - abr/2026", emakersRole: "Designer & Gerente de Marketing", emakersDescription: "Cuidei de marketing, gestão de pessoas e entregas de design. Também liderei o design de uma plataforma de e-commerce para um cliente.",
      aboutTitle: "Sobre", aboutOne: "Gosto de participar do produto inteiro. O <strong>Só+1</strong> é meu e de amigos: decidimos juntos o que construir, e eu vou do design das telas ao front-end e à API. No <strong>SIDAGRO</strong>, começo no Figma e continuo no React.",
      aboutTwo: "Alguns projetos começaram com problemas do meu dia a dia. O <strong>Campus Task Sync</strong> organiza pendências acadêmicas no Notion, e o <strong>Alexa AI Bridge</strong> permite usar a OpenAI pela Alexa sem deixar um computador ligado.",
      toolsTitle: "Ferramentas do dia a dia", aiCloud: "IA e cloud", process: "Processo", automatedTests: "Testes automatizados",
      contactTitle: "Contato", availability: "Procuro oportunidades na área de tecnologia, em qualquer formato: estágio, CLT ou PJ.", footerLocation: "Gabriel Soares · Lavras, MG", footerMade: "Feito por mim em HTML, CSS e JavaScript. Publicado no GitHub Pages.",
      languageStatus: "Idioma alterado para português do Brasil."
    },
    en: {
      title: "Gabriel Soares | Full-Stack Developer and UX/UI Designer",
      description: "Portfolio of Gabriel Soares, a full-stack developer and UX/UI Designer. Projects built with React, TypeScript, Node.js, Python, and Figma.",
      skipLink: "Skip to content", brandLabel: "Gabriel Soares, home", navLabel: "Main navigation",
      navProjects: "Projects", navExperience: "Experience", navAbout: "About", navContact: "Contact",
      languageLabel: "Select language", themeLabel: "Switch light/dark theme", resumeLink: "Resume PDF",
      heroKicker: "Full-Stack Developer · UX/UI Designer",
      heroTitle: "Gabriel Soares.",
      heroLead: "I'm a full-stack developer and UX/UI Designer, studying Information Systems at UFLA. I build digital products from start to finish: I understand the problem, design the interface, and develop the front-end and the API. I also use AI and automation to solve everyday problems.",
      viewProjects: "View projects", contactMe: "Get in touch", location: "Lavras, MG, Brazil",
      projectsTitle: "Selected projects", filterLabel: "Filter projects", filterAll: "All", mainProject: "Featured project",
      sidagroIntro: "SIDAGRO is the animal and plant health system used by Instituto Mineiro de Agropecuária. I work on both the interface design and the front-end implementation.",
      sidagroShot: "Entry of a GTA, Brazil's animal transport permit, issued in another state: data from the lookup stays locked, and the user corrects only what is wrong. Team prototype with fictional data. The interface is in Portuguese.",
      sidagroShotAlt: "SIDAGRO screen with read-only destination data and, below it, the correction form with one changed field",
      sidagroDev: "In React, I build components and integrate APIs for vaccination, revenue, product, and property modules.",
      sidagroUx: "In Figma, I design the flows and prototypes that guide implementation.", prototyping: "Prototyping",
      vistoriaPill: "DEV · Security · In development",
      vistoriaDescription: "I created a tool that tests the security and quality of web systems and explains each issue in plain Portuguese, including how to fix it. It runs on the user's own computer, from the terminal or a dashboard with live progress.",
      alexaPill: "DEV · AI & Serverless", repositoryLink: "repository ↗", siteLink: "site ↗", betaLink: "beta version ↗", caseStudyLink: "case study →",
      alexaDescription: "I built this integration to ask OpenAI open-ended questions through Alexa. It runs on AWS Lambda, searches the web, and keeps context while the session is open.",
      brieflyPill: "DEV · AI & Automation",
      brieflyDescription: "I built an n8n workflow that turns vague requests into structured briefs with OpenAI, human review, feedback-driven refinement, and a decision history.",
      videoPipelinePill: "DEV · AI Agents", videoPipelineTitle: "AI Video Pipeline", aiAgentsTag: "AI Agents",
      videoPipelineDescription: "I coordinate an AI-agent video production pipeline in Claude Code: skills and subagents organize each step, from script to final video, and I review what the AI produces. The content has passed 100,000 combined views across social platforms.",
      soMaisUmPill: "Own product · Live",
      soMaisUmDescription: "I'm one of the creators of Só+1, a product for organizing matches and courts across multiple sports, which I build with friends. I take part in all of it: product decisions, interface design, front-end, and API, from player and court-owner areas to inventory, subscriptions, privacy features, and real-time notifications.",
      valenzaDescription: "I develop an application for managing fields, activities, and coffee lots. Its new architecture uses React and FastAPI, with public QR-code traceability and automated coverage for the main workflows.",
      campusDescription: "I built an automation that sends academic calendar tasks to Notion and brings together data from Moodle and Google Drive.",
      leadershipPill: "UX/UI · Leadership", essayProjectTitle: "Essay Platform Redesign",
      essayProjectDescription: "As UX/UI Designer and Design Coordinator, I organized the redesign of the main workflows for an essay-review platform and prepared the developer handoff.",
      leadershipTag: "Leadership", gedaiSiteTitle: "GEDAI Website", gedaiSiteDescription: "I implemented GEDAI's institutional website from Figma layouts, covering public pages, an internal area, and administrative interfaces in React and TypeScript.",
      experienceTitle: "Experience", gedaiDate: "Jul 2025 - Present", gedaiRole: "UI/UX Designer (Research Fellow)", gedaiOrg: "FUNDECC / GEDAI Laboratory", gedaiDescription: "At SIDAGRO, I design interfaces in Figma and build the front-end in React, working directly with the project team.",
      emakersDate: "Jan 2025 - Apr 2026", emakersRole: "Designer & Marketing Manager", emakersDescription: "I worked on marketing, people management, and design delivery. I also led the design of an e-commerce platform for a client.",
      aboutTitle: "About", aboutOne: "I like being part of the whole product. <strong>Só+1</strong> belongs to me and my friends: we decide together what to build, and I go from interface design to the front-end and the API. At <strong>SIDAGRO</strong>, I start in Figma and continue in React.",
      aboutTwo: "Some projects started with problems from my own routine. <strong>Campus Task Sync</strong> organizes academic tasks in Notion, while <strong>Alexa AI Bridge</strong> makes OpenAI available through Alexa without leaving a computer running.",
      toolsTitle: "Everyday tools", aiCloud: "AI & cloud", process: "Process", automatedTests: "Automated testing",
      contactTitle: "Contact", availability: "I'm looking for opportunities in technology, open to internships, full-time roles, and contract work.", footerLocation: "Gabriel Soares · Lavras, MG, Brazil", footerMade: "Built by me with HTML, CSS, and JavaScript. Published on GitHub Pages.",
      languageStatus: "Language changed to English."
    }
  };

  function applyLanguage(language, announce){
    var selectedLanguage = language === "en" ? "en" : "pt-BR";
    var copy = translations[selectedLanguage];
    document.documentElement.lang = selectedLanguage;
    document.documentElement.setAttribute("data-language", selectedLanguage);
    document.title = copy.title;
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", copy.description);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", selectedLanguage === "en" ? "https://gxbreus.github.io/?lang=en" : "https://gxbreus.github.io/");
    document.querySelectorAll("[data-i18n]").forEach(function(element){
      var key = element.getAttribute("data-i18n");
      if (copy[key]) element.textContent = copy[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function(element){
      var key = element.getAttribute("data-i18n-html");
      if (copy[key]) element.innerHTML = copy[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function(element){
      var key = element.getAttribute("data-i18n-aria");
      if (copy[key]) element.setAttribute("aria-label", copy[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function(image){
      image.alt = copy[image.getAttribute("data-i18n-alt")];
    });
    document.querySelectorAll("[data-language-option]").forEach(function(button){
      var active = button.getAttribute("data-language-option") === selectedLanguage;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-resume-link]").forEach(function(link){
      link.setAttribute("href", selectedLanguage === "en" ? "resume-gabriel-soares.pdf" : "curriculo-gabriel-soares.pdf");
    });
    document.querySelectorAll("[data-case-link]").forEach(function(link){
      var target = link.getAttribute("data-case-link");
      link.setAttribute("href", "case-studies.html" + (selectedLanguage === "en" ? "?lang=en" : "") + "#" + target);
    });
    try{
      localStorage.setItem("language", selectedLanguage);
      var url = new URL(window.location.href);
      if (selectedLanguage === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }catch(e){}
    if (announce){
      var status = document.getElementById("languageStatus");
      if (status) status.textContent = copy.languageStatus;
    }
  }

  var initialLanguage = document.documentElement.getAttribute("data-language") === "en" ? "en" : "pt-BR";
  applyLanguage(initialLanguage, false);
  document.querySelectorAll("[data-language-option]").forEach(function(button){
    button.addEventListener("click", function(){ applyLanguage(button.getAttribute("data-language-option"), true); });
  });

  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".card, .card-hero");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      filterBtns.forEach(function(item){ item.classList.remove("is-active"); item.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-active"); btn.setAttribute("aria-pressed", "true");
      var filter = btn.getAttribute("data-filter");
      cards.forEach(function(card){
        var tracks = (card.getAttribute("data-track") || "").split(" ");
        card.hidden = !(filter === "all" || tracks.indexOf(filter) !== -1);
      });
    });
  });

  var toggle = document.getElementById("themeToggle");
  if (toggle){
    toggle.addEventListener("click", function(){
      var root = document.documentElement;
      var current = root.getAttribute("data-theme");
      var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      var effective = current || (prefersDark ? "dark" : "light");
      var next = effective === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try{ localStorage.setItem("theme", next); }catch(e){}
    });
  }
})();
