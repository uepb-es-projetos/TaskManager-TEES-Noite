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
        "code": "R1",
        "teamKey": "E1",
        "risco": "Inconsistência no registro de frequência duplicada ou descontinuada",
        "causaConsequencia": "Falta de validação de duplicidade por aluno e data no diário de classe. Pode gerar conflito nos relatórios de faltas e notas bimestrais.",
        "probabilidade": "50%",
        "impacto": "Alto",
        "nivel": "Alto",
        "resposta": "Implementar regra de integridade no backend e no banco impedindo gravação de frequência duplicada para o mesmo aluno na mesma data e período.",
        "responsavel": "Gilvandro Alves (PO) e QA",
        "isExample": true,
        "createdAt": "2026-11-25T10:00:00Z"
      }
    ],
    "E2": [
      {
        "code": "R1",
        "teamKey": "E2",
        "risco": "Atraso no registro manual das despesas diárias pelo usuário",
        "causaConsequencia": "Processo de cadastro com muitas etapas pode desmotivar o usuário a manter os registros em dia, comprometendo a precisão do saldo e dos relatórios.",
        "probabilidade": "70%",
        "impacto": "Moderado",
        "nivel": "Médio",
        "resposta": "Garantir o fluxo rápido de adição de receitas e despesas em até 3 cliques, com valores e categorias predefinidas.",
        "responsavel": "Ana Luiza (UX/Frontend) e Thyago (Fullstack)",
        "isExample": true,
        "createdAt": "2026-11-25T10:00:00Z"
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
    --uepb-red-subtle: #FEF2F2;
    --uepb-red-border: #FCA5A5;

    --uepb-black: #0F172A;
    --uepb-black-soft: #1E293B;

    --bg-page: #F8FAFC;
    --bg-surface: #FFFFFF;

    --border-subtle: #E2E8F0;
    --border-medium: #CBD5E1;
    --border-strong: #94A3B8;

    --text-primary: #0F172A;
    --text-secondary: #334155;
    --text-muted: #64748B;

    --risk-low-bg: #F0FDF4;
    --risk-low-border: #BBF7D0;
    --risk-low-text: #166534;
    --risk-low-dot: #22C55E;

    --risk-med-bg: #FEFCE8;
    --risk-med-border: #FEF08A;
    --risk-med-text: #854D0E;
    --risk-med-dot: #EAB308;

    --risk-high-bg: #FEF2F2;
    --risk-high-border: #FECDD3;
    --risk-high-text: #991B1B;
    --risk-high-dot: #EF4444;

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
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", "Helvetica Neue", Arial, sans-serif;
    font-size: 13.5px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  .inst-topbar {
    background-color: #0F172A;
    color: #94A3B8;
    font-size: 11px;
    border-bottom: 2px solid var(--uepb-red);
  }

  .inst-topbar-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 6px 24px;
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
    color: #E2E8F0;
    font-size: 11px;
  }

  .inst-topbar-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .topbar-turma-badge {
    font-size: 11px;
    font-weight: 700;
    color: #FFFFFF;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .topbar-sep { color: #64748B; user-select: none; }

  .topbar-btn-refresh {
    font-size: 11px;
    font-weight: 600;
    color: #FFFFFF;
    background: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    text-decoration: none;
  }

  .topbar-btn-refresh:hover { opacity: 0.85; text-decoration: underline; }

  .site-header {
    background-color: var(--bg-surface);
    border-bottom: 1px solid var(--border-subtle);
  }

  .site-header-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 14px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
  }

  .brand-group { display: flex; align-items: center; gap: 16px; }

  .uepb-logo-img {
    height: 60px;
    width: auto;
    display: block;
    object-fit: contain;
  }

  .brand-divider {
    width: 1px;
    height: 44px;
    background-color: var(--border-medium);
  }

  .brand-titles { display: flex; flex-direction: column; }

  .brand-discipline {
    font-size: 16px;
    font-weight: 700;
    color: var(--uepb-black);
    line-height: 1.25;
  }

  .brand-sub {
    font-size: 12px;
    color: var(--text-muted);
    font-weight: 500;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .sync-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11.5px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 4px;
    background-color: #F1F5F9;
    color: var(--text-secondary);
    border: 1px solid var(--border-medium);
  }

  .sync-pill.live {
    background-color: var(--risk-low-bg);
    color: var(--risk-low-text);
    border-color: var(--risk-low-border);
  }

  .sync-pill.cache {
    background-color: var(--risk-med-bg);
    color: var(--risk-med-text);
    border-color: var(--risk-med-border);
  }

  .sync-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: var(--text-muted);
  }
  .sync-pill.live .sync-dot { background-color: var(--risk-low-dot); }
  .sync-pill.cache .sync-dot { background-color: var(--risk-med-dot); }

  .context-bar {
    background-color: #FFFFFF;
    border-bottom: 1px solid var(--border-subtle);
    padding: 10px 0;
  }

  .context-bar-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .context-title-group { display: flex; align-items: center; gap: 10px; }
  .context-title { font-size: 14px; font-weight: 700; color: var(--uepb-black); }
  .context-meta-tag {
    font-size: 11px;
    font-weight: 600;
    color: var(--uepb-red);
    background-color: var(--uepb-red-subtle);
    border: 1px solid var(--uepb-red-border);
    padding: 2px 8px;
    border-radius: 3px;
  }

  .search-input-box {
    width: 280px;
    background-color: #F8FAFC;
    border: 1px solid var(--border-medium);
    border-radius: 4px;
    padding: 6px 12px;
    font-size: 12.5px;
    color: var(--text-primary);
    outline: none;
  }

  .search-input-box:focus {
    background-color: #FFFFFF;
    border-color: var(--uepb-black);
  }

  .app-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px 24px 60px;
  }

  .collab-notice {
    background-color: #FFFFFF;
    border: 1px solid var(--border-medium);
    border-left: 4px solid var(--uepb-red);
    border-radius: 6px;
    padding: 12px 16px;
    margin-bottom: 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 12.5px;
    color: var(--text-secondary);
  }

  .collab-notice strong { color: var(--uepb-black); }

  .draft-warning-banner {
    background-color: var(--risk-med-bg);
    border: 1px solid var(--risk-med-border);
    border-left: 4px solid var(--risk-med-dot);
    border-radius: 4px;
    padding: 10px 14px;
    margin-bottom: 14px;
    font-size: 12.5px;
    color: var(--risk-med-text);
    font-weight: 600;
  }

  .status-message {
    background-color: #F8FAFC;
    border: 1px solid var(--border-medium);
    border-left: 3px solid var(--uepb-red);
    border-radius: 4px;
    padding: 10px 14px;
    margin-bottom: 18px;
    font-size: 13px;
    color: var(--text-primary);
  }

  .save-feedback-banner {
    background-color: var(--risk-low-bg);
    border: 1px solid var(--risk-low-border);
    border-left: 3px solid var(--risk-low-dot);
    border-radius: 4px;
    padding: 10px 14px;
    margin-bottom: 14px;
    font-size: 13px;
    color: var(--risk-low-text);
    font-weight: 600;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .directory-panel {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  }

  .directory-header {
    background-color: #F8FAFC;
    border-bottom: 1px solid var(--border-subtle);
    padding: 12px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .directory-header-title {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-muted);
  }

  .project-directory-list { display: flex; flex-direction: column; }

  .project-item-row {
    padding: 18px 20px;
    border-bottom: 1px solid var(--border-subtle);
    display: grid;
    grid-template-columns: 2fr 1.6fr 1fr auto;
    align-items: center;
    gap: 20px;
    transition: background-color 0.15s ease;
  }

  .project-item-row:last-child { border-bottom: none; }
  .project-item-row:hover { background-color: #F8FAFC; }

  .project-info-main { display: flex; flex-direction: column; gap: 4px; }
  .project-title-line { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

  .team-tag-pill {
    font-size: 11px;
    font-weight: 800;
    color: #FFFFFF;
    background-color: var(--uepb-black);
    padding: 2px 7px;
    border-radius: 3px;
    letter-spacing: 0.04em;
  }

  .project-name-link {
    font-size: 15px;
    font-weight: 700;
    color: var(--uepb-black);
    text-decoration: none;
  }

  .project-name-link:hover { color: var(--uepb-red); }

  .project-scope-text { font-size: 12.5px; color: var(--text-secondary); line-height: 1.45; }

  .project-team-meta { display: flex; flex-direction: column; gap: 4px; font-size: 12px; }
  .po-info-text { color: var(--uepb-black); font-weight: 600; }
  .po-label-prefix { color: var(--uepb-red); font-weight: 700; margin-right: 4px; }
  .roster-info-text { color: var(--text-muted); font-size: 11.5px; line-height: 1.4; }

  .project-resources-cell { display: flex; flex-direction: column; gap: 5px; align-items: flex-start; }

  .resource-badge-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
    background-color: #F1F5F9;
    border: 1px solid var(--border-medium);
    padding: 3px 8px;
    border-radius: 3px;
    text-decoration: none;
    transition: all 0.15s ease;
  }

  .resource-badge-btn:hover {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border-color: var(--uepb-red);
  }

  .project-action-cell { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
  .risk-count-indicator { font-size: 11px; font-weight: 600; color: var(--text-muted); }

  .btn-access-matrix {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    font-weight: 600;
    color: #FFFFFF;
    background-color: var(--uepb-black);
    border: 1px solid var(--uepb-black);
    padding: 6px 14px;
    border-radius: 4px;
    text-decoration: none;
    white-space: nowrap;
  }

  .btn-access-matrix:hover { background-color: var(--uepb-red); border-color: var(--uepb-red); }

  .team-header-panel {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-top: 3px solid var(--uepb-red);
    border-radius: 6px;
    padding: 20px 24px;
    margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  }

  .team-top-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 12px;
  }

  .btn-back-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    text-decoration: none;
    padding: 4px 10px;
    border: 1px solid var(--border-medium);
    border-radius: 4px;
    background-color: #F8FAFC;
  }

  .btn-back-link:hover {
    background-color: var(--uepb-black);
    color: #FFFFFF;
    border-color: var(--uepb-black);
  }

  .team-project-title {
    font-size: 20px;
    font-weight: 700;
    color: var(--uepb-black);
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin: 8px 0 6px;
  }

  .team-project-desc { font-size: 13.5px; color: var(--text-secondary); line-height: 1.5; margin-bottom: 14px; }

  .team-details-grid {
    background-color: #F8FAFC;
    border: 1px solid var(--border-subtle);
    border-radius: 4px;
    padding: 12px 16px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 10px 20px;
    font-size: 12.5px;
  }

  .detail-field strong { color: var(--uepb-black); font-weight: 700; margin-right: 4px; }

  .detail-field-links {
    grid-column: 1 / -1;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    padding-top: 8px;
    border-top: 1px solid var(--border-subtle);
  }

  .matrix-section, .table-section, .scales-panel {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 6px;
    padding: 20px 24px;
    margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  }

  .matrix-section-header, .table-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .section-heading-title { font-size: 16px; font-weight: 700; color: var(--uepb-black); margin: 0; }
  .matrix-legend-row { display: flex; align-items: center; gap: 16px; font-size: 12px; font-weight: 600; }
  .legend-pill-item { display: inline-flex; align-items: center; gap: 6px; }
  .color-dot { width: 8px; height: 8px; border-radius: 2px; }
  .dot-baixo { background-color: var(--risk-low-dot); }
  .dot-medio { background-color: var(--risk-med-dot); }
  .dot-alto { background-color: var(--risk-high-dot); }

  .matrix-scroll-wrapper { width: 100%; overflow-x: auto; }
  table.matrix-table { width: 100%; min-width: 740px; border-collapse: separate; border-spacing: 4px; table-layout: fixed; }

  .matrix-corner-th {
    background-color: #F1F5F9;
    color: var(--uepb-black);
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-align: center;
    vertical-align: middle;
    padding: 8px;
    border: 1px solid var(--border-medium);
    border-radius: 3px;
    width: 110px;
  }

  .matrix-axis-header {
    background-color: var(--uepb-black);
    color: #FFFFFF;
    font-size: 11.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    text-align: center;
    padding: 8px;
    border-radius: 3px;
  }

  .matrix-col-th {
    background-color: #F8FAFC;
    color: var(--uepb-black);
    font-size: 12px;
    font-weight: 700;
    text-align: center;
    padding: 8px 4px;
    border: 1px solid var(--border-medium);
    border-radius: 3px;
    width: 17.6%;
  }

  .matrix-prob-th {
    background-color: #F8FAFC;
    color: var(--uepb-black);
    font-size: 13px;
    font-weight: 700;
    text-align: center;
    padding: 6px;
    border: 1px solid var(--border-medium);
    border-radius: 3px;
    width: 110px;
  }

  .matrix-cell { min-height: 74px; vertical-align: middle; text-align: center; padding: 6px; border-radius: 3px; }
  .matrix-cell.cell-baixa { background-color: var(--matrix-low-bg) !important; border: 1px solid var(--matrix-low-border) !important; }
  .matrix-cell.cell-media { background-color: var(--matrix-med-bg) !important; border: 1px solid var(--matrix-med-border) !important; }
  .matrix-cell.cell-alta { background-color: var(--matrix-high-bg) !important; border: 1px solid var(--matrix-high-border) !important; }

  .cell-chips-holder {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-height: 54px;
    width: 100%;
    padding: 2px;
  }

  .risk-matrix-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    height: 26px;
    padding: 2px 7px;
    background-color: #FFFFFF;
    color: var(--uepb-black);
    border: 1.5px solid var(--uepb-black);
    border-radius: 3px;
    font-size: 12px;
    font-weight: 800;
    text-decoration: none;
    cursor: pointer;
  }

  .risk-matrix-chip.draft-chip {
    border-style: dashed;
    border-color: #854D0E;
    background-color: #FEFCE8;
  }

  .risk-matrix-chip:hover {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border-color: var(--uepb-red);
  }

  .table-actions-group { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }

  .btn-action-primary {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    font-weight: 600;
    color: #FFFFFF;
    background-color: var(--uepb-red);
    border: 1px solid var(--uepb-red);
    padding: 6px 14px;
    border-radius: 4px;
    cursor: pointer;
    text-decoration: none;
  }
  .btn-action-primary:hover { background-color: var(--uepb-red-hover); }

  .btn-action-dark {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    font-weight: 600;
    color: #FFFFFF;
    background-color: var(--uepb-black);
    border: 1px solid var(--uepb-black);
    padding: 6px 14px;
    border-radius: 4px;
    cursor: pointer;
  }
  .btn-action-dark:hover { background-color: #1E293B; }

  .btn-action-neutral {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--text-secondary);
    background-color: #FFFFFF;
    border: 1px solid var(--border-medium);
    padding: 6px 12px;
    border-radius: 4px;
    cursor: pointer;
    text-decoration: none;
  }
  .btn-action-neutral:hover { color: var(--uepb-black); border-color: var(--uepb-black); background-color: #F8FAFC; }

  .table-responsive-box { width: 100%; overflow-x: auto; border: 1px solid var(--border-medium); border-radius: 4px; }
  table.data-grid-table { width: 100%; border-collapse: collapse; font-size: 13px; background-color: var(--bg-surface); }
  table.data-grid-table th {
    background-color: #F8FAFC;
    color: var(--uepb-black);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 10px 10px;
    border-bottom: 1px solid var(--border-medium);
    text-align: left;
  }

  .col-id { width: 85px; text-align: center; }
  .col-risco { min-width: 180px; }
  .col-causa { min-width: 180px; }
  .col-prob { width: 100px; text-align: center; }
  .col-imp { width: 120px; text-align: center; }
  .col-nivel { width: 85px; text-align: center; }
  .col-resposta { min-width: 180px; }
  .col-resp { width: 130px; }
  .col-acoes { width: 145px; text-align: center; }

  table.data-grid-table td { padding: 8px 10px; border-bottom: 1px solid var(--border-subtle); vertical-align: top; }
  table.data-grid-table tr:hover td { background-color: #F8FAFC; }
  table.data-grid-table tr.row-draft td { background-color: #FFFDF0; }
  table.data-grid-table tr:target td { background-color: #FEF3C7 !important; }

  .origin-badge {
    display: inline-block;
    margin-top: 4px;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 5px;
    border-radius: 3px;
    text-decoration: none;
    white-space: nowrap;
  }
  .origin-github { background-color: var(--risk-low-bg); color: var(--risk-low-text); border: 1px solid var(--risk-low-border); }
  .origin-draft { background-color: var(--risk-med-bg); color: var(--risk-med-text); border: 1px solid var(--risk-med-border); }

  .field-input-box {
    width: 100%;
    background-color: #FFFFFF;
    border: 1px solid var(--border-medium);
    border-radius: 3px;
    padding: 6px 8px;
    font-family: inherit;
    font-size: 12.5px;
    color: var(--text-primary);
    line-height: 1.4;
  }
  textarea.field-input-box { resize: vertical; min-height: 44px; }
  select.field-select-box {
    width: 100%;
    background-color: #FFFFFF;
    border: 1px solid var(--border-medium);
    border-radius: 3px;
    padding: 6px 8px;
    font-family: inherit;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--text-primary);
    cursor: pointer;
  }

  .readonly-cell-text {
    font-size: 12.5px;
    color: var(--text-primary);
    line-height: 1.45;
    white-space: pre-wrap;
  }

  .risk-badge-level {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 3px;
    text-align: center;
  }
  .badge-baixa { background-color: var(--risk-low-bg); color: var(--risk-low-text); border: 1px solid var(--risk-low-border); }
  .badge-media { background-color: var(--risk-med-bg); color: var(--risk-med-text); border: 1px solid var(--risk-med-border); }
  .badge-alta { background-color: var(--risk-high-bg); color: var(--risk-high-text); border: 1px solid var(--risk-high-border); }

  .row-action-stack { display: flex; flex-direction: column; gap: 5px; align-items: stretch; }

  .btn-row-publish {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border: 1px solid var(--uepb-red);
    font-size: 11px;
    font-weight: 700;
    padding: 5px 8px;
    border-radius: 3px;
    cursor: pointer;
    text-decoration: none;
    text-align: center;
  }
  .btn-row-publish:hover { background-color: var(--uepb-red-hover); }

  .btn-row-github {
    background-color: #F8FAFC;
    color: var(--uepb-black);
    border: 1px solid var(--border-medium);
    font-size: 11px;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 3px;
    text-decoration: none;
    text-align: center;
    display: inline-block;
  }
  .btn-row-github:hover { border-color: var(--uepb-black); background-color: #F1F5F9; }

  .btn-row-action-delete {
    background-color: var(--risk-high-bg);
    color: var(--risk-high-text);
    border: 1px solid var(--risk-high-border);
    font-size: 11px;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 3px;
    cursor: pointer;
  }
  .btn-row-action-delete:hover { background-color: #FEE2E2; }

  .example-guide-box {
    background-color: #F8FAFC;
    border: 1px solid var(--border-medium);
    border-radius: 4px;
    padding: 12px 16px;
    margin-bottom: 20px;
    font-size: 12.5px;
  }
  .example-guide-header {
    font-size: 12px;
    font-weight: 700;
    color: var(--uepb-black);
    margin-bottom: 6px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  table.example-guide-table { width: 100%; border-collapse: collapse; font-size: 12px; }
  table.example-guide-table th { text-align: left; padding: 4px 8px 4px 0; color: var(--text-muted); font-weight: 600; width: 165px; }
  table.example-guide-table td { padding: 4px 8px; color: var(--text-primary); }

  .scales-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; margin-top: 12px; }
  .scale-col-title { font-size: 13px; font-weight: 700; color: var(--uepb-black); margin-bottom: 6px; }
  table.ref-scale-table { width: 100%; border-collapse: collapse; font-size: 12px; border: 1px solid var(--border-medium); }
  table.ref-scale-table th {
    background-color: #F8FAFC;
    color: var(--uepb-black);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    padding: 6px 10px;
    border-bottom: 1px solid var(--border-medium);
    text-align: left;
  }
  table.ref-scale-table td { padding: 6px 10px; border-bottom: 1px solid var(--border-subtle); color: var(--text-secondary); }

  .modal-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(15, 23, 42, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    padding: 16px;
    overflow-y: auto;
  }

  .modal-container {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-medium);
    border-radius: 6px;
    padding: 20px 24px;
    max-width: 600px;
    width: 100%;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    max-height: 92vh;
    overflow-y: auto;
  }

  .modal-heading { font-size: 16px; font-weight: 700; color: var(--uepb-black); margin-bottom: 6px; }
  .modal-body-text { font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin-bottom: 14px; }

  .modal-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
  .modal-field-full { grid-column: 1 / -1; }
  .modal-label { display: block; font-size: 11.5px; font-weight: 700; color: var(--uepb-black); margin-bottom: 4px; }

  .modal-footer-btns { display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; margin-top: 10px; }

  .site-footer {
    background-color: #FFFFFF;
    border-top: 1px solid var(--border-subtle);
    padding: 24px 0;
    margin-top: 40px;
  }
  .site-footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 12px;
    color: var(--text-muted);
  }
  .footer-left-meta strong { color: var(--uepb-black); }

  .print-cell-text { display: none; }

  @media print {
    body { background: #FFFFFF !important; color: #0F172A !important; font-size: 9pt !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .noprint, .inst-topbar, .context-bar, .project-action-cell, .screen-only, .save-feedback-banner, .draft-warning-banner, .collab-notice, .table-actions-group, .scales-panel, .col-acoes, .origin-badge { display: none !important; }
    .print-cell-text { display: block !important; font-size: 8pt !important; line-height: 1.3 !important; }
    .table-responsive-box { overflow: visible !important; border: none !important; }
    table.data-grid-table th, table.data-grid-table td { border: 1px solid #CBD5E1 !important; padding: 5px 6px !important; }
    .app-container { max-width: 100% !important; padding: 0 !important; }
  }

  @media (max-width: 860px) {
    .project-item-row { grid-template-columns: 1fr; gap: 12px; }
    .project-action-cell { align-items: flex-start; flex-direction: row; justify-content: space-between; }
    .modal-form-grid { grid-template-columns: 1fr; }
  }
`;

function generateHtml() {
  const logoSrc = loadLogoDataUri();
  const logoTag = logoSrc
    ? `<img src="${logoSrc}" alt="UEPB" class="uepb-logo-img">`
    : `<span class="team-tag-pill">UEPB</span>`;
  const firstTeamKey = Object.keys(TEAMS)[0] || 'E1';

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
      <span class="topbar-turma-badge">${TURMA_LABEL}</span>
      <span class="topbar-sep">&middot;</span>
      <button id="btn-refresh" class="topbar-btn-refresh" onclick="fetchRisksData(true)">Atualizar Dados</button>
      <span class="topbar-sep">&middot;</span>
      <button class="topbar-btn-refresh" onclick="openPublishModal(currentSelectedTeam || '${firstTeamKey}')">+ Cadastrar Risco (GitHub)</button>
    </div>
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
        <span class="brand-sub">Painel Compartilhado de Riscos e Matriz 5x5 dos Projetos</span>
      </div>
    </div>
    <div class="header-actions noprint">
      <span id="sync-status-pill" class="sync-pill"><span class="sync-dot"></span><span>Sincronizando...</span></span>
      <a href="https://github.com/${REPO_OWNER}/${REPO_NAME}" target="_blank" rel="noopener" class="btn-action-neutral">Repositório GitHub</a>
    </div>
  </div>
</header>

<div class="context-bar noprint">
  <div class="context-bar-inner">
    <div class="context-title-group" id="context-title-container">
      <span class="context-title">Diretório de Projetos</span>
      <span class="context-meta-tag">${TURMA_LABEL} &middot; 2026.2</span>
    </div>
    <div>
      <input type="text" id="uepb-search-input" class="search-input-box" placeholder="Buscar projeto, PO, equipe ou risco..." oninput="handleSearchFilter(this.value)">
    </div>
  </div>
</div>

<div class="app-container">
  <div id="status-bar" style="display:none;" class="status-message"></div>
  <main id="app-content"></main>
</div>

<footer class="site-footer">
  <div class="site-footer-inner">
    <div class="footer-left-meta">
      <strong>UNIVERSIDADE ESTADUAL DA PARAÍBA</strong> &middot; Campus VII &middot; Patos-PB
    </div>
    <div>
      ${DISCIPLINE_TITLE} (${TURMA_LABEL}) &middot; Professora Rebeca Barbosa Lourenço
    </div>
  </div>
</footer>

<div id="publish-modal" class="modal-overlay" style="display:none;" onclick="if(event.target===this) closePublishModal()" role="dialog" aria-modal="true" aria-labelledby="modal-publish-title">
  <div class="modal-container">
    <h3 class="modal-heading" id="modal-publish-title">Cadastrar Novo Risco no GitHub</h3>
    <p class="modal-body-text">
      Preencha os campos abaixo e clique em <strong>Publicar no GitHub</strong>. Uma página do GitHub abrirá já preenchida — basta clicar no botão verde <strong>Create</strong> com a sua conta GitHub para que <strong>toda a equipe e a professora</strong> vejam imediatamente.
    </p>
    <form id="publish-form" onsubmit="submitPublishModal(event)">
      <input type="hidden" id="pub-draft-id" value="">
      <div class="modal-form-grid">
        <div class="modal-field-full">
          <label class="modal-label" for="pub-equipe">Equipe / Projeto</label>
          <select id="pub-equipe" class="field-select-box" required></select>
        </div>
        <div class="modal-field-full">
          <label class="modal-label" for="pub-risco">Risco (O que pode dar errado)</label>
          <textarea id="pub-risco" class="field-input-box" rows="2" required placeholder="Descreva o risco identificado..."></textarea>
        </div>
        <div class="modal-field-full">
          <label class="modal-label" for="pub-causa">Causa e Consequência</label>
          <textarea id="pub-causa" class="field-input-box" rows="2" required placeholder="Por que pode acontecer e qual impacto gera no projeto?"></textarea>
        </div>
        <div>
          <label class="modal-label" for="pub-prob">Probabilidade (Chance)</label>
          <select id="pub-prob" class="field-select-box" onchange="updatePublishPreview()" required>
            <option value="10%">10% (Muito baixa)</option>
            <option value="30%">30% (Baixa)</option>
            <option value="50%" selected>50% (Média)</option>
            <option value="70%">70% (Alta)</option>
            <option value="90%">90% (Muito alta)</option>
          </select>
        </div>
        <div>
          <label class="modal-label" for="pub-imp">Impacto (Gravidade)</label>
          <select id="pub-imp" class="field-select-box" onchange="updatePublishPreview()" required>
            <option value="Muito Baixo">Muito Baixo</option>
            <option value="Baixo">Baixo</option>
            <option value="Moderado" selected>Moderado</option>
            <option value="Alto">Alto</option>
            <option value="Muito Alto">Muito Alto</option>
          </select>
        </div>
        <div class="modal-field-full" style="font-size:12px;">
          Nível calculado automaticamente: <span id="pub-nivel-preview" class="risk-badge-level badge-media">Médio</span>
        </div>
        <div class="modal-field-full">
          <label class="modal-label" for="pub-justificativa">Justificativa da escolha</label>
          <textarea id="pub-justificativa" class="field-input-box" rows="2" required placeholder="Explique o motivo da probabilidade e do impacto escolhidos."></textarea>
        </div>
        <div class="modal-field-full">
          <label class="modal-label" for="pub-resposta">Ação Preventiva / Resposta ao Risco</label>
          <textarea id="pub-resposta" class="field-input-box" rows="2" required placeholder="O que a equipe vai fazer para evitar ou mitigar esse risco?"></textarea>
        </div>
        <div class="modal-field-full">
          <label class="modal-label" for="pub-responsavel">Responsável pelo Acompanhamento</label>
          <input type="text" id="pub-responsavel" class="field-input-box" required placeholder="Nome ou função do responsável na equipe">
        </div>
      </div>
      <div class="modal-footer-btns">
        <button type="button" class="btn-action-neutral" onclick="closePublishModal()">Cancelar</button>
        <button type="submit" class="btn-action-primary">Publicar no GitHub (Todos Veem)</button>
      </div>
    </form>
  </div>
</div>

<div id="delete-modal" class="modal-overlay" style="display:none;" onclick="if(event.target===this) closeDeleteModal()" role="dialog" aria-modal="true" aria-labelledby="modal-delete-title">
  <div class="modal-container" style="max-width:420px;">
    <h3 class="modal-heading" id="modal-delete-title">Remover Rascunho</h3>
    <div id="modal-delete-desc" class="modal-body-text"></div>
    <div class="modal-footer-btns">
      <button type="button" class="btn-action-neutral" onclick="closeDeleteModal()">Cancelar</button>
      <button type="button" class="btn-action-primary" onclick="confirmDeleteDraft()">Confirmar Exclusão</button>
    </div>
  </div>
</div>

<input type="file" id="json-import-input" accept=".json,application/json" style="display:none">

<script>
const TURMA_LABEL = ${JSON.stringify(TURMA_LABEL)};
const STORAGE_PREFIX = ${JSON.stringify(STORAGE_PREFIX)};
const REPO_INFO = { owner: ${JSON.stringify(REPO_OWNER)}, repo: ${JSON.stringify(REPO_NAME)} };
const FIRST_TEAM_KEY = ${JSON.stringify(firstTeamKey)};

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
let pendingDeleteDraft = null;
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
    code: "R" + issue.number,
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

function getDraftStorageKey(teamKey) {
  return STORAGE_PREFIX + "drafts_" + teamKey;
}

function getTeamDrafts(teamKey) {
  try {
    const raw = localStorage.getItem(getDraftStorageKey(teamKey));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveTeamDrafts(teamKey, drafts) {
  try {
    localStorage.setItem(getDraftStorageKey(teamKey), JSON.stringify(drafts));
  } catch (e) {}
}

function getTeamRisks(teamKey) {
  const published = allGithubRisks
    .filter(function(r) { return r.teamKey === teamKey; })
    .sort(function(a, b) { return new Date(a.createdAt) - new Date(b.createdAt); })
    .map(function(r, idx) {
      return Object.assign({}, r, { code: "R" + (idx + 1) });
    });

  const drafts = getTeamDrafts(teamKey).map(function(d, idx) {
    return Object.assign({}, d, {
      code: "L" + (idx + 1),
      isDraft: true
    });
  });

  return { published: published, drafts: drafts, all: published.concat(drafts) };
}

function updateSyncPill() {
  const pill = document.getElementById("sync-status-pill");
  if (!pill) return;
  const totalPub = allGithubRisks.length;
  if (syncMeta.source === "live") {
    pill.className = "sync-pill live";
    pill.innerHTML = '<span class="sync-dot"></span><span>Sincronizado ao vivo (' + totalPub + (totalPub === 1 ? ' risco público' : ' riscos públicos') + ')</span>';
  } else if (syncMeta.source === "snapshot") {
    pill.className = "sync-pill cache";
    const dt = syncMeta.updatedAt ? new Date(syncMeta.updatedAt).toLocaleString("pt-BR") : "cache";
    pill.innerHTML = '<span class="sync-dot"></span><span>Via repositório (' + totalPub + ' riscos &middot; ' + dt + ')</span>';
  } else {
    pill.className = "sync-pill";
    pill.innerHTML = '<span class="sync-dot"></span><span>Sincronizando...</span>';
  }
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
    statusBar.textContent = "Atualizando riscos publicados no GitHub...";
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
  updateSyncPill();
  renderApp();

  if (isManualClick) {
    showSaveFeedback(loaded
      ? "Dados sincronizados! Todos os riscos publicados pela equipe estão visíveis."
      : "Não foi possível consultar o GitHub agora. Tente novamente em instantes.");
  }
}

function showSaveFeedback(message) {
  const banner = document.getElementById("save-feedback");
  if (!banner) return;
  banner.style.display = "flex";
  banner.innerHTML = '<span>' + escapeHtml(message) + '</span><button type="button" style="background:none;border:none;cursor:pointer;font-size:16px;font-weight:bold;color:#166534;" onclick="this.parentElement.style.display=\\'none\\'">&times;</button>';
  clearTimeout(window.__saveTimeout);
  window.__saveTimeout = setTimeout(function() {
    const b = document.getElementById("save-feedback");
    if (b) b.style.display = "none";
  }, 5000);
}

function handleSearchFilter(term) {
  const query = (term || "").toLowerCase().trim();
  document.querySelectorAll(".project-item-row").forEach(function(row) {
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

  html += '<div class="collab-notice noprint">';
  html += '  <div><strong>Colaboração Compartilhada (GitHub):</strong> Qualquer integrante do grupo com conta no GitHub pode cadastrar riscos. Tudo o que for publicado aparece automaticamente para todos os colegas e para a professora.</div>';
  html += '  <button type="button" class="btn-action-primary" onclick="openPublishModal(\\'' + FIRST_TEAM_KEY + '\\')">+ Cadastrar Risco (Todos Veem)</button>';
  html += '</div>';

  html += '<div class="directory-panel">';
  html += '  <div class="directory-header">';
  html += '    <span class="directory-header-title">Projetos de Software Cadastrados (' + escapeHtml(TURMA_LABEL) + ')</span>';
  html += '    <span style="font-size:11.5px; color:var(--text-muted); font-weight:600;">Total: ' + (totalProjects === 1 ? '1 projeto' : totalProjects + ' projetos') + '</span>';
  html += '  </div>';
  html += '  <div class="project-directory-list">';

  keys.forEach(function(key) {
    const team = TEAMS[key];
    const data = getTeamRisks(key);
    const pubCount = data.published.length;
    const quadroUrl = team.quadro || team.projects || team.trello || "";

    html += '  <div class="project-item-row">';
    html += '    <div class="project-info-main">';
    html += '      <div class="project-title-line">';
    html += '        <span class="team-tag-pill">' + team.id + '</span>';
    html += '        <a href="?equipe=' + team.id + '" class="project-name-link">' + escapeHtml(team.name) + '</a>';
    html += '      </div>';
    html += '      <p class="project-scope-text">' + escapeHtml(team.description) + '</p>';
    html += '    </div>';

    html += '    <div class="project-team-meta">';
    html += '      <div class="po-info-text"><span class="po-label-prefix">PO:</span>' + escapeHtml(team.po) + '</div>';
    html += '      <div class="roster-info-text">' + escapeHtml(team.integrantes) + '</div>';
    html += '    </div>';

    html += '    <div class="project-resources-cell">';
    if (team.prototipo) {
      const pLabel = team.prototipo.includes("figma") ? "Figma" : (team.prototipo.includes("canva") ? "Canva" : "Protótipo");
      html += '      <a href="' + team.prototipo + '" target="_blank" rel="noopener" class="resource-badge-btn">Protótipo (' + pLabel + ')</a>';
    }
    if (quadroUrl) {
      const bLabel = quadroUrl.includes("github") ? "GitHub" : "Trello";
      html += '      <a href="' + quadroUrl + '" target="_blank" rel="noopener" class="resource-badge-btn">Quadro (' + bLabel + ')</a>';
    }
    if (team.doc) {
      html += '      <a href="https://github.com/' + REPO_INFO.owner + '/' + REPO_INFO.repo + '/blob/main/' + team.doc + '" target="_blank" rel="noopener" class="resource-badge-btn">Especificação</a>';
    }
    if (!team.prototipo && !quadroUrl && !team.doc) {
      html += '      <span style="font-size:11px; color:var(--text-muted);">&mdash;</span>';
    }
    html += '    </div>';

    html += '    <div class="project-action-cell noprint">';
    html += '      <span class="risk-count-indicator">' + pubCount + (pubCount === 1 ? ' risco publicado' : ' riscos publicados') + '</span>';
    html += '      <a href="?equipe=' + team.id + '" class="btn-access-matrix">Acessar Matriz</a>';
    html += '    </div>';
    html += '  </div>';
  });

  html += '  </div>';
  html += '</div>';
  container.innerHTML = html;
}

function renderTeamView(teamKey, container) {
  const team = TEAMS[teamKey];
  const data = getTeamRisks(teamKey);
  const allRisks = data.all;
  const example = (DEFAULT_EXAMPLES[teamKey] && DEFAULT_EXAMPLES[teamKey][0]) ? DEFAULT_EXAMPLES[teamKey][0] : null;
  const quadroUrl = team.quadro || team.projects || team.trello || "";

  let html = '';

  html += '<div class="team-header-panel">';
  html += '  <div class="team-top-row noprint">';
  html += '    <a href="index.html" class="btn-back-link">&larr; Voltar para os Projetos</a>';
  html += '    <button type="button" class="btn-action-primary" onclick="openPublishModal(\\'' + teamKey + '\\')">+ Cadastrar Risco para Todos (GitHub)</button>';
  html += '  </div>';
  html += '  <h2 class="team-project-title">Projeto: ' + escapeHtml(team.name) + ' <span class="team-tag-pill">' + team.id + '</span></h2>';
  html += '  <p class="team-project-desc">' + escapeHtml(team.description) + '</p>';
  html += '  <div class="team-details-grid">';
  html += '    <div class="detail-field"><strong>Product Owner:</strong> <span>' + escapeHtml(team.po) + '</span></div>';
  html += '    <div class="detail-field"><strong>Equipe:</strong> <span>' + escapeHtml(team.integrantes) + '</span></div>';
  if (team.prototipo || quadroUrl || team.doc || team.form || team.formulario) {
    html += '    <div class="detail-field-links noprint">';
    if (team.prototipo) {
      html += '      <a href="' + team.prototipo + '" target="_blank" rel="noopener" class="resource-badge-btn">Acessar Protótipo</a>';
    }
    if (quadroUrl) {
      html += '      <a href="' + quadroUrl + '" target="_blank" rel="noopener" class="resource-badge-btn">Quadro de Tarefas</a>';
    }
    if (team.doc) {
      html += '      <a href="https://github.com/' + REPO_INFO.owner + '/' + REPO_INFO.repo + '/blob/main/' + team.doc + '" target="_blank" rel="noopener" class="resource-badge-btn">Especificação Técnica</a>';
    }
    if (team.form || team.formulario) {
      html += '      <a href="' + (team.form || team.formulario) + '" target="_blank" rel="noopener" class="resource-badge-btn">Formulário de Pesquisa</a>';
    }
    html += '    </div>';
  }
  html += '  </div>';
  html += '</div>';

  if (example) {
    let exCls = "badge-media";
    if (example.nivel === "Baixo") exCls = "badge-baixa";
    if (example.nivel === "Alto") exCls = "badge-alta";
    html += '<div class="example-guide-box noprint">';
    html += '  <div class="example-guide-header">Exemplo Didático de Risco (Referência — não entra na sua matriz)</div>';
    html += '  <table class="example-guide-table"><tbody>';
    html += '    <tr><th>Risco:</th><td>' + escapeHtml(example.risco) + '</td></tr>';
    html += '    <tr><th>Causa e Consequência:</th><td>' + escapeHtml(example.causaConsequencia) + '</td></tr>';
    html += '    <tr><th>Probabilidade &amp; Impacto:</th><td><strong>' + example.probabilidade + '</strong> &middot; <strong>' + example.impacto + '</strong> &nbsp; <span class="risk-badge-level ' + exCls + '">' + example.nivel + '</span></td></tr>';
    html += '    <tr><th>Ação Preventiva:</th><td>' + escapeHtml(example.resposta) + '</td></tr>';
    html += '  </tbody></table>';
    html += '</div>';
  }

  html += '<div class="matrix-section">';
  html += '  <div class="matrix-section-header">';
  html += '    <div>';
  html += '      <h3 class="section-heading-title">Matriz de Probabilidade &times; Impacto (5x5)</h3>';
  html += '      <p style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">Os riscos publicados no GitHub (R1, R2...) ficam visíveis para toda a equipe e para a professora.</p>';
  html += '    </div>';
  html += '    <div class="matrix-legend-row noprint">';
  html += '      <span class="legend-pill-item"><span class="color-dot dot-baixo"></span> Baixo</span>';
  html += '      <span class="legend-pill-item"><span class="color-dot dot-medio"></span> Médio</span>';
  html += '      <span class="legend-pill-item"><span class="color-dot dot-alto"></span> Alto</span>';
  html += '    </div>';
  html += '  </div>';

  html += '  <div class="matrix-scroll-wrapper">';
  html += '    <table class="matrix-table"><thead>';
  html += '      <tr><th rowspan="2" class="matrix-corner-th">Probabilidade</th><th colspan="5" class="matrix-axis-header">Impacto (Gravidade para o Projeto de Software)</th></tr>';
  html += '      <tr>';
  IMP_COLS.forEach(function(imp) { html += '<th class="matrix-col-th">' + imp + '</th>'; });
  html += '      </tr></thead><tbody>';

  PROB_ROWS.forEach(function(prob) {
    html += '      <tr><th class="matrix-prob-th">' + prob + '</th>';
    IMP_COLS.forEach(function(imp) {
      const level = MATRIX_LEVELS[prob][imp];
      const cls = (level === "Baixo") ? "cell-baixa" : ((level === "Alto") ? "cell-alta" : "cell-media");
      const cellRisks = allRisks.filter(function(r) { return r.probabilidade === prob && r.impacto === imp; });
      html += '<td class="matrix-cell ' + cls + '"><div class="cell-chips-holder" id="' + cellDomId(prob, imp) + '">';
      cellRisks.forEach(function(r) {
        const chipCls = r.isDraft ? "risk-matrix-chip draft-chip" : "risk-matrix-chip";
        html += '<a href="#row-' + r.code + '" class="' + chipCls + '" title="' + escapeHtml(r.code + ': ' + r.risco) + '"><strong>' + r.code + '</strong></a>';
      });
      html += '</div></td>';
    });
    html += '      </tr>';
  });

  html += '    </tbody></table>';
  html += '  </div>';
  html += '</div>';

  html += '<div class="table-section">';
  html += '  <div class="table-toolbar">';
  html += '    <div>';
  html += '      <h3 class="section-heading-title">Registro Compartilhado de Riscos</h3>';
  html += '      <p style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">Qualquer integrante da equipe pode adicionar riscos usando sua própria conta do GitHub.</p>';
  html += '    </div>';
  html += '    <div class="table-actions-group noprint">';
  html += '      <button type="button" class="btn-action-primary" onclick="openPublishModal(\\'' + teamKey + '\\')">+ Cadastrar Risco (Todos Veem)</button>';
  html += '      <button type="button" class="btn-action-dark" onclick="addDraftRow(\\'' + teamKey + '\\')">+ Rascunho Local</button>';
  html += '      <button type="button" class="btn-action-neutral" onclick="fetchRisksData(true)">Atualizar</button>';
  html += '      <button type="button" class="btn-action-neutral" onclick="exportTeamJson(\\'' + teamKey + '\\')">Baixar JSON</button>';
  html += '      <button type="button" class="btn-action-neutral" onclick="triggerImportJson(\\'' + teamKey + '\\')">Carregar JSON</button>';
  html += '      <button type="button" class="btn-action-neutral" onclick="window.print()">Imprimir / PDF</button>';
  html += '    </div>';
  html += '  </div>';

  if (data.drafts.length > 0) {
    html += '  <div class="draft-warning-banner noprint">';
    html += '    Atenção: você possui ' + data.drafts.length + ' rascunho(s) local(is) salvo(s) apenas neste navegador. Seus colegas e a professora ainda NÃO veem esses itens — clique em <strong>Publicar no GitHub</strong> na linha correspondente para enviar!';
    html += '  </div>';
  }

  html += '  <div id="save-feedback" class="save-feedback-banner" style="display:none;"></div>';

  html += '  <div class="table-responsive-box"><table class="data-grid-table"><thead><tr>';
  html += '    <th class="col-id">ID</th>';
  html += '    <th class="col-risco">Risco Identificado</th>';
  html += '    <th class="col-causa">Causa e Consequência</th>';
  html += '    <th class="col-prob">Probabilidade</th>';
  html += '    <th class="col-imp">Impacto</th>';
  html += '    <th class="col-nivel">Nível</th>';
  html += '    <th class="col-resposta">Ação Preventiva / Resposta</th>';
  html += '    <th class="col-resp">Responsável</th>';
  html += '    <th class="col-acoes noprint">Ações</th>';
  html += '  </tr></thead><tbody id="risks-tbody">';

  if (allRisks.length === 0) {
    html += '  <tr><td colspan="9" style="text-align:center; padding:26px; color:var(--text-muted);">';
    html += '    Nenhum risco publicado para esta equipe ainda. Clique em <strong>+ Cadastrar Risco (Todos Veem)</strong> para registrar o primeiro risco no GitHub.';
    html += '  </td></tr>';
  } else {
    allRisks.forEach(function(r) {
      html += renderRiskRowHtml(teamKey, r);
    });
  }

  html += '  </tbody></table></div>';
  html += '</div>';

  html += '<div class="scales-panel noprint">';
  html += '  <h3 class="section-heading-title">Escalas Técnicas de Apoio à Decisão</h3>';
  html += '  <div class="scales-columns">';
  html += '    <div><div class="scale-col-title">Probabilidade (Chance de Ocorrência)</div>';
  html += '      <table class="ref-scale-table"><thead><tr><th>Chance</th><th>Nível</th><th>Critério</th></tr></thead><tbody>';
  html += '        <tr><td><strong>10%</strong></td><td>Muito Baixa</td><td>Incerteza mínima, equipe domina a técnica.</td></tr>';
  html += '        <tr><td><strong>30%</strong></td><td>Baixa</td><td>Pouca probabilidade de impacto adverso.</td></tr>';
  html += '        <tr><td><strong>50%</strong></td><td>Média</td><td>Pode ocorrer por prazos curtos ou requisitos em aberto.</td></tr>';
  html += '        <tr><td><strong>70%</strong></td><td>Alta</td><td>Tecnologia nova ou dependência externa.</td></tr>';
  html += '        <tr><td><strong>90%</strong></td><td>Muito Alta</td><td>Quase certeza sem mitigação imediata.</td></tr>';
  html += '      </tbody></table></div>';
  html += '    <div><div class="scale-col-title">Impacto (Gravidade para o Software)</div>';
  html += '      <table class="ref-scale-table"><thead><tr><th>Gravidade</th><th>Efeito Observado</th></tr></thead><tbody>';
  html += '        <tr><td><strong>Muito Baixo</strong></td><td>Ajuste cosmético e rápido, sem atrasos.</td></tr>';
  html += '        <tr><td><strong>Baixo</strong></td><td>Pequeno retrabalho resolvido em poucas horas.</td></tr>';
  html += '        <tr><td><strong>Moderado</strong></td><td>Atrasa entrega parcial ou exige refatoração.</td></tr>';
  html += '        <tr><td><strong>Alto</strong></td><td>Compromete entrega crítica ou quebra fluxo principal.</td></tr>';
  html += '        <tr><td><strong>Muito Alto</strong></td><td>Inviabiliza a entrega ou compromete o sistema todo.</td></tr>';
  html += '      </tbody></table></div>';
  html += '  </div>';
  html += '</div>';

  container.innerHTML = html;
  attachDraftListeners(teamKey);
}

function renderRiskRowHtml(teamKey, r) {
  const lvlCls = (r.nivel === "Baixo") ? "badge-baixa" : ((r.nivel === "Alto") ? "badge-alta" : "badge-media");

  if (r.isDraft) {
    let pOpts = PROB_ROWS.map(function(p) {
      return '<option value="' + p + '"' + (r.probabilidade === p ? ' selected' : '') + '>' + p + '</option>';
    }).join("");
    let iOpts = IMP_COLS.map(function(i) {
      return '<option value="' + i + '"' + (r.impacto === i ? ' selected' : '') + '>' + i + '</option>';
    }).join("");

    let h = '<tr id="row-' + r.code + '" class="row-draft" data-code="' + r.code + '" data-draft-id="' + escapeHtml(r.draftId) + '">';
    h += '  <td style="text-align:center;"><strong>' + r.code + '</strong><br><span class="origin-badge origin-draft">Rascunho local</span></td>';
    h += '  <td><div class="print-cell-text">' + escapeHtml(r.risco || '-') + '</div><textarea class="field-input-box draft-field screen-only" data-draft-id="' + escapeHtml(r.draftId) + '" data-field="risco" rows="2" placeholder="Descreva o risco...">' + escapeHtml(r.risco) + '</textarea></td>';
    h += '  <td><div class="print-cell-text">' + escapeHtml(r.causaConsequencia || '-') + '</div><textarea class="field-input-box draft-field screen-only" data-draft-id="' + escapeHtml(r.draftId) + '" data-field="causaConsequencia" rows="2" placeholder="Causa e consequência...">' + escapeHtml(r.causaConsequencia) + '</textarea></td>';
    h += '  <td style="text-align:center;"><div class="print-cell-text"><strong>' + escapeHtml(r.probabilidade) + '</strong></div><select class="field-select-box draft-field screen-only" data-draft-id="' + escapeHtml(r.draftId) + '" data-field="probabilidade">' + pOpts + '</select></td>';
    h += '  <td style="text-align:center;"><div class="print-cell-text"><strong>' + escapeHtml(r.impacto) + '</strong></div><select class="field-select-box draft-field screen-only" data-draft-id="' + escapeHtml(r.draftId) + '" data-field="impacto">' + iOpts + '</select></td>';
    h += '  <td style="text-align:center; vertical-align:middle;"><span class="risk-badge-level ' + lvlCls + '" id="badge-' + r.code + '">' + escapeHtml(r.nivel) + '</span></td>';
    h += '  <td><div class="print-cell-text">' + escapeHtml(r.resposta || '-') + '</div><textarea class="field-input-box draft-field screen-only" data-draft-id="' + escapeHtml(r.draftId) + '" data-field="resposta" rows="2" placeholder="Ação preventiva...">' + escapeHtml(r.resposta) + '</textarea></td>';
    h += '  <td><div class="print-cell-text">' + escapeHtml(r.responsavel || '-') + '</div><input type="text" class="field-input-box draft-field screen-only" data-draft-id="' + escapeHtml(r.draftId) + '" data-field="responsavel" value="' + escapeHtml(r.responsavel) + '" placeholder="Responsável..."></td>';
    h += '  <td class="noprint"><div class="row-action-stack">';
    h += '    <button type="button" class="btn-row-publish" onclick="publishDraftToGithub(\\'' + teamKey + '\\', \\'' + escapeHtml(r.draftId) + '\\')">Publicar no GitHub</button>';
    h += '    <button type="button" class="btn-row-action-delete" onclick="openDeleteDraftModal(\\'' + teamKey + '\\', \\'' + escapeHtml(r.draftId) + '\\', \\'' + r.code + '\\')">Excluir</button>';
    h += '  </div></td>';
    h += '</tr>';
    return h;
  }

  let h = '<tr id="row-' + r.code + '" data-code="' + r.code + '">';
  h += '  <td style="text-align:center;"><strong>' + r.code + '</strong><br><a href="' + escapeHtml(r.issueUrl) + '" target="_blank" rel="noopener" class="origin-badge origin-github" title="Issue #' + r.issueNumber + ' por @' + escapeHtml(r.authorLogin) + '">GitHub #' + r.issueNumber + '<br>@' + escapeHtml(r.authorLogin) + '</a></td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.risco) + '</div></td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.causaConsequencia || '-') + '</div></td>';
  h += '  <td style="text-align:center; vertical-align:middle;"><strong>' + escapeHtml(r.probabilidade) + '</strong></td>';
  h += '  <td style="text-align:center; vertical-align:middle;"><strong>' + escapeHtml(r.impacto) + '</strong></td>';
  h += '  <td style="text-align:center; vertical-align:middle;"><span class="risk-badge-level ' + lvlCls + '">' + escapeHtml(r.nivel) + '</span></td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.resposta || '-') + '</div></td>';
  h += '  <td><div class="readonly-cell-text">' + escapeHtml(r.responsavel || '-') + '</div></td>';
  h += '  <td class="noprint"><div class="row-action-stack">';
  h += '    <a href="' + escapeHtml(r.issueUrl) + '" target="_blank" rel="noopener" class="btn-row-github" title="Abrir Issue no GitHub para editar, comentar ou fechar">Abrir no GitHub</a>';
  h += '  </div></td>';
  h += '</tr>';
  return h;
}

function attachDraftListeners(teamKey) {
  document.querySelectorAll(".draft-field").forEach(function(el) {
    const evtName = (el.tagName === "SELECT") ? "change" : "input";
    el.addEventListener(evtName, function() {
      const draftId = this.dataset.draftId;
      const field = this.dataset.field;
      const val = this.value;
      const drafts = getTeamDrafts(teamKey);
      const item = drafts.find(function(d) { return d.draftId === draftId; });
      if (!item) return;
      item[field] = val;
      if (field === "probabilidade" || field === "impacto") {
        item.nivel = (MATRIX_LEVELS[item.probabilidade] && MATRIX_LEVELS[item.probabilidade][item.impacto]) || "Médio";
        saveTeamDrafts(teamKey, drafts);
        renderApp();
      } else {
        saveTeamDrafts(teamKey, drafts);
      }
    });
  });
}

function addDraftRow(teamKey) {
  const drafts = getTeamDrafts(teamKey);
  drafts.push({
    draftId: "draft_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    teamKey: teamKey,
    risco: "",
    causaConsequencia: "",
    probabilidade: "50%",
    impacto: "Moderado",
    nivel: "Médio",
    justificativa: "",
    resposta: "",
    responsavel: ""
  });
  saveTeamDrafts(teamKey, drafts);
  renderApp();
  showSaveFeedback("Rascunho local criado! Preencha e clique em 'Publicar no GitHub' para compartilhar com a equipe.");
}

function openDeleteDraftModal(teamKey, draftId, code) {
  pendingDeleteDraft = { teamKey: teamKey, draftId: draftId, code: code };
  document.getElementById("modal-delete-desc").innerHTML =
    "Deseja remover o rascunho local <strong>" + escapeHtml(code) + "</strong> deste navegador?";
  document.getElementById("delete-modal").style.display = "flex";
}

function closeDeleteModal() {
  document.getElementById("delete-modal").style.display = "none";
  pendingDeleteDraft = null;
}

function confirmDeleteDraft() {
  if (!pendingDeleteDraft) return;
  const { teamKey, draftId } = pendingDeleteDraft;
  const next = getTeamDrafts(teamKey).filter(function(d) { return d.draftId !== draftId; });
  saveTeamDrafts(teamKey, next);
  closeDeleteModal();
  renderApp();
}

function buildGithubIssueUrl(payload) {
  const team = TEAMS[payload.teamKey] || TEAMS[FIRST_TEAM_KEY];
  const titleSummary = (payload.risco || "Novo risco").trim().slice(0, 70);
  const title = "[" + team.id + "] " + titleSummary;

  const params = new URLSearchParams({
    template: "registrar-risco.yml",
    title: title,
    equipe: team.issueOption || team.id,
    risco: payload.risco || "",
    causa_consequencia: payload.causaConsequencia || "",
    probabilidade: payload.probabilidade || "50%",
    impacto: payload.impacto || "Moderado",
    justificativa: payload.justificativa || ("Classificação " + (payload.nivel || "Médio") + " conforme matriz 5x5."),
    resposta: payload.resposta || "",
    responsavel: payload.responsavel || ""
  });

  return "https://github.com/" + REPO_INFO.owner + "/" + REPO_INFO.repo + "/issues/new?" + params.toString();
}

function openPublishModal(teamKey, draftItem) {
  const select = document.getElementById("pub-equipe");
  select.innerHTML = Object.keys(TEAMS).map(function(k) {
    const label = TEAMS[k].issueOption || (TEAMS[k].id + " - " + TEAMS[k].name);
    return '<option value="' + k + '"' + (k === teamKey ? ' selected' : '') + '>' + escapeHtml(label) + '</option>';
  }).join("");

  document.getElementById("pub-draft-id").value = draftItem ? draftItem.draftId : "";
  document.getElementById("pub-risco").value = draftItem ? (draftItem.risco || "") : "";
  document.getElementById("pub-causa").value = draftItem ? (draftItem.causaConsequencia || "") : "";
  document.getElementById("pub-prob").value = draftItem ? (draftItem.probabilidade || "50%") : "50%";
  document.getElementById("pub-imp").value = draftItem ? (draftItem.impacto || "Moderado") : "Moderado";
  document.getElementById("pub-justificativa").value = draftItem ? (draftItem.justificativa || "") : "";
  document.getElementById("pub-resposta").value = draftItem ? (draftItem.resposta || "") : "";
  document.getElementById("pub-responsavel").value = draftItem ? (draftItem.responsavel || "") : "";

  updatePublishPreview();
  document.getElementById("publish-modal").style.display = "flex";
}

function publishDraftToGithub(teamKey, draftId) {
  const draft = getTeamDrafts(teamKey).find(function(d) { return d.draftId === draftId; });
  if (!draft) return;
  openPublishModal(teamKey, draft);
}

function closePublishModal() {
  document.getElementById("publish-modal").style.display = "none";
}

function updatePublishPreview() {
  const prob = document.getElementById("pub-prob").value;
  const imp = document.getElementById("pub-imp").value;
  const nivel = (MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) ? MATRIX_LEVELS[prob][imp] : "Médio";
  const badge = document.getElementById("pub-nivel-preview");
  badge.textContent = nivel;
  badge.className = "risk-badge-level " + (nivel === "Baixo" ? "badge-baixa" : (nivel === "Alto" ? "badge-alta" : "badge-media"));
}

function submitPublishModal(e) {
  e.preventDefault();
  const teamKey = document.getElementById("pub-equipe").value;
  const draftId = document.getElementById("pub-draft-id").value;
  const prob = document.getElementById("pub-prob").value;
  const imp = document.getElementById("pub-imp").value;
  const nivel = (MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) ? MATRIX_LEVELS[prob][imp] : "Médio";

  const payload = {
    teamKey: teamKey,
    risco: document.getElementById("pub-risco").value.trim(),
    causaConsequencia: document.getElementById("pub-causa").value.trim(),
    probabilidade: prob,
    impacto: imp,
    nivel: nivel,
    justificativa: document.getElementById("pub-justificativa").value.trim(),
    resposta: document.getElementById("pub-resposta").value.trim(),
    responsavel: document.getElementById("pub-responsavel").value.trim()
  };

  const url = buildGithubIssueUrl(payload);
  lastPublishedWindowOpenedAt = Date.now();
  window.open(url, "_blank", "noopener");

  if (draftId) {
    const next = getTeamDrafts(teamKey).filter(function(d) { return d.draftId !== draftId; });
    saveTeamDrafts(teamKey, next);
  }

  closePublishModal();
  renderApp();
  showSaveFeedback("Página do GitHub aberta! Clique em 'Create' lá no GitHub e volte para esta aba — a matriz será atualizada automaticamente.");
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

let pendingImportTeamKey = null;
function triggerImportJson(teamKey) {
  pendingImportTeamKey = teamKey;
  const input = document.getElementById("json-import-input");
  input.value = "";
  input.click();
}

document.getElementById("json-import-input").addEventListener("change", function(e) {
  const file = e.target.files && e.target.files[0];
  if (!file || !pendingImportTeamKey) return;
  const teamKey = pendingImportTeamKey;
  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const parsed = JSON.parse(evt.target.result);
      const list = Array.isArray(parsed.riscos) ? parsed.riscos : (Array.isArray(parsed) ? parsed : []);
      const drafts = getTeamDrafts(teamKey);
      list.forEach(function(item) {
        drafts.push({
          draftId: "draft_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
          teamKey: teamKey,
          risco: item.risco || "",
          causaConsequencia: item.causaConsequencia || item.causa_consequencia || "",
          probabilidade: PROB_ROWS.includes(item.probabilidade) ? item.probabilidade : "50%",
          impacto: IMP_COLS.includes(item.impacto) ? item.impacto : "Moderado",
          nivel: item.nivel || "Médio",
          justificativa: item.justificativa || "",
          resposta: item.resposta || "",
          responsavel: item.responsavel || ""
        });
      });
      saveTeamDrafts(teamKey, drafts);
      renderApp();
      showSaveFeedback(list.length + " risco(s) carregado(s) como rascunho local! Clique em 'Publicar no GitHub' para compartilhar.");
    } catch (err) {
      alert("Erro ao ler JSON: " + err.message);
    }
  };
  reader.readAsText(file, "UTF-8");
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
