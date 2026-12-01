const fs = require('fs');
const path = require('path');

const REPO_CONFIG = {
  "repoName": "TaskManager-TEES-Noite",
  "disciplineTitle": "Tópicos Especiais em Engenharia de Software I",
  "turmaLabel": "Turma da Noite",
  "storagePrefix": "taskmanager_tees_noite_",
  "teams": {
    "E1": {
      "id": "E1",
      "name": "Sistema de Gestão Pedagógica (STC)",
      "description": "Sistema web para a gestão pedagógica da rede municipal de ensino de Patos-PB, centralizando o controle de frequência, lançamento de notas e agenda pedagógica para professores e equipes escolares.",
      "po": "Gilvandro Alves Martins",
      "integrantes": "Gilvandro Alves Martins (PO), Taelis Costa de Holanda (Requisitos e UX), Rodrigo da Nóbrega (Requisitos e UX), Thiago Pereira de Sousa (Qualidade e Doc), Erinilson Magno Santos Paulino (Qualidade e Doc)",
      "prototipo": "https://www.figma.com/design/FP8U39nKmd7ZXx4CXlBexY/Arquivo-STC?node-id=0-1&t=XN65AJacee9UW1Lf-1",
      "projects": "https://github.com/users/Gilvandro09am/projects/2/views/3?visibleFields=%5B%22Title%22%2C%22Assignees%22%2C%22Status%22%2C%22Sub-issues+progress%22%2C%22Labels%22%2C417747686%2C417748271%2C417748766%2C415307543%2C417750701%5D",
      "doc": "docs/ESPECIFICACAO_E1_STC.md",
      "issueOption": "E1 - Sistema de Gestão Pedagógica (STC)"
    },
    "E2": {
      "id": "E2",
      "name": "MeuSaldo (Gestão de Gastos Pessoais)",
      "description": "Aplicação web mobile-first para acompanhamento de receitas e despesas com registro rápido em poucos passos, categorização de gastos e alertas visuais de limite mensal (verde, laranja e vermelho).",
      "po": "Thyago Oliveira Diniz",
      "integrantes": "Thyago Oliveira Diniz (PO / Fullstack), Arthur Henrique Alexandre Bezerra (Qualidade e Doc), Weverton Mamede Leite (Requisitos e UX), Ana Luiza Pereira Tenorio (Requisitos e UX / Frontend), Damião da Silva (Qualidade e Doc / Backend)",
      "prototipo": "https://www.figma.com/design/0DHmxuAOckP7nuUfkpxk6D/APPmeuSaldo?node-id=0-1&t=uXAsdVIVsWUb6MfX-1",
      "projects": "https://github.com/users/thyagodnz/projects/2",
      "form": "https://docs.google.com/forms/d/e/1FAIpQLSff6AJW3nrNlzd5RVQh8Lb2t4y5nDya72Js9la7WeDtn7yRag/viewform?usp=publish-editor",
      "doc": "docs/ESPECIFICACAO_E2_MEUSALDO.md",
      "issueOption": "E2 - MeuSaldo (Gastos Pessoais)"
    }
  },
  "examples": {
    "E1": [
      {
        "code": "EX1",
        "teamKey": "E1",
        "risco": "Escopo amplo do sistema escolar (frequência, notas e agenda pedagógica) impedir a entrega funcional no prazo",
        "causaConsequencia": "Se a equipe tentar desenvolver todos os módulos ao mesmo tempo sem definir prioridades, nenhuma funcionalidade fecha completa e testada.",
        "probabilidade": "70%",
        "impacto": "Alto",
        "nivel": "Alto",
        "resposta": "Priorizar primeiro a entrega funcional do módulo principal (lançamento e consulta de frequência), deixando notas e agenda para a sequência.",
        "responsavel": "Gilvandro Alves (PO) e Thiago Pereira (Qualidade)",
        "isExample": true
      }
    ],
    "E2": [
      {
        "code": "EX1",
        "teamKey": "E2",
        "risco": "Dificuldade da equipe para integrar interface responsiva, cálculo de alertas e hospedagem dentro do prazo",
        "causaConsequencia": "Deixar a integração final e testes no ambiente publicado para os últimos dias pode comprometer o funcionamento na apresentação.",
        "probabilidade": "50%",
        "impacto": "Alto",
        "nivel": "Alto",
        "resposta": "Priorizar o cadastro rápido de receitas/despesas com cálculo de saldo e alerta visual básico, publicando versões parciais desde cedo.",
        "responsavel": "Thyago Oliveira (PO/Fullstack) e Arthur Henrique (QA)",
        "isExample": true
      }
    ]
  }
};
const REPO_OWNER = 'uepb-es-projetos';
const REPO_NAME = REPO_CONFIG.repoName;
const DISCIPLINE_TITLE = REPO_CONFIG.disciplineTitle;
const TURMA_LABEL = REPO_CONFIG.turmaLabel;
const STORAGE_PREFIX = REPO_CONFIG.storagePrefix;
const TEAMS = REPO_CONFIG.teams;
const EXAMPLES = REPO_CONFIG.examples;
const ROOT_DIR = path.resolve(__dirname, '..');

const PLATFORM_CATALOG = [
  {
    id: 'les1',
    name: 'Laboratório de Engenharia de Software I',
    shifts: [
      {
        id: 'manha',
        label: 'Manhã',
        repo: 'TaskManager-Manha',
        url: 'https://uepb-es-projetos.github.io/TaskManager-Manha/',
        groups: [
          { id: 'E1', groupLabel: 'Grupo 01', name: 'ConectaPro' },
          { id: 'E2', groupLabel: 'Grupo 02', name: 'Veil' },
          { id: 'E3', groupLabel: 'Grupo 03', name: 'ConnectLAB' },
          { id: 'E4', groupLabel: 'Grupo 04', name: 'Conecta Estágio Patos' },
          { id: 'E5', groupLabel: 'Grupo 05', name: 'ConectaCarreiras' }
        ]
      },
      {
        id: 'noite',
        label: 'Noite',
        repo: 'TaskManager',
        url: 'https://uepb-es-projetos.github.io/TaskManager/',
        groups: [
          { id: 'E1', groupLabel: 'Grupo 01', name: 'Sertão Ágil' },
          { id: 'E2', groupLabel: 'Grupo 02', name: 'DuckTrampos' },
          { id: 'E3', groupLabel: 'Grupo 03', name: 'VagaCerta' },
          { id: 'E4', groupLabel: 'Grupo 04', name: 'Primeira Oportunidade' },
          { id: 'E5', groupLabel: 'Grupo 05', name: 'StarTI' }
        ]
      }
    ]
  },
  {
    id: 'tees1',
    name: 'Tópicos Especiais em Engenharia de Software I',
    shifts: [
      {
        id: 'manha',
        label: 'Manhã',
        repo: 'TaskManager-TEES-Manha',
        url: 'https://uepb-es-projetos.github.io/TaskManager-TEES-Manha/',
        groups: [
          { id: 'E1', groupLabel: 'Grupo 01', name: 'Agendamento de Barbearia' }
        ]
      },
      {
        id: 'noite',
        label: 'Noite',
        repo: 'TaskManager-TEES-Noite',
        url: 'https://uepb-es-projetos.github.io/TaskManager-TEES-Noite/',
        groups: [
          { id: 'E1', groupLabel: 'Grupo 01', name: 'Sistema de Gestão Pedagógica (STC)' },
          { id: 'E2', groupLabel: 'Grupo 02', name: 'MeuSaldo (Gestão de Gastos Pessoais)' }
        ]
      }
    ]
  },
  {
    id: 'es2',
    name: 'Engenharia de Software II',
    shifts: [
      {
        id: 'manha',
        label: 'Manhã',
        repo: 'TaskManager-ES2-Manha',
        url: 'https://uepb-es-projetos.github.io/TaskManager-ES2-Manha/',
        groups: [
          { id: 'P1', groupLabel: 'Grupo 01', name: 'CampusLink ("Vitrine de Estágio")' },
          { id: 'P2', groupLabel: 'Grupo 02', name: 'Nexus Auto' },
          { id: 'P3', groupLabel: 'Grupo 03', name: 'ConectaU' },
          { id: 'P4', groupLabel: 'Grupo 04', name: 'Neo City' }
        ]
      },
      {
        id: 'noite',
        label: 'Noite',
        repo: 'TaskManager-ES2-Noite',
        url: 'https://uepb-es-projetos.github.io/TaskManager-ES2-Noite/',
        groups: [
          { id: 'P1', groupLabel: 'Grupo 01', name: 'Conecta Serviços (Equipe E4)' },
          { id: 'P2', groupLabel: 'Grupo 02', name: 'GetFreela (Equipe Getfreela)' },
          { id: 'P3', groupLabel: 'Grupo 03', name: 'MapVagas' },
          { id: 'P4', groupLabel: 'Grupo 04', name: 'UEPB Connect' },
          { id: 'P5', groupLabel: 'Grupo 05', name: 'Orama' },
          { id: 'P6', groupLabel: 'Grupo 06', name: 'Monitoramento de Vagas (Super Poderosas)' }
        ]
      }
    ]
  }
];

function loadLogoDataUri() {
  const candidates = [
    path.join(ROOT_DIR, 'assets', 'logo_uepb.png'),
    path.join(ROOT_DIR, 'logo_uepb.png')
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      const b64 = fs.readFileSync(p).toString('base64');
      return 'data:image/png;base64,' + b64;
    }
  }
  return '';
}

const MASTER_CSS = `
  :root {
    --uepb-red: #9E1B22;
    --uepb-red-hover: #7E1218;

    --bg-page: #FFFFFF;
    --bg-interactive: #F4F5F7;

    --text-primary: #172B4D;
    --text-secondary: #626F86;
    --border-sep: #DFE1E6;

    --risk-low-text: #216E4E;
    --risk-med-text: #7F5F01;
    --risk-high-text: #AE2E24;

    --matrix-low-bg: #DCFFF1;
    --matrix-low-border: #7EE2B8;
    --matrix-med-bg: #FFF7D6;
    --matrix-med-border: #F5CD47;
    --matrix-high-bg: #FFECEB;
    --matrix-high-border: #FD9891;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background-color: var(--bg-page);
    color: var(--text-primary);
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: var(--uepb-red);
    text-decoration: none;
  }
  a:hover {
    color: var(--uepb-red-hover);
    text-decoration: underline;
  }

  /* 1. Cabeçalho institucional */
  .inst-strip {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    font-size: 11.5px;
    font-weight: 500;
  }

  .inst-strip-inner {
    max-width: 1120px;
    margin: 0 auto;
    padding: 5px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  .inst-strip-title {
    letter-spacing: 0.02em;
    color: #FFFFFF;
  }

  .site-header {
    background-color: #FFFFFF;
    border-bottom: 1px solid var(--border-sep);
  }

  .site-header-inner {
    max-width: 1120px;
    margin: 0 auto;
    padding: 14px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
  }

  .brand-group {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .uepb-logo-img {
    height: 68px;
    width: auto;
    max-width: 100%;
    display: block;
    object-fit: contain;
  }

  .brand-divider {
    width: 1px;
    height: 44px;
    background-color: var(--border-sep);
  }

  .brand-titles {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .brand-discipline {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .brand-sub {
    font-size: 12.5px;
    color: var(--text-secondary);
  }

  /* 2. Navegação horizontal hierárquica (sem menu lateral) */
  .top-nav {
    background-color: #FFFFFF;
    border-bottom: 1px solid var(--border-sep);
    position: relative;
    z-index: 40;
  }

  .top-nav-inner {
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .nav-items-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px;
  }

  .nav-sep {
    color: var(--border-sep);
    font-size: 13px;
    user-select: none;
    padding: 0 2px;
  }

  .nav-item-wrap {
    position: relative;
  }

  .nav-link-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    padding: 10px 8px;
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 500;
    color: var(--text-primary);
    cursor: pointer;
    text-decoration: none;
    border-radius: 0;
  }
  .nav-link-btn:hover {
    background-color: var(--bg-interactive);
    color: var(--uepb-red);
    text-decoration: none;
  }
  .nav-link-btn.is-active {
    color: var(--uepb-red);
    border-bottom-color: var(--uepb-red);
    font-weight: 600;
  }

  .caret-ind {
    font-size: 10px;
    color: var(--text-secondary);
    line-height: 1;
  }

  .nav-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    min-width: 280px;
    max-width: 340px;
    background-color: #FFFFFF;
    border: 1px solid var(--border-sep);
    border-radius: 4px;
    padding: 6px 0;
    display: none;
    z-index: 100;
  }
  .nav-dropdown.open {
    display: block;
  }

  .dd-section-label {
    padding: 6px 14px 4px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .dd-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    text-align: left;
    background: transparent;
    border: none;
    padding: 7px 14px;
    font-family: inherit;
    font-size: 13px;
    color: var(--text-primary);
    cursor: pointer;
    text-decoration: none;
    gap: 8px;
  }
  .dd-item:hover {
    background-color: var(--bg-interactive);
    color: var(--uepb-red);
    text-decoration: none;
  }
  .dd-item.active-item {
    font-weight: 600;
    color: var(--uepb-red);
  }

  .dd-back-btn {
    display: block;
    width: 100%;
    text-align: left;
    background: transparent;
    border: none;
    border-bottom: 1px solid var(--border-sep);
    padding: 7px 14px;
    margin-bottom: 4px;
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    cursor: pointer;
  }
  .dd-back-btn:hover {
    background-color: var(--bg-interactive);
    color: var(--uepb-red);
  }

  .dd-divider {
    height: 1px;
    background-color: var(--border-sep);
    margin: 4px 0;
  }

  .dd-meta-right {
    font-size: 11.5px;
    color: var(--text-secondary);
    flex-shrink: 0;
  }

  .nav-right-utils {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 13px;
  }

  .util-btn {
    background: transparent;
    border: none;
    padding: 4px 6px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-secondary);
    cursor: pointer;
    border-radius: 4px;
  }
  .util-btn:hover {
    background-color: var(--bg-interactive);
    color: var(--text-primary);
  }

  /* Coluna única principal */
  .app-container {
    max-width: 1120px;
    margin: 0 auto;
    padding: 20px 24px 56px;
  }

  /* 3. Breadcrumb */
  .breadcrumb-bar {
    font-size: 13px;
    color: var(--text-secondary);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }

  .breadcrumb-bar a {
    color: var(--text-secondary);
  }
  .breadcrumb-bar a:hover {
    color: var(--uepb-red);
  }
  .breadcrumb-sep {
    color: #97A0AF;
  }
  .breadcrumb-current {
    color: var(--text-primary);
    font-weight: 500;
  }

  .status-line {
    padding: 8px 0;
    margin-bottom: 14px;
    border-bottom: 1px solid var(--border-sep);
    font-size: 13px;
    color: var(--text-secondary);
  }

  .save-feedback-line {
    padding: 8px 12px;
    margin-bottom: 16px;
    background-color: var(--bg-interactive);
    border-left: 3px solid var(--uepb-red);
    border-radius: 3px;
    font-size: 13px;
    color: var(--text-primary);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  /* Títulos e controles */
  .page-header-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: 12px;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--border-sep);
    margin-bottom: 16px;
  }

  .main-h1 {
    font-size: 24px;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .page-subtitle {
    font-size: 13.5px;
    color: var(--text-secondary);
    margin-top: 4px;
    max-width: 82ch;
  }

  .search-input-box {
    width: 260px;
    max-width: 100%;
    background-color: var(--bg-interactive);
    border: 1px solid var(--border-sep);
    border-radius: 4px;
    padding: 6px 10px;
    font-family: inherit;
    font-size: 13.5px;
    color: var(--text-primary);
    outline: none;
  }
  .search-input-box:focus {
    background-color: #FFFFFF;
    border-color: var(--uepb-red);
  }

  /* Listagem inicial em coluna única contínua */
  .home-project-item {
    padding: 16px 0;
    border-bottom: 1px solid var(--border-sep);
  }

  .home-project-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 4px;
  }

  .project-code-text {
    font-size: 12.5px;
    font-weight: 600;
    color: var(--text-secondary);
    margin-right: 8px;
  }

  .home-project-link {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
  }
  .home-project-link:hover {
    color: var(--uepb-red);
  }

  .home-project-desc {
    font-size: 14px;
    color: var(--text-secondary);
    max-width: 85ch;
    margin-bottom: 8px;
  }

  .home-project-meta {
    font-size: 13px;
    color: var(--text-secondary);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .doc-links-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 12px;
    font-size: 13px;
    margin-top: 2px;
  }

  .doc-link-sep {
    color: var(--border-sep);
    user-select: none;
  }

  /* 4. Identificação do projeto + Abas horizontais textuais */
  .project-id-header {
    margin-bottom: 14px;
  }

  .project-meta-kicker {
    font-size: 12.5px;
    font-weight: 600;
    color: var(--text-secondary);
    margin-bottom: 4px;
  }

  .project-tabs-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    border-bottom: 1px solid var(--border-sep);
    margin-bottom: 22px;
  }

  .project-tab-btn {
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    padding: 9px 2px;
    margin-bottom: -1px;
    font-family: inherit;
    font-size: 14px;
    font-weight: 500;
    color: var(--text-secondary);
    cursor: pointer;
    border-radius: 0;
  }
  .project-tab-btn:hover {
    color: var(--text-primary);
  }
  .project-tab-btn.active {
    color: var(--uepb-red);
    border-bottom-color: var(--uepb-red);
    font-weight: 600;
  }

  /* Seções internas em coluna única */
  .doc-section {
    padding: 4px 0 24px;
    margin-bottom: 24px;
    border-bottom: 1px solid var(--border-sep);
  }
  .doc-section:last-child {
    border-bottom: none;
    margin-bottom: 0;
  }

  .section-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 14px;
  }

  .section-h2 {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
  }

  .section-h3 {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
  }

  .section-note {
    font-size: 13px;
    color: var(--text-secondary);
    margin-top: 2px;
  }

  .btn-primary-red {
    display: inline-block;
    background-color: var(--uepb-red);
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 600;
    padding: 6px 14px;
    border: 1px solid var(--uepb-red);
    border-radius: 4px;
    text-decoration: none;
    cursor: pointer;
  }
  .btn-primary-red:hover {
    background-color: var(--uepb-red-hover);
    border-color: var(--uepb-red-hover);
    color: #FFFFFF;
    text-decoration: none;
  }

  .btn-subtle {
    display: inline-block;
    background-color: var(--bg-interactive);
    color: var(--text-primary);
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    padding: 6px 12px;
    border: 1px solid var(--border-sep);
    border-radius: 4px;
    cursor: pointer;
    text-decoration: none;
  }
  .btn-subtle:hover {
    background-color: #EBECF0;
    color: var(--text-primary);
    text-decoration: none;
  }

  .section-actions-group {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  /* 5. Listas e tabelas estilo Jira / documentação técnica */
  table.jira-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13.5px;
    background-color: #FFFFFF;
  }

  table.jira-table th {
    padding: 8px 10px 8px 0;
    border-bottom: 2px solid var(--border-sep);
    text-align: left;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    white-space: nowrap;
  }

  table.jira-table td {
    padding: 10px 10px 10px 0;
    border-bottom: 1px solid var(--border-sep);
    vertical-align: top;
    color: var(--text-primary);
  }

  table.jira-table tbody tr:hover td {
    background-color: #FAFBFC;
  }

  table.jira-table tr:target td {
    background-color: #FFF7D6 !important;
  }

  table.kv-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }
  table.kv-table th,
  table.kv-table td {
    padding: 8px 0;
    border-bottom: 1px solid var(--border-sep);
    text-align: left;
    vertical-align: top;
  }
  table.kv-table th {
    width: 210px;
    font-weight: 600;
    color: var(--text-secondary);
    padding-right: 16px;
  }
  table.kv-table td {
    color: var(--text-primary);
  }

  .members-plain-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .members-plain-list li {
    padding: 8px 0;
    border-bottom: 1px solid var(--border-sep);
    font-size: 14px;
    color: var(--text-primary);
  }
  .members-plain-list li:last-child {
    border-bottom: none;
  }
  .member-role-muted {
    color: var(--text-secondary);
  }

  /* Seção expansível de orientações e exemplo */
  .guide-accordion {
    border-bottom: 1px solid var(--border-sep);
    padding: 10px 0;
    margin-bottom: 22px;
  }

  .guide-summary {
    list-style: none;
    cursor: pointer;
    font-size: 13.5px;
    font-weight: 600;
    color: var(--text-primary);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    user-select: none;
  }
  .guide-summary::-webkit-details-marker {
    display: none;
  }
  .guide-summary::before {
    content: "+";
    display: inline-block;
    width: 14px;
    font-weight: 700;
    color: var(--uepb-red);
    font-size: 15px;
    line-height: 1;
  }
  .guide-accordion[open] > .guide-summary::before {
    content: "−";
  }
  .guide-summary:hover {
    color: var(--uepb-red);
  }

  .guide-body {
    padding-top: 14px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .guide-subheading {
    font-size: 13.5px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 6px;
  }

  .scales-stack {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  /* Matriz 5x5 integrada */
  .matrix-legend-row {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 12.5px;
    color: var(--text-secondary);
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .legend-swatch {
    width: 10px;
    height: 10px;
    display: inline-block;
    border-radius: 2px;
  }
  .swatch-baixo { background-color: var(--matrix-low-bg); border: 1px solid var(--matrix-low-border); }
  .swatch-medio { background-color: var(--matrix-med-bg); border: 1px solid var(--matrix-med-border); }
  .swatch-alto { background-color: var(--matrix-high-bg); border: 1px solid var(--matrix-high-border); }

  .table-scroll-box {
    width: 100%;
    overflow-x: auto;
  }

  table.matrix-table {
    width: 100%;
    min-width: 720px;
    border-collapse: separate;
    border-spacing: 3px;
    table-layout: fixed;
  }

  .matrix-corner-th {
    background-color: var(--bg-interactive);
    color: var(--text-primary);
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    text-align: center;
    vertical-align: middle;
    padding: 8px;
    border: 1px solid var(--border-sep);
    border-radius: 2px;
    width: 110px;
  }

  .matrix-axis-header {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    font-size: 11.5px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-align: center;
    padding: 7px;
    border-radius: 2px;
  }

  .matrix-col-th {
    background-color: var(--bg-interactive);
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 600;
    text-align: center;
    padding: 7px 4px;
    border: 1px solid var(--border-sep);
    border-radius: 2px;
    width: 17.6%;
  }

  .matrix-prob-th {
    background-color: var(--bg-interactive);
    color: var(--text-primary);
    font-size: 12.5px;
    font-weight: 600;
    text-align: center;
    padding: 6px;
    border: 1px solid var(--border-sep);
    border-radius: 2px;
    width: 110px;
  }

  .matrix-cell {
    min-height: 68px;
    vertical-align: middle;
    text-align: center;
    padding: 6px;
    border-radius: 2px;
  }
  .matrix-cell.cell-baixa { background-color: var(--matrix-low-bg) !important; border: 1px solid var(--matrix-low-border) !important; }
  .matrix-cell.cell-media { background-color: var(--matrix-med-bg) !important; border: 1px solid var(--matrix-med-border) !important; }
  .matrix-cell.cell-alta { background-color: var(--matrix-high-bg) !important; border: 1px solid var(--matrix-high-border) !important; }

  .cell-chips-holder {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-height: 48px;
    width: 100%;
    padding: 2px;
  }

  .risk-matrix-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 40px;
    height: 24px;
    padding: 2px 7px;
    background-color: #FFFFFF;
    color: var(--text-primary);
    border: 1px solid var(--text-primary);
    border-radius: 3px;
    font-size: 11.5px;
    font-weight: 600;
    text-decoration: none;
  }
  .risk-matrix-chip.example-chip {
    border-style: dashed;
  }
  .risk-matrix-chip:hover {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border-color: var(--uepb-red);
    text-decoration: none;
  }

  /* Colunas da tabela de riscos */
  .col-id { width: 80px; }
  .col-risco { min-width: 170px; }
  .col-causa { min-width: 170px; }
  .col-prob { width: 92px; }
  .col-imp { width: 104px; }
  .col-nivel { width: 72px; }
  .col-resposta { min-width: 170px; }
  .col-resp { width: 120px; }
  .col-acoes { width: 64px; text-align: right; }

  .risk-id-code {
    font-weight: 600;
    color: var(--text-primary);
    display: block;
  }
  .risk-id-meta {
    font-size: 11px;
    color: var(--text-secondary);
    display: block;
    margin-top: 2px;
  }

  .readonly-cell-text {
    font-size: 13.5px;
    color: var(--text-primary);
    line-height: 1.45;
    white-space: pre-wrap;
  }

  .level-text {
    font-size: 12.5px;
    font-weight: 600;
  }
  .level-baixo { color: var(--risk-low-text); }
  .level-medio { color: var(--risk-med-text); }
  .level-alto { color: var(--risk-high-text); }

  /* Rodapé */
  .site-footer {
    background-color: #FFFFFF;
    border-top: 1px solid var(--border-sep);
    padding: 18px 0;
    margin-top: 28px;
  }

  .site-footer-inner {
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 24px;
    font-size: 12.5px;
    color: var(--text-secondary);
  }

  @media print {
    body { background: #FFFFFF !important; color: #172B4D !important; font-size: 9pt !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .noprint, .inst-strip, .top-nav, .breadcrumb-bar, .project-tabs-bar, .guide-accordion, .section-actions-group, .col-acoes, .save-feedback-line { display: none !important; }
    .app-container { max-width: 100% !important; padding: 0 !important; }
    table.jira-table th, table.jira-table td { padding: 6px !important; }
  }

  @media (max-width: 720px) {
    .inst-strip-inner, .site-header-inner, .top-nav-inner, .app-container, .site-footer-inner {
      padding-left: 16px;
      padding-right: 16px;
    }
    .uepb-logo-img { height: 54px; }
    .brand-divider { display: none; }
    .search-input-box { width: 100%; }
    .nav-dropdown { position: static; max-width: 100%; width: 100%; margin-bottom: 6px; }
    table.kv-table th { width: 140px; }
  }
`;

function generateHtml() {
  const logoSrc = loadLogoDataUri();
  const logoTag = logoSrc ? '<img src="' + logoSrc + '" alt="UEPB" class="uepb-logo-img">' : '';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="0">
<title>${DISCIPLINE_TITLE} - UEPB - ${TURMA_LABEL}</title>
<style>${MASTER_CSS}</style>
</head>
<body>

<div class="inst-strip noprint">
  <div class="inst-strip-inner">
    <span class="inst-strip-title">Universidade Estadual da Paraíba &middot; Campus VII (Patos-PB)</span>
    <span>2026.2</span>
  </div>
</div>

<header class="site-header">
  <div class="site-header-inner">
    <div class="brand-group">
      <a href="index.html" title="Universidade Estadual da Paraíba">
        ${logoTag}
      </a>
      <div class="brand-divider"></div>
      <div class="brand-titles">
        <span class="brand-discipline">${DISCIPLINE_TITLE}</span>
        <span class="brand-sub">${TURMA_LABEL} &middot; Acompanhamento de Projetos e Riscos</span>
      </div>
    </div>
  </div>
</header>

<nav class="top-nav noprint" aria-label="Navegação principal">
  <div class="top-nav-inner">
    <div class="nav-items-bar" id="top-nav-bar">
      <a href="index.html" id="nav-home-link" class="nav-link-btn">Início</a>
      <span class="nav-sep">|</span>
      <div class="nav-item-wrap">
        <button type="button" class="nav-link-btn" id="btn-nav-disciplinas" onclick="toggleNavDropdown('disciplinas', event)">Disciplinas <span class="caret-ind">&#9662;</span></button>
        <div class="nav-dropdown" id="dd-disciplinas"></div>
      </div>
      <span class="nav-sep">|</span>
      <div class="nav-item-wrap">
        <button type="button" class="nav-link-btn" id="btn-nav-turmas" onclick="toggleNavDropdown('turmas', event)">Turmas <span class="caret-ind">&#9662;</span></button>
        <div class="nav-dropdown" id="dd-turmas"></div>
      </div>
      <span class="nav-sep">|</span>
      <div class="nav-item-wrap">
        <button type="button" class="nav-link-btn" id="btn-nav-projetos" onclick="toggleNavDropdown('projetos', event)">Projetos <span class="caret-ind">&#9662;</span></button>
        <div class="nav-dropdown" id="dd-projetos"></div>
      </div>
    </div>
    <div class="nav-right-utils">
      <button type="button" class="util-btn" onclick="fetchRisksData(true)">Atualizar</button>
      <a id="topbar-new-risk-link" class="util-btn" href="https://github.com/${REPO_OWNER}/${REPO_NAME}/issues/new?template=registrar-risco.yml" target="_blank" rel="noopener" onclick="onIssueFormOpened()">Novo risco</a>
    </div>
  </div>
</nav>

<div class="app-container">
  <div id="breadcrumb-bar" class="breadcrumb-bar noprint"></div>
  <div id="status-bar" style="display:none;" class="status-line"></div>
  <main id="app-content"></main>
</div>

<footer class="site-footer">
  <div class="site-footer-inner">
    Professora Rebeca Barbosa Lourenço
  </div>
</footer>

<script>
const DISCIPLINE_TITLE = ${JSON.stringify(DISCIPLINE_TITLE)};
const TURMA_LABEL = ${JSON.stringify(TURMA_LABEL)};
const STORAGE_PREFIX = ${JSON.stringify(STORAGE_PREFIX)};
const REPO_INFO = { owner: ${JSON.stringify(REPO_OWNER)}, repo: ${JSON.stringify(REPO_NAME)} };
const FIRST_TEAM_KEY = ${JSON.stringify(Object.keys(TEAMS)[0])};

const PLATFORM_CATALOG = ${JSON.stringify(PLATFORM_CATALOG, null, 2)};
const TEAMS = ${JSON.stringify(TEAMS, null, 2)};
const DEFAULT_EXAMPLES = ${JSON.stringify(EXAMPLES, null, 2)};

const PROB_ROWS = ["90%", "70%", "50%", "30%", "10%"];
const IMP_COLS = ["Muito Baixo", "Baixo", "Moderado", "Alto", "Muito Alto"];

const MATRIX_LEVELS = {
  "90%": { "Muito Baixo": "Médio", "Baixo": "Médio", "Moderado": "Alto", "Alto": "Alto", "Muito Alto": "Alto" },
  "70%": { "Muito Baixo": "Baixo", "Baixo": "Médio", "Moderado": "Médio", "Alto": "Alto", "Muito Alto": "Alto" },
  "50%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Médio", "Alto": "Alto", "Muito Alto": "Alto" },
  "30%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Médio", "Alto": "Médio", "Muito Alto": "Alto" },
  "10%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Baixo", "Alto": "Baixo", "Muito Alto": "Médio" }
};

const VALID_TABS = ["visao-geral", "equipe", "riscos", "documentacao"];

let allGithubRisks = [];
let syncMeta = { source: "loading", updatedAt: null };
let currentSelectedTeam = null;
let currentActiveTab = "riscos";
let lastPublishedWindowOpenedAt = 0;

let openMenuName = null;
let navDiscStepId = null;
let navShiftStepId = null;

function getCurrentCatalogContext() {
  for (let i = 0; i < PLATFORM_CATALOG.length; i++) {
    const disc = PLATFORM_CATALOG[i];
    for (let j = 0; j < disc.shifts.length; j++) {
      const sh = disc.shifts[j];
      if (sh.repo === REPO_INFO.repo) {
        return { discipline: disc, shift: sh };
      }
    }
  }
  return { discipline: PLATFORM_CATALOG[0], shift: PLATFORM_CATALOG[0].shifts[0] };
}

function deriveGroupLabel(teamKey) {
  const numMatch = String(teamKey || "").match(/(\\d+)/);
  if (numMatch) {
    return "Grupo " + String(numMatch[1]).padStart(2, "0");
  }
  return String(teamKey || "");
}

function cellDomId(prob, imp) {
  return "cell-" + String(prob).replace("%", "") + "-" + String(imp).replace(/\\s+/g, "");
}

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function parseTeamMembers(raw) {
  if (!raw || typeof raw !== "string") return [];
  return raw.split(/,\\s*/).map(function(part) {
    const clean = part.trim();
    const m = clean.match(/^(.*?)\\s*\\(([^)]+)\\)\\s*$/);
    if (m) return { nome: m[1].trim(), funcao: m[2].trim() };
    return { nome: clean, funcao: "" };
  }).filter(function(item) { return Boolean(item.nome); });
}

function getResourceEntries(team) {
  const quadroUrl = team.quadro || team.projects || team.trello || "";
  const list = [];
  if (team.prototipo) {
    const pLabel = team.prototipo.includes("figma")
      ? "Protótipo (Figma)"
      : (team.prototipo.includes("canva")
        ? "Protótipo (Canva)"
        : (team.prototipo.includes("excalidraw") ? "Protótipo (Excalidraw)" : "Protótipo"));
    list.push({ label: pLabel, url: team.prototipo, desc: "Interface e fluxo de telas do projeto" });
  }
  if (quadroUrl) {
    const bLabel = quadroUrl.includes("github")
      ? "Quadro de tarefas (GitHub Projects)"
      : ((quadroUrl.includes("atlassian") || quadroUrl.includes("jira")) ? "Quadro de tarefas (Jira)" : "Quadro de tarefas (Trello)");
    list.push({ label: bLabel, url: quadroUrl, desc: "Acompanhamento de tarefas e entregas da equipe" });
  }
  if (team.sistema) {
    list.push({ label: "Sistema publicado", url: team.sistema, desc: "Versão implantada para visualização e testes" });
  }
  if (team.doc) {
    list.push({
      label: "Especificação técnica",
      url: "https://github.com/" + REPO_INFO.owner + "/" + REPO_INFO.repo + "/blob/main/" + team.doc,
      desc: "Documento técnico completo no repositório (" + team.doc + ")"
    });
  }
  if (team.form || team.formulario) {
    list.push({
      label: "Formulário de pesquisa",
      url: team.form || team.formulario,
      desc: "Instrumento de levantamento de requisitos com usuários"
    });
  }
  return list;
}

function buildResourceLinksHtml(team) {
  return getResourceEntries(team).map(function(item) {
    return '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener">' + escapeHtml(item.label) + '</a>';
  }).join('<span class="doc-link-sep">&middot;</span>');
}

function formatRiskCode(indexZeroBased) {
  return "R" + String(indexZeroBased + 1).padStart(3, "0");
}

function resolveTeamKey(rawText, titleText, labels) {
  const keys = Object.keys(TEAMS);
  const raw = (rawText || "").trim();
  const title = (titleText || "").trim();
  const labelText = Array.isArray(labels)
    ? labels.map(function(l) { return typeof l === "string" ? l : (l.name || ""); }).join(" ")
    : "";

  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    const re = new RegExp("\\\\b" + k + "\\\\b", "i");
    if (re.test(raw)) return k;
  }

  const combined = (raw + " " + title + " " + labelText).toLowerCase();
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    const teamName = (TEAMS[k].name || "").toLowerCase();
    if (teamName && combined.includes(teamName.split("(")[0].trim())) return k;
  }

  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    const re = new RegExp("\\\\b" + k + "\\\\b", "i");
    if (re.test(title) || re.test(labelText)) return k;
  }

  return FIRST_TEAM_KEY;
}

function parseIssueBody(bodyText) {
  const data = {};
  if (!bodyText || typeof bodyText !== "string") return data;
  const text = bodyText.replace(/\\r\\n/g, "\\n").replace(/\\r/g, "\\n");

  let sections = [];
  if (/(?:^|\\n)#{1,6}\\s+/.test(text)) {
    sections = text.split(/(?:^|\\n)#{1,6}\\s+/).filter(Boolean);
  } else {
    sections = text.split(/(?:^|\\n)(?=(?:[#*_\\-\\s]*)(?:Equipe|Time|Projeto|Risco|Causa|Probabilidade|Impacto|Justificativa|Ação|Acao|Resposta|Responsável|Responsavel)\\b)/i).filter(Boolean);
  }

  sections.forEach(function(sec) {
    const lines = sec.trim().split("\\n");
    if (lines.length === 0) return;
    const firstLine = lines[0].trim();
    const match = firstLine.match(/^(?:[#*_\\-\\s]*)(Equipe|Time|Projeto|Risco|Causa|Probabilidade|Impacto|Justificativa|Ação|Acao|Resposta|Responsável|Responsavel)[^:\\n]*[:\\s-]*(.*)$/i);
    let key = "";
    let content = "";

    if (match) {
      key = match[1].toLowerCase();
      const inlineVal = match[2].replace(/[*_#]/g, "").trim();
      const restVal = lines.slice(1).join("\\n").trim();
      content = inlineVal ? (inlineVal + (restVal ? "\\n" + restVal : "")) : restVal;
    } else {
      key = firstLine.toLowerCase().replace(/[*_#]/g, "").trim();
      content = lines.slice(1).join("\\n").trim();
    }

    if (content === "_No response_") content = "";

    if (key.includes("equipe") || key.includes("time") || key.includes("projeto")) {
      data.equipeRaw = content || firstLine;
    } else if (key.includes("risco") && !key.includes("resposta") && !key.includes("ação") && !key.includes("acao")) {
      data.risco = content;
    } else if (key.includes("causa")) {
      data.causaConsequencia = content;
    } else if (key.includes("probabilidade") || key.includes("chance")) {
      const m = (content || firstLine).match(/10%|30%|50%|70%|90%/);
      if (m) data.probabilidade = m[0];
    } else if (key.includes("impacto") || key.includes("gravidade")) {
      const full = (content + " " + firstLine).toLowerCase();
      if (/muito\\s*baixo/i.test(full)) data.impacto = "Muito Baixo";
      else if (/muito\\s*alto/i.test(full)) data.impacto = "Muito Alto";
      else if (/baixo/i.test(full)) data.impacto = "Baixo";
      else if (/moderado/i.test(full)) data.impacto = "Moderado";
      else if (/alto/i.test(full)) data.impacto = "Alto";
    } else if (key.includes("justificativa")) {
      data.justificativa = content;
    } else if (key.includes("resposta") || key.includes("ação") || key.includes("acao") || key.includes("preventiva")) {
      data.resposta = content;
    } else if (key.includes("respons")) {
      data.responsavel = content;
    }
  });

  return data;
}

function formatRiskFromIssue(issue) {
  const parsed = parseIssueBody(issue.body || "");
  const teamKey = resolveTeamKey(parsed.equipeRaw, issue.title, issue.labels);
  const prob = parsed.probabilidade || "50%";
  const imp = parsed.impacto || "Moderado";
  const nivel = (MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) ? MATRIX_LEVELS[prob][imp] : "Médio";
  const cleanTitle = (issue.title || "").replace(/\\[Risco\\]\\s*/i, "").replace(/\\[[EP][1-9]\\]\\s*/i, "").trim();

  return {
    code: "R" + String(issue.number).padStart(3, "0"),
    issueNumber: issue.number,
    issueUrl: issue.html_url,
    authorLogin: issue.user ? issue.user.login : "github",
    teamKey: teamKey,
    risco: parsed.risco || cleanTitle || ("Risco #" + issue.number),
    causaConsequencia: parsed.causaConsequencia || "",
    probabilidade: prob,
    impacto: imp,
    nivel: nivel,
    justificativa: parsed.justificativa || "",
    resposta: parsed.resposta || "",
    responsavel: parsed.responsavel || (issue.user ? "@" + issue.user.login : ""),
    createdAt: issue.created_at,
    isGithub: true
  };
}

function getTeamRisks(teamKey) {
  const published = allGithubRisks
    .filter(function(r) { return r.teamKey === teamKey; })
    .sort(function(a, b) { return new Date(a.createdAt) - new Date(b.createdAt); })
    .map(function(r, idx) {
      return Object.assign({}, r, { code: formatRiskCode(idx) });
    });

  const examples = (DEFAULT_EXAMPLES[teamKey] || []).map(function(ex, idx) {
    return Object.assign({}, ex, {
      code: "EX" + (idx + 1),
      isExample: true
    });
  });

  return {
    published: published,
    examples: examples,
    all: published.length > 0 ? published : examples
  };
}

/* Navegação hierárquica horizontal: Disciplina -> Turno -> Grupo -> Projeto */
function closeAllNavDropdowns() {
  openMenuName = null;
  navDiscStepId = null;
  navShiftStepId = null;
  ["dd-disciplinas", "dd-turmas", "dd-projetos"].forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
  });
}

function toggleNavDropdown(menuName, evt) {
  if (evt && evt.stopPropagation) evt.stopPropagation();
  const wasSame = openMenuName === menuName;
  closeAllNavDropdowns();
  if (wasSame) return;

  openMenuName = menuName;
  renderNavDropdownContent(menuName);
  const el = document.getElementById("dd-" + menuName);
  if (el) el.classList.add("open");
}

function selectDiscInNav(discId, evt) {
  if (evt && evt.stopPropagation) evt.stopPropagation();
  navDiscStepId = discId;
  navShiftStepId = null;
  renderNavDropdownContent("disciplinas");
}

function selectShiftInNav(shiftId, evt) {
  if (evt && evt.stopPropagation) evt.stopPropagation();
  navShiftStepId = shiftId;
  renderNavDropdownContent("disciplinas");
}

function renderNavDropdownContent(menuName) {
  const ctx = getCurrentCatalogContext();
  const dd = document.getElementById("dd-" + menuName);
  if (!dd) return;

  let html = "";

  if (menuName === "disciplinas") {
    if (!navDiscStepId) {
      html += '<div class="dd-section-label">Selecione a disciplina</div>';
      PLATFORM_CATALOG.forEach(function(d) {
        const cls = d.id === ctx.discipline.id ? "dd-item active-item" : "dd-item";
        html += '<button type="button" class="' + cls + '" onclick="selectDiscInNav(\\'' + d.id + '\\', event)"><span>' + escapeHtml(d.name) + '</span><span class="dd-meta-right">&rsaquo;</span></button>';
      });
    } else {
      const disc = PLATFORM_CATALOG.find(function(d) { return d.id === navDiscStepId; }) || ctx.discipline;
      if (!navShiftStepId) {
        html += '<button type="button" class="dd-back-btn" onclick="selectDiscInNav(null, event)">&lsaquo; Disciplinas</button>';
        html += '<div class="dd-section-label">' + escapeHtml(disc.name) + ' &middot; Turnos</div>';
        disc.shifts.forEach(function(s) {
          const isCur = disc.id === ctx.discipline.id && s.id === ctx.shift.id;
          html += '<button type="button" class="dd-item' + (isCur ? ' active-item' : '') + '" onclick="selectShiftInNav(\\'' + s.id + '\\', event)"><span>Turno: ' + escapeHtml(s.label) + '</span><span class="dd-meta-right">&rsaquo;</span></button>';
        });
      } else {
        const sh = disc.shifts.find(function(s) { return s.id === navShiftStepId; }) || disc.shifts[0];
        const isCurrentRepo = sh.repo === REPO_INFO.repo;
        html += '<button type="button" class="dd-back-btn" onclick="selectShiftInNav(null, event)">&lsaquo; ' + escapeHtml(disc.name) + '</button>';
        html += '<a href="' + (isCurrentRepo ? 'index.html' : sh.url) + '" class="dd-item active-item"><span>Ver todos os grupos (' + escapeHtml(sh.label) + ')</span></a>';
        html += '<div class="dd-divider"></div>';
        html += '<div class="dd-section-label">Grupos e Projetos</div>';
        sh.groups.forEach(function(g) {
          const targetHref = isCurrentRepo ? ('?equipe=' + g.id) : (sh.url + '?equipe=' + g.id);
          html += '<a href="' + escapeHtml(targetHref) + '" class="dd-item"><span>' + escapeHtml(g.groupLabel) + ': ' + escapeHtml(g.name) + '</span></a>';
        });
      }
    }
  } else if (menuName === "turmas") {
    html += '<div class="dd-section-label">' + escapeHtml(ctx.discipline.name) + '</div>';
    ctx.discipline.shifts.forEach(function(s) {
      const isCur = s.repo === REPO_INFO.repo;
      const href = isCur ? 'index.html' : s.url;
      html += '<a href="' + escapeHtml(href) + '" class="dd-item' + (isCur ? ' active-item' : '') + '"><span>Turma da ' + escapeHtml(s.label) + '</span><span class="dd-meta-right">' + s.groups.length + (s.groups.length === 1 ? ' grupo' : ' grupos') + '</span></a>';
    });
  } else if (menuName === "projetos") {
    html += '<div class="dd-section-label">Turma da ' + escapeHtml(ctx.shift.label) + '</div>';
    Object.keys(TEAMS).forEach(function(k) {
      const t = TEAMS[k];
      const grp = deriveGroupLabel(t.id);
      const isCur = currentSelectedTeam === k;
      html += '<a href="?equipe=' + escapeHtml(t.id) + '" class="dd-item' + (isCur ? ' active-item' : '') + '"><span>' + escapeHtml(grp) + ' &mdash; ' + escapeHtml(t.name) + '</span></a>';
    });
  }

  dd.innerHTML = html;
}

function updateTopNavAndBreadcrumb() {
  const ctx = getCurrentCatalogContext();
  const homeLink = document.getElementById("nav-home-link");
  const projBtn = document.getElementById("btn-nav-projetos");
  if (homeLink) homeLink.className = currentSelectedTeam ? "nav-link-btn" : "nav-link-btn is-active";
  if (projBtn) projBtn.className = currentSelectedTeam ? "nav-link-btn is-active" : "nav-link-btn";

  const bc = document.getElementById("breadcrumb-bar");
  if (!bc) return;
  let html = '<a href="index.html">' + escapeHtml(ctx.discipline.name) + '</a>';
  html += '<span class="breadcrumb-sep">/</span>';
  html += '<a href="index.html">' + escapeHtml(ctx.shift.label) + '</a>';
  if (currentSelectedTeam && TEAMS[currentSelectedTeam]) {
    const team = TEAMS[currentSelectedTeam];
    html += '<span class="breadcrumb-sep">/</span>';
    html += '<a href="?equipe=' + escapeHtml(team.id) + '">' + escapeHtml(deriveGroupLabel(team.id)) + '</a>';
    html += '<span class="breadcrumb-sep">/</span>';
    html += '<span class="breadcrumb-current">' + escapeHtml(team.name) + '</span>';
  } else {
    html += '<span class="breadcrumb-sep">/</span>';
    html += '<span class="breadcrumb-current">Projetos</span>';
  }
  bc.innerHTML = html;
}

function selectProjectTab(tabId) {
  if (!VALID_TABS.includes(tabId) || !currentSelectedTeam) return;
  currentActiveTab = tabId;
  if (window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set("equipe", currentSelectedTeam);
    url.searchParams.set("aba", tabId);
    window.history.replaceState({}, "", url.toString());
  }
  renderApp();
}

async function fetchAllOpenIssuesFromApi() {
  let all = [];
  let page = 1;
  while (page <= 5) {
    const url = "https://api.github.com/repos/" + REPO_INFO.owner + "/" + REPO_INFO.repo +
      "/issues?state=open&per_page=100&page=" + page + "&_t=" + Date.now();
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("API HTTP " + res.status);
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    all = all.concat(batch.filter(function(i) { return !i.pull_request; }));
    if (batch.length < 100) break;
    page++;
  }
  return all;
}

async function fetchSnapshotJson() {
  const res = await fetch("data/risks.json?_t=" + Date.now(), { cache: "no-store" });
  if (!res.ok) throw new Error("Snapshot HTTP " + res.status);
  return await res.json();
}

async function fetchRisksData(isManualClick) {
  const statusBar = document.getElementById("status-bar");
  if (isManualClick && statusBar) {
    statusBar.style.display = "block";
    statusBar.textContent = "Atualizando registros...";
  }

  let loaded = false;
  try {
    const liveIssues = await fetchAllOpenIssuesFromApi();
    allGithubRisks = liveIssues.map(formatRiskFromIssue);
    syncMeta = { source: "live", updatedAt: new Date().toISOString() };
    loaded = true;
  } catch (apiErr) {
    try {
      const snap = await fetchSnapshotJson();
      if (snap && Array.isArray(snap.issues)) {
        allGithubRisks = snap.issues.map(formatRiskFromIssue);
        syncMeta = { source: "snapshot", updatedAt: snap.updatedAt || null };
        loaded = true;
      }
    } catch (snapErr) {
      console.warn("Falha ao carregar snapshot e API:", apiErr.message, snapErr.message);
    }
  }

  if (statusBar) statusBar.style.display = "none";
  renderApp();

  if (isManualClick) {
    showSaveFeedback(loaded
      ? "Lista de riscos atualizada."
      : "Não foi possível atualizar agora. Tente novamente em instantes.");
  }
}

function showSaveFeedback(message) {
  const banner = document.getElementById("save-feedback");
  if (!banner) return;
  banner.style.display = "flex";
  banner.innerHTML = '<span>' + escapeHtml(message) + '</span><button type="button" style="background:none;border:none;cursor:pointer;font-size:16px;font-weight:bold;color:var(--text-primary);" onclick="this.parentElement.style.display=\\'none\\'">&times;</button>';
  clearTimeout(window.__saveTimeout);
  window.__saveTimeout = setTimeout(function() {
    const b = document.getElementById("save-feedback");
    if (b) b.style.display = "none";
  }, 5000);
}

function handleSearchFilter(term) {
  const query = (term || "").toLowerCase().trim();
  document.querySelectorAll(".home-project-item").forEach(function(row) {
    row.style.display = (!query || row.textContent.toLowerCase().includes(query)) ? "" : "none";
  });
  document.querySelectorAll("#risks-tbody tr[data-code]").forEach(function(row) {
    row.style.display = (!query || row.textContent.toLowerCase().includes(query)) ? "" : "none";
  });
}

function renderApp() {
  const params = new URLSearchParams(window.location.search);
  const rawEq = params.get("equipe") ? params.get("equipe").toUpperCase() : null;
  currentSelectedTeam = (rawEq && TEAMS[rawEq]) ? rawEq : null;

  const rawTab = params.get("aba") ? params.get("aba").toLowerCase() : null;
  if (rawTab && VALID_TABS.includes(rawTab)) {
    currentActiveTab = rawTab;
  } else if (!VALID_TABS.includes(currentActiveTab)) {
    currentActiveTab = "riscos";
  }

  const topbarLink = document.getElementById("topbar-new-risk-link");
  if (topbarLink) {
    topbarLink.href = buildNewIssueUrl(currentSelectedTeam);
  }

  updateTopNavAndBreadcrumb();

  const container = document.getElementById("app-content");
  if (currentSelectedTeam) {
    renderTeamView(currentSelectedTeam, container);
  } else {
    renderHomeView(container);
  }
}

function renderHomeView(container) {
  const keys = Object.keys(TEAMS);
  const totalProjects = keys.length;
  let html = '';

  html += '<div class="page-header-row">';
  html += '  <div>';
  html += '    <h1 class="main-h1">Projetos da turma (' + totalProjects + ')</h1>';
  html += '    <p class="page-subtitle">' + escapeHtml(DISCIPLINE_TITLE) + ' &middot; ' + escapeHtml(TURMA_LABEL) + '</p>';
  html += '  </div>';
  html += '  <input type="text" id="uepb-search-input" class="search-input-box noprint" placeholder="Filtrar por projeto, código ou integrante..." oninput="handleSearchFilter(this.value)">';
  html += '</div>';

  keys.forEach(function(key) {
    const team = TEAMS[key];
    const members = parseTeamMembers(team.integrantes);
    const linksHtml = buildResourceLinksHtml(team);

    html += '<article class="home-project-item">';
    html += '  <div class="home-project-top">';
    html += '    <div>';
    html += '      <span class="project-code-text">' + escapeHtml(deriveGroupLabel(team.id)) + ' (' + escapeHtml(team.id) + ')</span>';
    html += '      <a href="?equipe=' + escapeHtml(team.id) + '" class="home-project-link">' + escapeHtml(team.name) + '</a>';
    html += '    </div>';
    html += '    <a href="?equipe=' + escapeHtml(team.id) + '" class="noprint" style="font-size:13px; font-weight:600;">Abrir projeto</a>';
    html += '  </div>';
    html += '  <p class="home-project-desc">' + escapeHtml(team.description) + '</p>';
    html += '  <div class="home-project-meta">';
    html += '    <div><strong>Product Owner:</strong> ' + escapeHtml(team.po) + '</div>';
    if (members.length > 0) {
      html += '    <div><strong>Equipe:</strong> ' + escapeHtml(members.map(function(m) { return m.nome; }).join(", ")) + '</div>';
    }
    if (linksHtml) {
      html += '    <div class="doc-links-row noprint">' + linksHtml + '</div>';
    }
    html += '  </div>';
    html += '</article>';
  });

  container.innerHTML = html;
}

function renderTeamView(teamKey, container) {
  const team = TEAMS[teamKey];
  const data = getTeamRisks(teamKey);
  const allRisks = data.all;
  const example = (DEFAULT_EXAMPLES[teamKey] && DEFAULT_EXAMPLES[teamKey][0]) ? DEFAULT_EXAMPLES[teamKey][0] : null;
  const members = parseTeamMembers(team.integrantes);
  const resources = getResourceEntries(team);
  const grpLabel = deriveGroupLabel(team.id);

  let html = '';

  // Identificação do projeto
  html += '<div class="project-id-header">';
  html += '  <div class="project-meta-kicker">' + escapeHtml(grpLabel) + ' &middot; Código ' + escapeHtml(team.id) + '</div>';
  html += '  <h1 class="main-h1">' + escapeHtml(team.name) + '</h1>';
  html += '  <p class="page-subtitle">' + escapeHtml(team.description) + '</p>';
  html += '</div>';

  // Abas horizontais textuais
  html += '<div class="project-tabs-bar noprint" role="tablist" aria-label="Módulos do projeto">';
  const tabs = [
    { id: "visao-geral", label: "Visão geral" },
    { id: "equipe", label: "Equipe (" + (members.length || 1) + ")" },
    { id: "riscos", label: "Riscos (" + data.published.length + ")" },
    { id: "documentacao", label: "Documentação" }
  ];
  tabs.forEach(function(tb) {
    const active = currentActiveTab === tb.id;
    html += '  <button type="button" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" class="project-tab-btn' + (active ? ' active' : '') + '" onclick="selectProjectTab(\\'' + tb.id + '\\')">' + escapeHtml(tb.label) + '</button>';
  });
  html += '</div>';

  // Conteúdo correspondente apenas à aba selecionada
  if (currentActiveTab === "visao-geral") {
    html += '<section class="doc-section">';
    html += '  <div class="section-title-row">';
    html += '    <h2 class="section-h2">Visão geral do projeto</h2>';
    html += '    <a href="index.html" class="noprint" style="font-size:13px;">Voltar para a listagem</a>';
    html += '  </div>';
    html += '  <table class="kv-table"><tbody>';
    html += '    <tr><th>Disciplina</th><td>' + escapeHtml(DISCIPLINE_TITLE) + '</td></tr>';
    html += '    <tr><th>Turno</th><td>' + escapeHtml(TURMA_LABEL) + '</td></tr>';
    html += '    <tr><th>Identificação</th><td>' + escapeHtml(grpLabel) + ' (' + escapeHtml(team.id) + ')</td></tr>';
    html += '    <tr><th>Product Owner</th><td>' + escapeHtml(team.po) + '</td></tr>';
    html += '    <tr><th>Integrantes</th><td>' + (members.length || 1) + ' participante(s) &mdash; <button type="button" class="action-text-btn" style="background:none;border:none;color:var(--uepb-red);cursor:pointer;font:inherit;padding:0;" onclick="selectProjectTab(\\'equipe\\')">ver equipe</button></td></tr>';
    html += '    <tr><th>Riscos cadastrados</th><td>' + data.published.length + (data.published.length === 1 ? ' risco registrado' : ' riscos registrados') + ' &mdash; <button type="button" class="action-text-btn" style="background:none;border:none;color:var(--uepb-red);cursor:pointer;font:inherit;padding:0;" onclick="selectProjectTab(\\'riscos\\')">abrir matriz e registros</button></td></tr>';
    html += '    <tr><th>Escopo</th><td>' + escapeHtml(team.description) + '</td></tr>';
    html += '  </tbody></table>';
    html += '</section>';
  } else if (currentActiveTab === "equipe") {
    html += '<section class="doc-section">';
    html += '  <div class="section-title-row">';
    html += '    <h2 class="section-h2">Equipe do projeto</h2>';
    html += '  </div>';
    html += '  <table class="kv-table" style="margin-bottom:18px;"><tbody>';
    html += '    <tr><th>Product Owner</th><td><strong>' + escapeHtml(team.po) + '</strong></td></tr>';
    html += '  </tbody></table>';
    html += '  <h3 class="section-h3" style="margin-bottom:8px;">Integrantes e funções</h3>';
    html += '  <ul class="members-plain-list">';
    if (members.length > 0) {
      members.forEach(function(m) {
        html += '    <li><strong>' + escapeHtml(m.nome) + '</strong>' + (m.funcao ? ' &mdash; <span class="member-role-muted">' + escapeHtml(m.funcao) + '</span>' : '') + '</li>';
      });
    } else {
      html += '    <li>' + escapeHtml(team.integrantes) + '</li>';
    }
    html += '  </ul>';
    html += '</section>';
  } else if (currentActiveTab === "documentacao") {
    html += '<section class="doc-section">';
    html += '  <div class="section-title-row">';
    html += '    <h2 class="section-h2">Documentação e recursos do projeto</h2>';
    html += '  </div>';
    if (resources.length === 0) {
      html += '  <p class="section-note">Nenhum link externo cadastrado para este projeto.</p>';
    } else {
      html += '  <table class="jira-table"><thead><tr>';
      html += '    <th style="width:240px;">Recurso</th>';
      html += '    <th>Descrição</th>';
      html += '    <th style="width:110px; text-align:right;">Acesso</th>';
      html += '  </tr></thead><tbody>';
      resources.forEach(function(item) {
        html += '    <tr>';
        html += '      <td><strong>' + escapeHtml(item.label) + '</strong></td>';
        html += '      <td>' + escapeHtml(item.desc) + '</td>';
        html += '      <td style="text-align:right;"><a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener">Abrir link</a></td>';
        html += '    </tr>';
      });
      html += '  </tbody></table>';
    }
    html += '</section>';
  } else {
    // Aba "riscos"
    html += '<section class="doc-section">';
    html += '  <div class="section-title-row">';
    html += '    <div>';
    html += '      <h2 class="section-h2">Gestão de riscos</h2>';
    html += '      <p class="section-note">Total cadastrado: ' + data.published.length + (data.published.length === 1 ? ' risco' : ' riscos') + '</p>';
    html += '    </div>';
    html += '    <div class="section-actions-group noprint">';
    html += '      <button type="button" class="btn-subtle" onclick="fetchRisksData(true)">Atualizar</button>';
    html += '      <button type="button" class="btn-subtle" onclick="exportTeamJson(\\'' + teamKey + '\\')">Baixar JSON</button>';
    html += '      <button type="button" class="btn-subtle" onclick="window.print()">Imprimir / PDF</button>';
    html += '      <a href="' + escapeHtml(buildNewIssueUrl(teamKey)) + '" target="_blank" rel="noopener" class="btn-primary-red" onclick="onIssueFormOpened()">Cadastrar risco</a>';
    html += '    </div>';
    html += '  </div>';

    html += '  <div id="save-feedback" class="save-feedback-line" style="display:none;"></div>';

    // Seção expansível de orientações e exemplo (inicialmente recolhida)
    html += '  <details class="guide-accordion noprint">';
    html += '    <summary class="guide-summary">Orientações e exemplo de preenchimento</summary>';
    html += '    <div class="guide-body">';

    if (example) {
      const exLvlCls = (example.nivel === "Baixo") ? "level-baixo" : ((example.nivel === "Alto") ? "level-alto" : "level-medio");
      html += '      <div>';
      html += '        <div class="guide-subheading">Exemplo de preenchimento</div>';
      html += '        <table class="kv-table"><tbody>';
      html += '          <tr><th>Risco</th><td>' + escapeHtml(example.risco) + '</td></tr>';
      html += '          <tr><th>Causa e consequência</th><td>' + escapeHtml(example.causaConsequencia) + '</td></tr>';
      html += '          <tr><th>Probabilidade e impacto</th><td>' + escapeHtml(example.probabilidade) + ' &middot; ' + escapeHtml(example.impacto) + ' (<span class="level-text ' + exLvlCls + '">' + escapeHtml(example.nivel) + '</span>)</td></tr>';
      html += '          <tr><th>Ação preventiva</th><td>' + escapeHtml(example.resposta) + '</td></tr>';
      html += '          <tr><th>Responsável</th><td>' + escapeHtml(example.responsavel) + '</td></tr>';
      html += '        </tbody></table>';
      html += '      </div>';
    }

    html += '      <div class="scales-stack">';
    html += '        <div>';
    html += '          <div class="guide-subheading">Escala de probabilidade (chance de ocorrência)</div>';
    html += '          <table class="jira-table"><thead><tr><th style="width:80px;">Chance</th><th style="width:120px;">Nível</th><th>Critério</th></tr></thead><tbody>';
    html += '            <tr><td><strong>10%</strong></td><td>Muito Baixa</td><td>Incerteza mínima; equipe domina a técnica.</td></tr>';
    html += '            <tr><td><strong>30%</strong></td><td>Baixa</td><td>Pouca probabilidade de impacto adverso.</td></tr>';
    html += '            <tr><td><strong>50%</strong></td><td>Média</td><td>Pode ocorrer por prazos curtos ou requisitos em aberto.</td></tr>';
    html += '            <tr><td><strong>70%</strong></td><td>Alta</td><td>Tecnologia nova ou dependência externa.</td></tr>';
    html += '            <tr><td><strong>90%</strong></td><td>Muito Alta</td><td>Quase certeza sem mitigação imediata.</td></tr>';
    html += '          </tbody></table>';
    html += '        </div>';
    html += '        <div>';
    html += '          <div class="guide-subheading">Escala de impacto (gravidade para o projeto)</div>';
    html += '          <table class="jira-table"><thead><tr><th style="width:140px;">Gravidade</th><th>Efeito observado</th></tr></thead><tbody>';
    html += '            <tr><td><strong>Muito Baixo</strong></td><td>Ajuste simples e rápido, sem atrasos.</td></tr>';
    html += '            <tr><td><strong>Baixo</strong></td><td>Pequeno retrabalho resolvido em poucas horas.</td></tr>';
    html += '            <tr><td><strong>Moderado</strong></td><td>Atrasa entrega parcial ou exige refatoração.</td></tr>';
    html += '            <tr><td><strong>Alto</strong></td><td>Compromete entrega crítica ou quebra fluxo principal.</td></tr>';
    html += '            <tr><td><strong>Muito Alto</strong></td><td>Inviabiliza a entrega ou compromete o sistema todo.</td></tr>';
    html += '          </tbody></table>';
    html += '        </div>';
    html += '      </div>';

    html += '    </div>';
    html += '  </details>';

    // Matriz 5x5
    html += '  <div class="doc-section" style="padding-top:0;">';
    html += '    <div class="section-title-row">';
    html += '      <div>';
    html += '        <h3 class="section-h3">Matriz de probabilidade e impacto (5x5)</h3>';
    html += '        <p class="section-note">Distribuição dos riscos cadastrados (R001, R002...) conforme probabilidade e impacto.</p>';
    html += '      </div>';
    html += '      <div class="matrix-legend-row noprint">';
    html += '        <span class="legend-item"><span class="legend-swatch swatch-baixo"></span> Baixo</span>';
    html += '        <span class="legend-item"><span class="legend-swatch swatch-medio"></span> Médio</span>';
    html += '        <span class="legend-item"><span class="legend-swatch swatch-alto"></span> Alto</span>';
    html += '      </div>';
    html += '    </div>';

    html += '    <div class="table-scroll-box">';
    html += '      <table class="matrix-table"><thead>';
    html += '        <tr><th rowspan="2" class="matrix-corner-th">Probabilidade</th><th colspan="5" class="matrix-axis-header">Impacto (Gravidade para o Projeto de Software)</th></tr>';
    html += '        <tr>';
    IMP_COLS.forEach(function(imp) { html += '<th class="matrix-col-th">' + imp + '</th>'; });
    html += '        </tr></thead><tbody>';

    PROB_ROWS.forEach(function(prob) {
      html += '        <tr><th class="matrix-prob-th">' + prob + '</th>';
      IMP_COLS.forEach(function(imp) {
        const level = MATRIX_LEVELS[prob][imp];
        const cls = (level === "Baixo") ? "cell-baixa" : ((level === "Alto") ? "cell-alta" : "cell-media");
        const cellRisks = allRisks.filter(function(r) { return r.probabilidade === prob && r.impacto === imp; });
        html += '<td class="matrix-cell ' + cls + '"><div class="cell-chips-holder" id="' + cellDomId(prob, imp) + '">';
        cellRisks.forEach(function(r) {
          const chipCls = r.isExample ? "risk-matrix-chip example-chip" : "risk-matrix-chip";
          html += '<a href="#row-' + escapeHtml(r.code) + '" class="' + chipCls + '" title="' + escapeHtml(r.code + ': ' + r.risco) + '">' + escapeHtml(r.code) + '</a>';
        });
        html += '</div></td>';
      });
      html += '        </tr>';
    });

    html += '      </tbody></table>';
    html += '    </div>';
    html += '  </div>';

    // Registro dos riscos cadastrados (tabela estilo Jira)
    html += '  <div class="doc-section" style="padding-top:0;">';
    html += '    <div class="section-title-row">';
    html += '      <div>';
    html += '        <h3 class="section-h3">Registro dos riscos cadastrados</h3>';
    html += '      </div>';
    html += '      <input type="text" class="search-input-box noprint" placeholder="Filtrar riscos na tabela..." oninput="handleSearchFilter(this.value)">';
    html += '    </div>';

    html += '    <div class="table-scroll-box"><table class="jira-table"><thead><tr>';
    html += '      <th class="col-id">ID</th>';
    html += '      <th class="col-risco">Risco identificado</th>';
    html += '      <th class="col-causa">Causa e consequência</th>';
    html += '      <th class="col-prob">Probabilidade</th>';
    html += '      <th class="col-imp">Impacto</th>';
    html += '      <th class="col-nivel">Nível</th>';
    html += '      <th class="col-resposta">Ação preventiva</th>';
    html += '      <th class="col-resp">Responsável</th>';
    html += '      <th class="col-acoes noprint">Ações</th>';
    html += '    </tr></thead><tbody id="risks-tbody">';

    if (allRisks.length === 0) {
      html += '    <tr><td colspan="9" style="text-align:center; padding:22px 0; color:var(--text-secondary);">';
      html += '      Nenhum risco registrado para esta equipe ainda. Clique em <strong>Cadastrar risco</strong> para adicionar o primeiro.';
      html += '    </td></tr>';
    } else {
      allRisks.forEach(function(r) {
        html += renderRiskRowHtml(teamKey, r);
      });
    }

    html += '    </tbody></table></div>';
    html += '  </div>';
    html += '</section>';
  }

  container.innerHTML = html;
}

function renderRiskRowHtml(teamKey, r) {
  const lvlCls = (r.nivel === "Baixo") ? "level-baixo" : ((r.nivel === "Alto") ? "level-alto" : "level-medio");
  const idSub = r.isExample
    ? '<span class="risk-id-meta">Exemplo</span>'
    : '<span class="risk-id-meta">@' + escapeHtml(r.authorLogin) + '</span>';
  const actionCell = r.isExample
    ? '<span class="risk-id-meta">Referência</span>'
    : '<a href="' + escapeHtml(r.issueUrl) + '" target="_blank" rel="noopener" title="Editar ou comentar registro">Editar</a>';

  let h = '<tr id="row-' + escapeHtml(r.code) + '" data-code="' + escapeHtml(r.code) + '">';
  h += '  <td><span class="risk-id-code">' + escapeHtml(r.code) + '</span>' + idSub + '</td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.risco) + '</div></td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.causaConsequencia || '-') + '</div></td>';
  h += '  <td>' + escapeHtml(r.probabilidade) + '</td>';
  h += '  <td>' + escapeHtml(r.impacto) + '</td>';
  h += '  <td><span class="level-text ' + lvlCls + '">' + escapeHtml(r.nivel) + '</span></td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.resposta || '-') + '</div></td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.responsavel || '-') + '</div></td>';
  h += '  <td class="col-acoes noprint">' + actionCell + '</td>';
  h += '</tr>';
  return h;
}

function buildNewIssueUrl(teamKey) {
  const team = teamKey && TEAMS[teamKey] ? TEAMS[teamKey] : null;
  const params = new URLSearchParams({ template: "registrar-risco.yml" });
  if (team) {
    params.set("equipe", team.issueOption || team.id);
    params.set("title", "[" + team.id + "] ");
  }
  return "https://github.com/" + REPO_INFO.owner + "/" + REPO_INFO.repo + "/issues/new?" + params.toString();
}

function onIssueFormOpened() {
  lastPublishedWindowOpenedAt = Date.now();
}

function exportTeamJson(teamKey) {
  const team = TEAMS[teamKey];
  const data = getTeamRisks(teamKey);
  const payload = {
    projeto: team.name,
    equipe: team.integrantes,
    data: new Date().toISOString().slice(0, 10),
    riscos: data.all.map(function(r) {
      return {
        id: r.code,
        risco: r.risco,
        causaConsequencia: r.causaConsequencia,
        probabilidade: r.probabilidade,
        impacto: r.impacto,
        nivel: r.nivel,
        resposta: r.resposta,
        responsavel: r.responsavel
      };
    })
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "riscos-" + teamKey.toLowerCase() + ".json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

document.addEventListener("click", function(e) {
  if (!e.target.closest || !e.target.closest(".nav-item-wrap")) {
    closeAllNavDropdowns();
  }
});

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    closeAllNavDropdowns();
  }
});

window.addEventListener("focus", function() {
  if (lastPublishedWindowOpenedAt && (Date.now() - lastPublishedWindowOpenedAt) < 600000) {
    lastPublishedWindowOpenedAt = 0;
    setTimeout(function() { fetchRisksData(false); }, 1200);
  }
});

window.addEventListener("DOMContentLoaded", function() {
  fetchRisksData(false);
});
</script>
</body>
</html>`;
}

const outPath = path.join(ROOT_DIR, 'index.html');
fs.writeFileSync(outPath, generateHtml(), 'utf8');
console.log('Generated index.html successfully at:', outPath);
