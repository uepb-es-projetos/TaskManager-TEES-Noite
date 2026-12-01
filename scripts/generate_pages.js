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

    --text-primary: #111111;
    --text-secondary: #222222;
    --text-muted: #555555;

    --bg-page: #FFFFFF;
    --border-subtle: #E5E5E5;
    --border-strong: #111111;

    --risk-low-text: #166534;
    --risk-med-text: #854D0E;
    --risk-high-text: #9E1B22;

    --matrix-low-bg: #86EFAC;
    --matrix-low-border: #4ADE80;
    --matrix-med-bg: #FDE047;
    --matrix-med-border: #EAB308;
    --matrix-high-bg: #F87171;
    --matrix-high-border: #EF4444;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background-color: var(--bg-page);
    color: var(--text-primary);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    font-size: 14px;
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: var(--uepb-red);
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
    color: var(--uepb-red-hover);
  }

  /* Barra institucional superior */
  .inst-topbar {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    font-size: 11px;
  }

  .inst-topbar-inner {
    max-width: 1020px;
    margin: 0 auto;
    padding: 7px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
  }

  .inst-topbar-title {
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #FFFFFF;
  }

  .inst-topbar-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .topbar-sep { color: rgba(255, 255, 255, 0.55); user-select: none; }

  .topbar-action-link {
    font-size: 11.5px;
    font-weight: 600;
    color: #FFFFFF;
    background: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    font-family: inherit;
  }
  .topbar-action-link:hover {
    color: #FFFFFF;
    text-decoration: underline;
  }

  /* Cabeçalho principal limpo */
  .site-header {
    background-color: #FFFFFF;
    border-bottom: 1px solid var(--border-subtle);
  }

  .site-header-inner {
    max-width: 1020px;
    margin: 0 auto;
    padding: 18px 24px;
    display: flex;
    align-items: center;
    gap: 18px;
    flex-wrap: wrap;
  }

  .uepb-logo-img {
    height: 76px;
    width: auto;
    max-width: 100%;
    display: block;
    object-fit: contain;
  }

  .brand-divider {
    width: 1px;
    height: 52px;
    background-color: var(--border-subtle);
  }

  .brand-titles {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .brand-discipline {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .brand-sub {
    font-size: 12.5px;
    color: var(--text-muted);
    font-weight: 500;
  }

  /* Coluna única principal */
  .app-container {
    max-width: 1020px;
    margin: 0 auto;
    padding: 28px 24px 64px;
  }

  .status-line {
    padding: 8px 0;
    margin-bottom: 16px;
    border-bottom: 1px solid var(--border-subtle);
    font-size: 13px;
    color: var(--text-primary);
  }

  .save-feedback-line {
    padding: 10px 0;
    margin-bottom: 16px;
    border-top: 1px solid var(--uepb-red);
    border-bottom: 1px solid var(--border-subtle);
    font-size: 13px;
    color: var(--text-primary);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  /* Página inicial: listagem contínua em coluna única */
  .directory-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: 14px;
    padding-bottom: 14px;
    border-bottom: 1.5px solid var(--text-primary);
  }

  .directory-heading {
    font-size: 20px;
    font-weight: 700;
    color: var(--text-primary);
  }

  .directory-count {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-muted);
    margin-left: 6px;
  }

  .search-input-box {
    width: 280px;
    max-width: 100%;
    background-color: #FFFFFF;
    border: 1px solid #CCCCCC;
    border-radius: 2px;
    padding: 7px 10px;
    font-family: inherit;
    font-size: 13px;
    color: var(--text-primary);
    outline: none;
  }
  .search-input-box:focus {
    border-color: var(--uepb-red);
  }

  .project-entry {
    padding: 22px 0;
    border-bottom: 1px solid var(--border-subtle);
  }

  .project-entry-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 6px;
  }

  .project-entry-id {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--uepb-red);
    margin-right: 8px;
  }

  .project-entry-title {
    font-size: 17px;
    font-weight: 700;
    color: var(--text-primary);
  }
  .project-entry-title:hover {
    color: var(--uepb-red);
  }

  .project-entry-action {
    font-size: 13px;
    font-weight: 600;
    color: var(--uepb-red);
    white-space: nowrap;
  }

  .project-entry-desc {
    font-size: 13.5px;
    color: var(--text-secondary);
    max-width: 82ch;
    margin-bottom: 10px;
  }

  .project-entry-meta {
    font-size: 13px;
    color: var(--text-secondary);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .inline-members-list {
    list-style: none;
    margin: 4px 0 2px;
    padding: 0;
  }
  .inline-members-list li {
    font-size: 12.5px;
    color: var(--text-secondary);
    line-height: 1.5;
  }

  .doc-links-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 14px;
    font-size: 13px;
  }

  .doc-text-link {
    color: var(--uepb-red);
    font-weight: 500;
  }

  .doc-link-sep {
    color: #CCCCCC;
    user-select: none;
  }

  /* Página do projeto: fluxo documental contínuo */
  .doc-nav-row {
    margin-bottom: 18px;
  }

  .back-text-link {
    font-size: 13px;
    font-weight: 600;
    color: var(--uepb-red);
  }

  .project-doc-section {
    padding-bottom: 26px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .project-code-line {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--uepb-red);
    margin-bottom: 4px;
  }

  .project-heading {
    font-size: 24px;
    font-weight: 700;
    color: var(--text-primary);
    line-height: 1.25;
    margin-bottom: 10px;
  }

  .project-desc {
    font-size: 14px;
    color: var(--text-secondary);
    max-width: 82ch;
    margin-bottom: 20px;
  }

  .meta-block {
    margin-bottom: 16px;
  }
  .meta-block:last-child {
    margin-bottom: 0;
  }

  .meta-label {
    display: block;
    font-size: 12px;
    font-weight: 700;
    color: var(--text-muted);
    margin-bottom: 4px;
  }

  .meta-value {
    font-size: 14px;
    color: var(--text-primary);
    font-weight: 500;
  }

  .members-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .members-list li {
    padding: 3px 0;
    font-size: 13.5px;
    color: var(--text-primary);
  }

  .member-role {
    color: var(--text-muted);
  }

  /* Gestão de riscos */
  .risk-management-section {
    padding-top: 26px;
  }

  .risk-section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    padding-bottom: 14px;
    border-bottom: 1.5px solid var(--text-primary);
    margin-bottom: 20px;
  }

  .risk-section-title-group {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 10px;
  }

  .section-h2 {
    font-size: 19px;
    font-weight: 700;
    color: var(--text-primary);
  }

  .risk-total-note {
    font-size: 13px;
    color: var(--text-muted);
  }

  .risk-section-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
  }

  .btn-primary-red {
    display: inline-block;
    background-color: var(--uepb-red);
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 600;
    padding: 7px 15px;
    border: 1px solid var(--uepb-red);
    border-radius: 2px;
    text-decoration: none;
    cursor: pointer;
  }
  .btn-primary-red:hover {
    background-color: var(--uepb-red-hover);
    border-color: var(--uepb-red-hover);
    color: #FFFFFF;
    text-decoration: none;
  }

  .action-text-btn {
    background: transparent;
    border: none;
    padding: 0;
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    color: var(--uepb-red);
    cursor: pointer;
  }
  .action-text-btn:hover {
    text-decoration: underline;
    color: var(--uepb-red-hover);
  }

  /* Seção expansível de orientações e exemplo */
  .guide-accordion {
    border-bottom: 1px solid var(--border-subtle);
    padding: 12px 0;
    margin-bottom: 26px;
  }

  .guide-summary {
    list-style: none;
    cursor: pointer;
    font-size: 13.5px;
    font-weight: 600;
    color: var(--text-primary);
    display: flex;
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
    width: 16px;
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

  .guide-content {
    padding-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .guide-block-title {
    font-size: 13.5px;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  table.guide-kv-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }
  table.guide-kv-table th,
  table.guide-kv-table td {
    padding: 6px 0;
    border-bottom: 1px solid var(--border-subtle);
    text-align: left;
    vertical-align: top;
  }
  table.guide-kv-table th {
    width: 185px;
    color: var(--text-muted);
    font-weight: 600;
    padding-right: 14px;
  }
  table.guide-kv-table td {
    color: var(--text-primary);
  }

  .scales-columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 24px;
  }

  table.ref-scale-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12.5px;
  }
  table.ref-scale-table th {
    padding: 6px 8px 6px 0;
    border-bottom: 1px solid var(--text-primary);
    text-align: left;
    font-size: 11.5px;
    font-weight: 700;
    color: var(--text-primary);
  }
  table.ref-scale-table td {
    padding: 6px 8px 6px 0;
    border-bottom: 1px solid var(--border-subtle);
    color: var(--text-secondary);
  }

  /* Subseções de matriz e tabela */
  .doc-subsection {
    padding-bottom: 28px;
    margin-bottom: 28px;
    border-bottom: 1px solid var(--border-subtle);
  }
  .doc-subsection:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }

  .subsection-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 14px;
  }

  .section-h3 {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-primary);
  }

  .subsection-note {
    font-size: 12.5px;
    color: var(--text-muted);
    margin-top: 2px;
  }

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
    border: 1px solid rgba(0, 0, 0, 0.15);
  }
  .swatch-baixo { background-color: var(--matrix-low-bg); }
  .swatch-medio { background-color: var(--matrix-med-bg); }
  .swatch-alto { background-color: var(--matrix-high-bg); }

  .matrix-scroll-wrapper {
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
    background-color: #FFFFFF;
    color: var(--text-primary);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    text-align: center;
    vertical-align: middle;
    padding: 8px;
    border: 1px solid #D4D4D4;
    width: 110px;
  }

  .matrix-axis-header {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    font-size: 11.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-align: center;
    padding: 8px;
  }

  .matrix-col-th {
    background-color: #FFFFFF;
    color: var(--text-primary);
    font-size: 12px;
    font-weight: 700;
    text-align: center;
    padding: 7px 4px;
    border: 1px solid #D4D4D4;
    width: 17.6%;
  }

  .matrix-prob-th {
    background-color: #FFFFFF;
    color: var(--text-primary);
    font-size: 12.5px;
    font-weight: 700;
    text-align: center;
    padding: 6px;
    border: 1px solid #D4D4D4;
    width: 110px;
  }

  .matrix-cell {
    min-height: 70px;
    vertical-align: middle;
    text-align: center;
    padding: 6px;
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
    min-height: 52px;
    width: 100%;
    padding: 2px;
  }

  .risk-matrix-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 38px;
    height: 24px;
    padding: 2px 7px;
    background-color: #FFFFFF;
    color: var(--text-primary);
    border: 1.5px solid var(--text-primary);
    border-radius: 2px;
    font-size: 11.5px;
    font-weight: 700;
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

  /* Tabela de riscos cadastrados */
  .table-responsive-box {
    width: 100%;
    overflow-x: auto;
  }

  table.data-grid-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    background-color: #FFFFFF;
  }

  table.data-grid-table th {
    background-color: #FFFFFF;
    color: var(--text-primary);
    font-size: 11.5px;
    font-weight: 700;
    padding: 10px 10px 10px 0;
    border-bottom: 1.5px solid var(--text-primary);
    text-align: left;
    white-space: nowrap;
  }

  table.data-grid-table td {
    padding: 12px 10px 12px 0;
    border-bottom: 1px solid var(--border-subtle);
    vertical-align: top;
    color: var(--text-primary);
  }

  table.data-grid-table tr:target td {
    background-color: #FEF9C3 !important;
  }

  .col-id { width: 82px; }
  .col-risco { min-width: 170px; }
  .col-causa { min-width: 170px; }
  .col-prob { width: 92px; }
  .col-imp { width: 105px; }
  .col-nivel { width: 72px; }
  .col-resposta { min-width: 170px; }
  .col-resp { width: 125px; }
  .col-acoes { width: 70px; text-align: right; }

  .risk-id-code {
    font-weight: 700;
    color: var(--text-primary);
    display: block;
  }
  .risk-id-meta {
    font-size: 11px;
    color: var(--text-muted);
    display: block;
    margin-top: 2px;
  }

  .readonly-cell-text {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.45;
    white-space: pre-wrap;
  }

  .level-text {
    font-size: 12.5px;
    font-weight: 700;
  }
  .level-baixo { color: var(--risk-low-text); }
  .level-medio { color: var(--risk-med-text); }
  .level-alto { color: var(--risk-high-text); }

  /* Rodapé branco simples */
  .site-footer {
    background-color: #FFFFFF;
    border-top: 1px solid var(--border-subtle);
    padding: 20px 0;
    margin-top: 32px;
  }

  .site-footer-inner {
    max-width: 1020px;
    margin: 0 auto;
    padding: 0 24px;
    font-size: 12.5px;
    color: var(--text-muted);
  }

  @media print {
    body { background: #FFFFFF !important; color: #111111 !important; font-size: 9pt !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .noprint, .inst-topbar, .guide-accordion, .risk-section-actions, .col-acoes, .save-feedback-line { display: none !important; }
    .app-container { max-width: 100% !important; padding: 0 !important; }
    table.data-grid-table th, table.data-grid-table td { padding: 6px !important; }
  }

  @media (max-width: 720px) {
    .inst-topbar-inner, .site-header-inner, .app-container, .site-footer-inner {
      padding-left: 16px;
      padding-right: 16px;
    }
    .uepb-logo-img { height: 60px; }
    .brand-divider { display: none; }
    .search-input-box { width: 100%; }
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

<div class="inst-topbar noprint">
  <div class="inst-topbar-inner">
    <div class="inst-topbar-title">
      Universidade Estadual da Paraíba &middot; Campus VII (Patos-PB)
    </div>
    <div class="inst-topbar-actions">
      <button id="btn-refresh" class="topbar-action-link" onclick="fetchRisksData(true)">Atualizar</button>
      <span class="topbar-sep">&middot;</span>
      <a id="topbar-new-risk-link" class="topbar-action-link" href="https://github.com/${REPO_OWNER}/${REPO_NAME}/issues/new?template=registrar-risco.yml" target="_blank" rel="noopener" onclick="onIssueFormOpened()">Novo Risco</a>
    </div>
  </div>
</div>

<header class="site-header">
  <div class="site-header-inner">
    <a href="index.html" title="Universidade Estadual da Paraíba">
      ${logoTag}
    </a>
    <div class="brand-divider"></div>
    <div class="brand-titles">
      <span class="brand-discipline">${DISCIPLINE_TITLE}</span>
      <span class="brand-sub">Matriz de Riscos &middot; ${TURMA_LABEL} &middot; 2026.2</span>
    </div>
  </div>
</header>

<div class="app-container">
  <div id="status-bar" style="display:none;" class="status-line"></div>
  <main id="app-content"></main>
</div>

<footer class="site-footer">
  <div class="site-footer-inner">
    Professora Rebeca Barbosa Lourenço
  </div>
</footer>

<script>
const TURMA_LABEL = ${JSON.stringify(TURMA_LABEL)};
const STORAGE_PREFIX = ${JSON.stringify(STORAGE_PREFIX)};
const REPO_INFO = { owner: ${JSON.stringify(REPO_OWNER)}, repo: ${JSON.stringify(REPO_NAME)} };
const FIRST_TEAM_KEY = ${JSON.stringify(Object.keys(TEAMS)[0])};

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

let allGithubRisks = [];
let syncMeta = { source: "loading", updatedAt: null };
let currentSelectedTeam = null;
let lastPublishedWindowOpenedAt = 0;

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

function buildResourceLinksHtml(team, detailed) {
  const quadroUrl = team.quadro || team.projects || team.trello || "";
  const links = [];

  if (team.prototipo) {
    const pLabel = team.prototipo.includes("figma")
      ? "Protótipo (Figma)"
      : (team.prototipo.includes("canva")
        ? "Protótipo (Canva)"
        : (team.prototipo.includes("excalidraw") ? "Protótipo (Excalidraw)" : (detailed ? "Acessar protótipo" : "Protótipo")));
    links.push('<a href="' + escapeHtml(team.prototipo) + '" target="_blank" rel="noopener" class="doc-text-link">' + escapeHtml(pLabel) + '</a>');
  }
  if (quadroUrl) {
    const bLabel = quadroUrl.includes("github")
      ? "Quadro de tarefas (GitHub)"
      : ((quadroUrl.includes("atlassian") || quadroUrl.includes("jira")) ? "Quadro de tarefas (Jira)" : "Quadro de tarefas (Trello)");
    links.push('<a href="' + escapeHtml(quadroUrl) + '" target="_blank" rel="noopener" class="doc-text-link">' + escapeHtml(bLabel) + '</a>');
  }
  if (team.sistema) {
    links.push('<a href="' + escapeHtml(team.sistema) + '" target="_blank" rel="noopener" class="doc-text-link">Sistema publicado</a>');
  }
  if (team.doc) {
    links.push('<a href="https://github.com/' + REPO_INFO.owner + '/' + REPO_INFO.repo + '/blob/main/' + escapeHtml(team.doc) + '" target="_blank" rel="noopener" class="doc-text-link">Especificação técnica</a>');
  }
  if (team.form || team.formulario) {
    links.push('<a href="' + escapeHtml(team.form || team.formulario) + '" target="_blank" rel="noopener" class="doc-text-link">Formulário de pesquisa</a>');
  }

  return links.join('<span class="doc-link-sep">&middot;</span>');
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
    statusBar.textContent = "Atualizando lista de riscos...";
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
  banner.innerHTML = '<span>' + escapeHtml(message) + '</span><button type="button" style="background:none;border:none;cursor:pointer;font-size:16px;font-weight:bold;color:#111111;" onclick="this.parentElement.style.display=\\'none\\'">&times;</button>';
  clearTimeout(window.__saveTimeout);
  window.__saveTimeout = setTimeout(function() {
    const b = document.getElementById("save-feedback");
    if (b) b.style.display = "none";
  }, 5000);
}

function handleSearchFilter(term) {
  const query = (term || "").toLowerCase().trim();
  document.querySelectorAll(".project-entry").forEach(function(row) {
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

  const topbarLink = document.getElementById("topbar-new-risk-link");
  if (topbarLink) {
    topbarLink.href = buildNewIssueUrl(currentSelectedTeam);
  }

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

  html += '<section class="directory-section">';
  html += '  <div class="directory-top">';
  html += '    <div>';
  html += '      <h1 class="directory-heading">Projetos <span class="directory-count">(' + totalProjects + ')</span></h1>';
  html += '    </div>';
  html += '    <input type="text" id="uepb-search-input" class="search-input-box noprint" placeholder="Buscar projeto ou integrante..." oninput="handleSearchFilter(this.value)">';
  html += '  </div>';

  keys.forEach(function(key) {
    const team = TEAMS[key];
    const members = parseTeamMembers(team.integrantes);
    const linksHtml = buildResourceLinksHtml(team, false);

    html += '  <article class="project-entry">';
    html += '    <div class="project-entry-header">';
    html += '      <div>';
    html += '        <span class="project-entry-id">' + escapeHtml(team.id) + '</span>';
    html += '        <a href="?equipe=' + escapeHtml(team.id) + '" class="project-entry-title">' + escapeHtml(team.name) + '</a>';
    html += '      </div>';
    html += '      <a href="?equipe=' + escapeHtml(team.id) + '" class="project-entry-action noprint">Acessar matriz</a>';
    html += '    </div>';
    html += '    <p class="project-entry-desc">' + escapeHtml(team.description) + '</p>';
    html += '    <div class="project-entry-meta">';
    html += '      <div><strong>Product Owner:</strong> ' + escapeHtml(team.po) + '</div>';
    if (members.length > 0) {
      html += '      <div><strong>Integrantes:</strong>';
      html += '        <ul class="inline-members-list">';
      members.forEach(function(m) {
        html += '          <li>' + escapeHtml(m.nome) + (m.funcao ? ' &mdash; <span class="member-role">' + escapeHtml(m.funcao) + '</span>' : '') + '</li>';
      });
      html += '        </ul>';
      html += '      </div>';
    }
    if (linksHtml) {
      html += '      <div class="doc-links-row noprint">' + linksHtml + '</div>';
    }
    html += '    </div>';
    html += '  </article>';
  });

  html += '</section>';
  container.innerHTML = html;
}

function renderTeamView(teamKey, container) {
  const team = TEAMS[teamKey];
  const data = getTeamRisks(teamKey);
  const allRisks = data.all;
  const example = (DEFAULT_EXAMPLES[teamKey] && DEFAULT_EXAMPLES[teamKey][0]) ? DEFAULT_EXAMPLES[teamKey][0] : null;
  const members = parseTeamMembers(team.integrantes);
  const linksHtml = buildResourceLinksHtml(team, true);

  let html = '';

  // 1. Navegação de retorno
  html += '<div class="doc-nav-row noprint">';
  html += '  <a href="index.html" class="back-text-link">Voltar para a listagem de projetos</a>';
  html += '</div>';

  // 2-6. Bloco contínuo de identificação do projeto, descrição, PO, integrantes e links
  html += '<section class="project-doc-section">';
  html += '  <div class="project-code-line">Projeto ' + escapeHtml(team.id) + '</div>';
  html += '  <h1 class="project-heading">' + escapeHtml(team.name) + '</h1>';
  html += '  <p class="project-desc">' + escapeHtml(team.description) + '</p>';

  html += '  <div class="meta-block">';
  html += '    <span class="meta-label">Product Owner</span>';
  html += '    <div class="meta-value">' + escapeHtml(team.po) + '</div>';
  html += '  </div>';

  html += '  <div class="meta-block">';
  html += '    <span class="meta-label">Integrantes da equipe</span>';
  html += '    <ul class="members-list">';
  if (members.length > 0) {
    members.forEach(function(m) {
      html += '      <li><strong>' + escapeHtml(m.nome) + '</strong>' + (m.funcao ? ' &mdash; <span class="member-role">' + escapeHtml(m.funcao) + '</span>' : '') + '</li>';
    });
  } else {
    html += '      <li>' + escapeHtml(team.integrantes) + '</li>';
  }
  html += '    </ul>';
  html += '  </div>';

  if (linksHtml) {
    html += '  <div class="meta-block noprint">';
    html += '    <span class="meta-label">Recursos do projeto</span>';
    html += '    <div class="doc-links-row">' + linksHtml + '</div>';
    html += '  </div>';
  }
  html += '</section>';

  // 7. Gestão de riscos (título + botão alinhado à direita)
  html += '<section class="risk-management-section">';
  html += '  <div class="risk-section-header">';
  html += '    <div class="risk-section-title-group">';
  html += '      <h2 class="section-h2">Gestão de riscos</h2>';
  html += '      <span class="risk-total-note">(' + data.published.length + (data.published.length === 1 ? ' risco cadastrado' : ' riscos cadastrados') + ')</span>';
  html += '    </div>';
  html += '    <div class="risk-section-actions noprint">';
  html += '      <button type="button" class="action-text-btn" onclick="fetchRisksData(true)">Atualizar</button>';
  html += '      <button type="button" class="action-text-btn" onclick="exportTeamJson(\\'' + teamKey + '\\')">Baixar JSON</button>';
  html += '      <button type="button" class="action-text-btn" onclick="window.print()">Imprimir / PDF</button>';
  html += '      <a href="' + escapeHtml(buildNewIssueUrl(teamKey)) + '" target="_blank" rel="noopener" class="btn-primary-red" onclick="onIssueFormOpened()">Cadastrar risco</a>';
  html += '    </div>';
  html += '  </div>';

  html += '  <div id="save-feedback" class="save-feedback-line" style="display:none;"></div>';

  // 8. Orientações e exemplo de preenchimento (expansível e inicialmente recolhido)
  html += '  <details class="guide-accordion noprint">';
  html += '    <summary class="guide-summary">Orientações e exemplo de preenchimento</summary>';
  html += '    <div class="guide-content">';

  if (example) {
    const exLvlCls = (example.nivel === "Baixo") ? "level-baixo" : ((example.nivel === "Alto") ? "level-alto" : "level-medio");
    html += '      <div>';
    html += '        <div class="guide-block-title">Exemplo de preenchimento</div>';
    html += '        <table class="guide-kv-table"><tbody>';
    html += '          <tr><th>Risco</th><td>' + escapeHtml(example.risco) + '</td></tr>';
    html += '          <tr><th>Causa e consequência</th><td>' + escapeHtml(example.causaConsequencia) + '</td></tr>';
    html += '          <tr><th>Probabilidade e impacto</th><td>' + escapeHtml(example.probabilidade) + ' &middot; ' + escapeHtml(example.impacto) + ' (<span class="level-text ' + exLvlCls + '">' + escapeHtml(example.nivel) + '</span>)</td></tr>';
    html += '          <tr><th>Ação preventiva</th><td>' + escapeHtml(example.resposta) + '</td></tr>';
    html += '          <tr><th>Responsável</th><td>' + escapeHtml(example.responsavel) + '</td></tr>';
    html += '        </tbody></table>';
    html += '      </div>';
  }

  html += '      <div class="scales-columns">';
  html += '        <div>';
  html += '          <div class="guide-block-title">Escala de Probabilidade (chance de ocorrência)</div>';
  html += '          <table class="ref-scale-table"><thead><tr><th>Chance</th><th>Nível</th><th>Critério</th></tr></thead><tbody>';
  html += '            <tr><td><strong>10%</strong></td><td>Muito Baixa</td><td>Incerteza mínima; equipe domina a técnica.</td></tr>';
  html += '            <tr><td><strong>30%</strong></td><td>Baixa</td><td>Pouca probabilidade de impacto adverso.</td></tr>';
  html += '            <tr><td><strong>50%</strong></td><td>Média</td><td>Pode ocorrer por prazos curtos ou requisitos em aberto.</td></tr>';
  html += '            <tr><td><strong>70%</strong></td><td>Alta</td><td>Tecnologia nova ou dependência externa.</td></tr>';
  html += '            <tr><td><strong>90%</strong></td><td>Muito Alta</td><td>Quase certeza sem mitigação imediata.</td></tr>';
  html += '          </tbody></table>';
  html += '        </div>';
  html += '        <div>';
  html += '          <div class="guide-block-title">Escala de Impacto (gravidade para o projeto)</div>';
  html += '          <table class="ref-scale-table"><thead><tr><th>Gravidade</th><th>Efeito observado</th></tr></thead><tbody>';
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

  // 9. Matriz de probabilidade e impacto
  html += '  <div class="doc-subsection">';
  html += '    <div class="subsection-header">';
  html += '      <div>';
  html += '        <h3 class="section-h3">Matriz de probabilidade e impacto (5x5)</h3>';
  html += '        <p class="subsection-note">Distribuição dos riscos cadastrados (R001, R002...) conforme probabilidade e impacto.</p>';
  html += '      </div>';
  html += '      <div class="matrix-legend-row noprint">';
  html += '        <span class="legend-item"><span class="legend-swatch swatch-baixo"></span> Baixo</span>';
  html += '        <span class="legend-item"><span class="legend-swatch swatch-medio"></span> Médio</span>';
  html += '        <span class="legend-item"><span class="legend-swatch swatch-alto"></span> Alto</span>';
  html += '      </div>';
  html += '    </div>';

  html += '    <div class="matrix-scroll-wrapper">';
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

  // 10. Registro dos riscos cadastrados
  html += '  <div class="doc-subsection">';
  html += '    <div class="subsection-header">';
  html += '      <div>';
  html += '        <h3 class="section-h3">Registro dos riscos cadastrados</h3>';
  html += '        <p class="subsection-note">Total cadastrado: ' + data.published.length + (data.published.length === 1 ? ' risco' : ' riscos') + '</p>';
  html += '      </div>';
  html += '    </div>';

  html += '    <div class="table-responsive-box"><table class="data-grid-table"><thead><tr>';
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
    html += '    <tr><td colspan="9" style="text-align:center; padding:24px 0; color:var(--text-muted);">';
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

  container.innerHTML = html;
}

function renderRiskRowHtml(teamKey, r) {
  const lvlCls = (r.nivel === "Baixo") ? "level-baixo" : ((r.nivel === "Alto") ? "level-alto" : "level-medio");
  const idSub = r.isExample
    ? '<span class="risk-id-meta">Exemplo</span>'
    : '<span class="risk-id-meta">@' + escapeHtml(r.authorLogin) + '</span>';
  const actionCell = r.isExample
    ? '<span class="risk-id-meta">Referência</span>'
    : '<a href="' + escapeHtml(r.issueUrl) + '" target="_blank" rel="noopener" class="doc-text-link" title="Editar ou comentar registro">Editar</a>';

  let h = '<tr id="row-' + escapeHtml(r.code) + '" data-code="' + escapeHtml(r.code) + '">';
  h += '  <td><span class="risk-id-code">' + escapeHtml(r.code) + '</span>' + idSub + '</td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.risco) + '</div></td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.causaConsequencia || '-') + '</div></td>';
  h += '  <td><strong>' + escapeHtml(r.probabilidade) + '</strong></td>';
  h += '  <td><strong>' + escapeHtml(r.impacto) + '</strong></td>';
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
