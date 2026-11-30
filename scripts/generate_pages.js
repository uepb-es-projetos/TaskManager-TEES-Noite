const fs = require('fs');

// Definition of TEAMS for Turma da Noite
const TEAMS = {
  E1: {
    id: "E1",
    name: "Sistema de Gestão Pedagógica (STC)",
    description: "Sistema web para a gestão pedagógica da rede municipal de ensino de Patos-PB, centralizando o controle de frequência, lançamento de notas e agenda pedagógica para professores e equipes escolares.",
    po: "Gilvandro Alves Martins",
    integrantes: "Gilvandro Alves Martins (PO), Taelis Costa de Holanda (Requisitos e UX), Rodrigo da Nóbrega (Requisitos e UX), Thiago Pereira de Sousa (Qualidade e Doc), Erinilson Magno Santos Paulino (Qualidade e Doc)",
    prototipo: "https://www.figma.com/design/FP8U39nKmd7ZXx4CXlBexY/Arquivo-STC?node-id=0-1&t=XN65AJacee9UW1Lf-1",
    projects: "https://github.com/users/Gilvandro09am/projects/2/views/3?visibleFields=%5B%22Title%22%2C%22Assignees%22%2C%22Status%22%2C%22Sub-issues+progress%22%2C%22Labels%22%2C417747686%2C417748271%2C417748766%2C415307543%2C417750701%5D",
    doc: "docs/ESPECIFICACAO_E1_STC.md"
  },
  E2: {
    id: "E2",
    name: "MeuSaldo (Gestão de Gastos Pessoais)",
    description: "Aplicação web mobile-first para acompanhamento de receitas e despesas com registro rápido em poucos passos, categorização de gastos e alertas visuais de limite mensal (verde, laranja e vermelho).",
    po: "Thyago Oliveira Diniz",
    integrantes: "Thyago Oliveira Diniz (PO / Fullstack), Arthur Henrique Alexandre Bezerra (Qualidade e Doc), Weverton Mamede Leite (Requisitos e UX), Ana Luiza Pereira Tenorio (Requisitos e UX / Frontend), Damião da Silva (Qualidade e Doc / Backend)",
    prototipo: "https://www.figma.com/design/0DHmxuAOckP7nuUfkpxk6D/APPmeuSaldo?node-id=0-1&t=uXAsdVIVsWUb6MfX-1",
    projects: "https://github.com/users/thyagodnz/projects/2",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSff6AJW3nrNlzd5RVQh8Lb2t4y5nDya72Js9la7WeDtn7yRag/viewform?usp=publish-editor",
    doc: "docs/ESPECIFICACAO_E2_MEUSALDO.md"
  }
};

const EXAMPLES = {
  E1: [
    {
      code: "R1",
      teamKey: "E1",
      risco: "Inconsistência no registro de frequência duplicada ou descontinuada",
      causaConsequencia: "Falta de validação de duplicidade por aluno e data no diário de classe. Pode gerar conflito nos relatórios de faltas e notas bimestrais.",
      probabilidade: "50%",
      impacto: "Alto",
      nivel: "Alto",
      resposta: "Implementar regra de integridade no backend e no banco impedindo gravação de frequência duplicada para o mesmo aluno na mesma data e período.",
      responsavel: "Gilvandro Alves (PO) e QA",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ],
  E2: [
    {
      code: "R1",
      teamKey: "E2",
      risco: "Atraso no registro manual das despesas diárias pelo usuário",
      causaConsequencia: "Processo de cadastro com muitas etapas pode desmotivar o usuário a manter os registros em dia, comprometendo a precisão do saldo e dos relatórios.",
      probabilidade: "70%",
      impacto: "Moderado",
      nivel: "Médio",
      resposta: "Garantir o fluxo rápido de adição de receitas e despesas em até 3 cliques, com valores e categorias predefinidas.",
      responsavel: "Ana Luiza (UX/Frontend) e Thyago (Fullstack)",
      isExample: true,
      createdAt: "2026-11-25T10:00:00Z"
    }
  ]
};

const MASTER_CSS = `
  /* ==========================================================================
     SISTEMA DE DESIGN INSTITUCIONAL UEPB - PADRÃO DE ALTA DENSIDADE (LINEAR/GITHUB)
     Paleta rigorosa: Preto, Vermelho UEPB e Branco.
     Sem cards inflados, sem gradientes roxos/azuis, sem sombras pesadas, sem emojis.
     ========================================================================== */

  :root {
    --uepb-red: #9E1B22;
    --uepb-red-hover: #7E1218;
    --uepb-red-subtle: #FEF2F2;
    --uepb-red-border: #FCA5A5;
    
    --uepb-black: #0F172A;
    --uepb-black-soft: #1E293B;
    --uepb-black-pure: #000000;
    
    --bg-page: #F8FAFC;
    --bg-surface: #FFFFFF;
    
    --border-subtle: #E2E8F0;
    --border-medium: #CBD5E1;
    --border-strong: #94A3B8;
    
    --text-primary: #0F172A;
    --text-secondary: #334155;
    --text-muted: #64748B;

    /* Matriz de Riscos: cores de alta legibilidade (Radix/Tailwind) */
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

    /* Grade 5x5 da Matriz: cores escuras e contrastantes */
    --matrix-low-bg: #86EFAC;
    --matrix-low-border: #4ADE80;
    --matrix-med-bg: #FDE047;
    --matrix-med-border: #EAB308;
    --matrix-high-bg: #F87171;
    --matrix-high-border: #EF4444;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: var(--bg-page);
    color: var(--text-primary);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", "Helvetica Neue", Arial, sans-serif;
    font-size: 13.5px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* BARRA SUPERIOR INSTITUCIONAL DISCRETA */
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
  }

  .topbar-turma-badge {
    font-size: 11px;
    font-weight: 700;
    color: #FFFFFF;
    background: transparent;
    padding: 0;
    border: none;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    line-height: 1.3;
    display: inline-flex;
    align-items: center;
  }

  .topbar-sep {
    color: #64748B;
    font-size: 11px;
    user-select: none;
  }

  .topbar-btn-refresh {
    font-size: 11px;
    font-weight: 500;
    color: #FFFFFF;
    background: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    line-height: 1.3;
    display: inline-flex;
    align-items: center;
    transition: opacity 0.15s ease;
  }

  .topbar-btn-refresh:hover {
    opacity: 0.8;
    text-decoration: underline;
  }

  /* CABECALHO PRINCIPAL UNIFICADO E ELEGANTE */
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

  .brand-group {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .uepb-logo-img {
    height: 64px;
    max-height: 70px;
    width: auto;
    display: block;
    object-fit: contain;
  }

  .brand-divider {
    width: 1px;
    height: 48px;
    background-color: var(--border-medium);
  }

  .brand-titles {
    display: flex;
    flex-direction: column;
  }

  .brand-discipline {
    font-size: 16px;
    font-weight: 700;
    color: var(--uepb-black);
    line-height: 1.25;
    letter-spacing: -0.01em;
  }

  .brand-sub {
    font-size: 12px;
    color: var(--text-muted);
    font-weight: 500;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .turma-badge-pill {
    font-size: 11.5px;
    font-weight: 700;
    color: var(--uepb-red);
    background-color: var(--uepb-red-subtle);
    border: 1px solid var(--uepb-red-border);
    padding: 3px 10px;
    border-radius: 4px;
    letter-spacing: 0.02em;
  }

  .btn-refresh-data {
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    background-color: #FFFFFF;
    border: 1px solid var(--border-medium);
    padding: 5px 12px;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-refresh-data:hover {
    color: var(--uepb-black);
    border-color: var(--uepb-black);
    background-color: #F8FAFC;
  }

  .btn-header-add {
    font-size: 12px;
    font-weight: 600;
    color: #FFFFFF;
    background-color: var(--uepb-red);
    border: 1px solid var(--uepb-red);
    padding: 5px 12px;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .btn-header-add:hover {
    background-color: var(--uepb-red-hover);
  }

  /* BARRA DE NAVEGAÇÃO DE CONTEXTO / PESQUISA */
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

  .context-title-group {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .context-title {
    font-size: 15px;
    font-weight: 700;
    color: var(--uepb-black);
  }

  .context-meta-tag {
    font-size: 11.5px;
    font-weight: 600;
    color: var(--text-muted);
    background-color: #F1F5F9;
    padding: 2px 8px;
    border-radius: 3px;
    border: 1px solid var(--border-subtle);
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
    transition: all 0.15s ease;
  }

  .search-input-box:focus {
    background-color: #FFFFFF;
    border-color: var(--uepb-black);
    box-shadow: 0 0 0 1px var(--uepb-black);
  }

  /* AREA PRINCIPAL */
  .app-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px 24px 60px;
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
    margin-bottom: 18px;
    font-size: 13px;
    color: var(--risk-low-text);
    font-weight: 600;
  }

  /* ==========================================================================
     DIRETÓRIO DE PROJETOS (ESTILO LINEAR / GITHUB - ALTA DENSIDADE)
     Substitui cards inchados por linhas de projeto funcionais e objetivas
     ========================================================================== */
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

  .project-directory-list {
    display: flex;
    flex-direction: column;
  }

  .project-item-row {
    padding: 18px 20px;
    border-bottom: 1px solid var(--border-subtle);
    display: grid;
    grid-template-columns: 2fr 1.5fr 1fr auto;
    align-items: center;
    gap: 20px;
    transition: background-color 0.15s ease;
  }

  .project-item-row:last-child {
    border-bottom: none;
  }

  .project-item-row:hover {
    background-color: #F8FAFC;
  }

  .project-info-main {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .project-title-line {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .team-tag-pill {
    font-size: 11px;
    font-weight: 800;
    color: #FFFFFF;
    background-color: var(--uepb-black);
    padding: 2px 7px;
    border-radius: 3px;
    letter-spacing: 0.04em;
    line-height: 1.2;
  }

  .project-name-link {
    font-size: 15px;
    font-weight: 700;
    color: var(--uepb-black);
    text-decoration: none;
    transition: color 0.15s ease;
  }

  .project-name-link:hover {
    color: var(--uepb-red);
  }

  .project-scope-text {
    font-size: 12.5px;
    color: var(--text-secondary);
    line-height: 1.45;
  }

  .project-team-meta {
    display: flex;
    flex-direction: column;
    gap: 3px;
    font-size: 12px;
  }

  .po-info-text {
    color: var(--uepb-black);
    font-weight: 600;
  }

  .po-label-prefix {
    color: var(--uepb-red);
    font-weight: 700;
    margin-right: 4px;
  }

  .roster-info-text {
    color: var(--text-muted);
    font-size: 11.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 320px;
  }

  .project-resources-cell {
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: flex-start;
  }

  .resource-badge-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
    background-color: #F1F5F9;
    border: 1px solid var(--border-medium);
    padding: 2px 7px;
    border-radius: 3px;
    text-decoration: none;
    transition: all 0.15s ease;
  }

  .resource-badge-btn:hover {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border-color: var(--uepb-red);
  }

  .project-action-cell {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
  }

  .risk-count-indicator {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
  }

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
    transition: all 0.15s ease;
    white-space: nowrap;
  }

  .btn-access-matrix:hover {
    background-color: var(--uepb-red);
    border-color: var(--uepb-red);
  }

  /* ==========================================================================
     TELA DA EQUIPE: BANNER E INFORMAÇÕES
     ========================================================================== */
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
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 16px;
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
    padding: 4px 8px;
    border: 1px solid var(--border-medium);
    border-radius: 4px;
    background-color: #F8FAFC;
    transition: all 0.15s ease;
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
    margin: 8px 0 6px;
  }

  .team-project-desc {
    font-size: 13.5px;
    color: var(--text-secondary);
    line-height: 1.5;
    margin-bottom: 14px;
  }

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

  .detail-field strong {
    color: var(--uepb-black);
    font-weight: 700;
    margin-right: 4px;
  }

  .detail-field-links {
    grid-column: 1 / -1;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    padding-top: 8px;
    border-top: 1px solid var(--border-subtle);
  }

  /* ==========================================================================
     MATRIZ 5x5 DE RISCOS - DESIGN DE ENGENHARIA DE SOFTWARE
     ========================================================================== */
  .matrix-section {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 6px;
    padding: 20px 24px;
    margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  }

  .matrix-section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .section-heading-title {
    font-size: 16px;
    font-weight: 700;
    color: var(--uepb-black);
    margin: 0;
  }

  .matrix-legend-row {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 12px;
    font-weight: 600;
  }

  .legend-pill-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .color-dot {
    width: 8px;
    height: 8px;
    border-radius: 2px;
  }

  .dot-baixo { background-color: var(--risk-low-dot); }
  .dot-medio { background-color: var(--risk-med-dot); }
  .dot-alto { background-color: var(--risk-high-dot); }

  .matrix-scroll-wrapper {
    width: 100%;
    overflow-x: auto;
  }

  table.matrix-table {
    width: 100%;
    min-width: 740px;
    border-collapse: separate;
    border-spacing: 4px;
    table-layout: fixed;
  }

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
    vertical-align: middle;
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
    vertical-align: middle;
    padding: 6px;
    border: 1px solid var(--border-medium);
    border-radius: 3px;
    width: 110px;
  }

  .matrix-cell {
    height: auto;
    min-height: 74px;
    vertical-align: middle;
    text-align: center;
    padding: 6px;
    border-radius: 3px;
    box-sizing: border-box;
    overflow: visible;
  }

  .matrix-cell.cell-baixa {
    background-color: var(--matrix-low-bg) !important;
    border: 1px solid var(--matrix-low-border) !important;
  }

  .matrix-cell.cell-media {
    background-color: var(--matrix-med-bg) !important;
    border: 1px solid var(--matrix-med-border) !important;
  }

  .matrix-cell.cell-alta {
    background-color: var(--matrix-high-bg) !important;
    border: 1px solid var(--matrix-high-border) !important;
  }

  .cell-chips-holder {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-height: 54px;
    width: 100%;
    padding: 2px;
    box-sizing: border-box;
    overflow: visible;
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
    line-height: 1;
    transition: all 0.15s ease;
    cursor: pointer;
  }

  .risk-matrix-chip:hover {
    background-color: var(--uepb-red);
    color: #FFFFFF;
    border-color: var(--uepb-red);
    transform: translateY(-1px);
  }

  /* ==========================================================================
     TABELA DE RISCOS (ESTILO NOTION / LINEAR)
     ========================================================================== */
  .table-section {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 6px;
    padding: 20px 24px;
    margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  }

  .table-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .table-actions-group {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    align-items: center;
  }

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
    transition: background-color 0.15s ease;
  }

  .btn-action-primary:hover {
    background-color: var(--uepb-red-hover);
  }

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
    transition: background-color 0.15s ease;
  }

  .btn-action-dark:hover {
    background-color: #1E293B;
  }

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
    transition: all 0.15s ease;
  }

  .btn-action-neutral:hover {
    color: var(--uepb-black);
    border-color: var(--uepb-black);
    background-color: #F8FAFC;
  }

  .table-responsive-box {
    width: 100%;
    overflow-x: auto;
    border: 1px solid var(--border-medium);
    border-radius: 4px;
  }

  table.data-grid-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    background-color: var(--bg-surface);
  }

  table.data-grid-table th {
    background-color: #F8FAFC;
    color: var(--uepb-black);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-medium);
    text-align: left;
  }

  .col-id { width: 50px; text-align: center; }
  .col-risco { min-width: 180px; }
  .col-causa { min-width: 180px; }
  .col-prob { width: 110px; text-align: center; }
  .col-imp { width: 120px; text-align: center; }
  .col-nivel { width: 85px; text-align: center; }
  .col-resposta { min-width: 180px; }
  .col-resp { width: 130px; }
  .col-acoes { width: 75px; text-align: center; }

  table.data-grid-table td {
    padding: 8px 10px;
    border-bottom: 1px solid var(--border-subtle);
    vertical-align: top;
  }

  table.data-grid-table tr:hover td {
    background-color: #F8FAFC;
  }

  table.data-grid-table tr:target td {
    background-color: #FEF3C7 !important;
  }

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
    transition: all 0.15s ease;
  }

  .field-input-box:focus {
    border-color: var(--uepb-black);
    box-shadow: 0 0 0 1px var(--uepb-black);
    outline: none;
  }

  textarea.field-input-box {
    resize: vertical;
    min-height: 42px;
  }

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
    transition: all 0.15s ease;
  }

  select.field-select-box:focus {
    border-color: var(--uepb-black);
    box-shadow: 0 0 0 1px var(--uepb-black);
    outline: none;
  }

  .risk-badge-level {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 3px;
    text-align: center;
  }

  .badge-baixa {
    background-color: var(--risk-low-bg);
    color: var(--risk-low-text);
    border: 1px solid var(--risk-low-border);
  }

  .badge-media {
    background-color: var(--risk-med-bg);
    color: var(--risk-med-text);
    border: 1px solid var(--risk-med-border);
  }

  .badge-alta {
    background-color: var(--risk-high-bg);
    color: var(--risk-high-text);
    border: 1px solid var(--risk-high-border);
  }

  .btn-row-action-delete {
    background-color: var(--risk-high-bg);
    color: var(--risk-high-text);
    border: 1px solid var(--risk-high-border);
    font-size: 11.5px;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-row-action-delete:hover {
    background-color: #FEE2E2;
  }

  /* BOX DE EXEMPLO DIDATICO */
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

  table.example-guide-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
  }

  table.example-guide-table th {
    text-align: left;
    padding: 4px 8px 4px 0;
    color: var(--text-muted);
    font-weight: 600;
    width: 160px;
  }

  table.example-guide-table td {
    padding: 4px 8px;
    color: var(--text-primary);
  }

  /* TABELAS DE REFERENCIA DIDATICA */
  .scales-panel {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: 6px;
    padding: 20px 24px;
    margin-bottom: 24px;
  }

  .scales-columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 20px;
    margin-top: 12px;
  }

  .scale-col-title {
    font-size: 13px;
    font-weight: 700;
    color: var(--uepb-black);
    margin-bottom: 6px;
  }

  table.ref-scale-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
    border: 1px solid var(--border-medium);
  }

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

  table.ref-scale-table td {
    padding: 6px 10px;
    border-bottom: 1px solid var(--border-subtle);
    color: var(--text-secondary);
  }

  /* MODAL DE CONFIRMAÇÃO */
  .modal-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(15, 23, 42, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    padding: 16px;
  }

  .modal-container {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-medium);
    border-radius: 6px;
    padding: 20px 24px;
    max-width: 400px;
    width: 100%;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }

  .modal-heading {
    font-size: 15px;
    font-weight: 700;
    color: var(--uepb-black);
    margin-bottom: 8px;
  }

  .modal-body-text {
    font-size: 12.5px;
    color: var(--text-secondary);
    line-height: 1.5;
    margin-bottom: 16px;
  }

  .modal-footer-btns {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  /* RODAPÉ INSTITUCIONAL */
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

  .footer-left-meta strong {
    color: var(--uepb-black);
  }

  .print-cell-text {
    display: none;
  }

  @media print {
    body {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      background: #FFFFFF !important;
      color: #0F172A !important;
      font-size: 9pt !important;
    }

    .noprint,
    .inst-topbar,
    .context-bar,
    .project-action-cell,
    .screen-only,
    .save-feedback-banner,
    .table-actions-group,
    .btn-row-action-delete,
    .scales-panel,
    .col-acoes {
      display: none !important;
    }

    .table-section {
      border: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      margin-bottom: 14px !important;
    }

    .table-toolbar {
      display: block !important;
      margin-bottom: 6px !important;
    }

    .table-responsive-box {
      overflow: visible !important;
      border: none !important;
      border-radius: 0 !important;
      width: 100% !important;
    }

    table.data-grid-table {
      width: 100% !important;
      table-layout: fixed !important;
      border-collapse: collapse !important;
      margin: 0 !important;
      page-break-inside: auto;
    }

    table.data-grid-table tr {
      page-break-inside: avoid !important;
    }

    table.data-grid-table th,
    table.data-grid-table td {
      border: 1px solid #CBD5E1 !important;
      background: #FFFFFF !important;
      padding: 5px 6px !important;
      vertical-align: top !important;
      box-sizing: border-box !important;
      min-width: 0 !important;
    }

    table.data-grid-table th {
      background-color: #F8FAFC !important;
      color: #0F172A !important;
      font-size: 7pt !important;
      font-weight: 700 !important;
      text-transform: uppercase !important;
      letter-spacing: 0 !important;
      line-height: 1.2 !important;
      text-align: left !important;
    }

    .col-id, table.data-grid-table td:nth-child(1) {
      width: 4% !important;
      text-align: center !important;
      vertical-align: middle !important;
    }

    .col-risco, table.data-grid-table td:nth-child(2) {
      width: 16% !important;
    }

    .col-causa, table.data-grid-table td:nth-child(3) {
      width: 20% !important;
    }

    .col-prob, table.data-grid-table td:nth-child(4) {
      width: 15% !important;
      font-size: 7pt !important;
      text-align: center !important;
      vertical-align: middle !important;
    }

    .col-imp, table.data-grid-table td:nth-child(5) {
      width: 9% !important;
      text-align: center !important;
      vertical-align: middle !important;
    }

    .col-nivel, table.data-grid-table td:nth-child(6) {
      width: 7% !important;
      text-align: center !important;
      vertical-align: middle !important;
    }

    .col-resposta, table.data-grid-table td:nth-child(7) {
      width: 16% !important;
    }

    .col-resp, table.data-grid-table td:nth-child(8) {
      width: 13% !important;
      vertical-align: middle !important;
    }

    .col-acoes, table.data-grid-table td:nth-child(9) {
      display: none !important;
    }

    .risk-badge-level {
      display: inline-block !important;
      padding: 2px 5px !important;
      font-size: 7pt !important;
      font-weight: 700 !important;
      border-radius: 3px !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    .print-cell-text {
      display: block !important;
      font-size: 8pt !important;
      line-height: 1.3 !important;
      color: #0F172A !important;
      white-space: normal !important;
      word-break: normal !important;
      overflow-wrap: normal !important;
    }

    .app-container {
      max-width: 100% !important;
      padding: 0 !important;
      margin: 0 !important;
    }

    .team-header-panel,
    .matrix-section {
      border: 1px solid #CBD5E1 !important;
      box-shadow: none !important;
      margin-bottom: 14px !important;
      padding: 10px !important;
      page-break-inside: avoid;
    }
  }

  @media (max-width: 860px) {
    .project-item-row {
      grid-template-columns: 1fr;
      gap: 12px;
    }
    .project-action-cell {
      align-items: flex-start;
      flex-direction: row;
      justify-content: space-between;
    }
  }
`;

function generateHtml(turmaKey) {
  const isManha = (turmaKey === 'manha');
  const badgeLabel = isManha ? 'Turma da Noite' : 'Turma da Noite';
  const repoName = isManha ? 'TaskManager-TEES-Noite' : 'TaskManager-TEES-Noite';
  const teamsObj = isManha ? TEAMS : TEAMS;
  const examplesObj = isManha ? EXAMPLES : EXAMPLES;
  const storagePrefix = isManha ? 'taskmanager_manha_' : 'taskmanager_noite_';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="0">
<title>Tópicos Especiais em Engenharia de Software I - UEPB - ${badgeLabel}</title>
<style>
${MASTER_CSS}
</style>
</head>
<body>

<!-- Barra Superior Institucional -->
<div class="inst-topbar noprint">
  <div class="inst-topbar-inner">
    <div class="inst-topbar-title">
      Universidade Estadual da Paraíba &middot; Campus VII
    </div>
    <div class="inst-topbar-actions">
      <span class="topbar-turma-badge">${badgeLabel}</span>
      <span class="topbar-sep">&middot;</span>
      <button id="btn-refresh" class="topbar-btn-refresh" onclick="fetchIssues(true)">Atualizar Dados</button>
    </div>
  </div>
</div>

<!-- Cabeçalho Principal Unificado -->
<header class="site-header">
  <div class="site-header-inner">
    <div class="brand-group">
      <a href="index.html" title="Universidade Estadual da Paraíba">
        <img src="data:image/png;base64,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" alt="UEPB" class="uepb-logo-img">
      </a>
      <div class="brand-divider"></div>
      <div class="brand-titles">
        <span class="brand-discipline">Tópicos Especiais em Engenharia de Software I</span>
        <span class="brand-sub">Painel de Acompanhamento e Matriz de Riscos dos Projetos</span>
      </div>
    </div>
  </div>
</header>

<!-- Barra de Contexto e Pesquisa Rápida -->
<div class="context-bar noprint">
  <div class="context-bar-inner">
    <div class="context-title-group" id="context-title-container">
      <span class="context-title">Diretório de Projetos</span>
      <span class="context-meta-tag">Semestre 2026.2</span>
    </div>
    <div>
      <input type="text" id="uepb-search-input" class="search-input-box" placeholder="Buscar projeto, PO ou equipe..." oninput="handleSearchFilter(this.value)">
    </div>
  </div>
</div>

<div class="app-container">
  <div id="status-bar" style="display:none;" class="status-message"></div>

  <!-- Conteudo Principal -->
  <main id="app-content"></main>
</div>

<!-- Rodapé Institucional -->
<footer class="site-footer">
  <div class="site-footer-inner">
    <div class="footer-left-meta">
      <strong>UNIVERSIDADE ESTADUAL DA PARAÍBA</strong> &middot; Campus VII &middot; Patos-PB
    </div>
    <div>
      Tópicos Especiais em Engenharia de Software I &middot; Professora Rebeca Barbosa Lourenço
    </div>
  </div>
</footer>

<!-- Modal de Exclusao de Risco -->
<div id="delete-modal" class="modal-overlay" style="display:none;" onclick="if(event.target===this) closeDeleteModal()" role="dialog" aria-modal="true" aria-labelledby="modal-delete-title">
  <div class="modal-container">
    <h3 class="modal-heading" id="modal-delete-title">Remover Risco</h3>
    <div id="modal-delete-desc" class="modal-body-text"></div>
    <div class="modal-footer-btns">
      <button type="button" id="modal-btn-cancel" class="btn-action-neutral" onclick="closeDeleteModal()">Cancelar</button>
      <button type="button" id="modal-btn-confirm" class="btn-action-primary" onclick="confirmDelete()">Confirmar Exclusão</button>
    </div>
  </div>
</div>

<script>
// CONFIGURAÇÕES EXCLUSIVAS DA TURMA
const TURMA_KEY = "${turmaKey}";
const TURMA_LABEL = "${badgeLabel}";
const STORAGE_PREFIX = "${storagePrefix}";

// EQUIPES E PROJETOS ACADÊMICOS
const TEAMS = ${JSON.stringify(teamsObj, null, 2)};

// EXEMPLOS DIDÁTICOS DE RISCOS
const DEFAULT_EXAMPLES = ${JSON.stringify(examplesObj, null, 2)};

// REGRAS DA MATRIZ (5x5)
const PROB_ROWS = ["90%", "70%", "50%", "30%", "10%"];
const IMP_COLS = ["Muito Baixo", "Baixo", "Moderado", "Alto", "Muito Alto"];

const MATRIX_LEVELS = {
  "90%": { "Muito Baixo": "Médio", "Baixo": "Médio", "Moderado": "Alto", "Alto": "Alto", "Muito Alto": "Alto" },
  "70%": { "Muito Baixo": "Baixo", "Baixo": "Médio", "Moderado": "Médio", "Alto": "Alto", "Muito Alto": "Alto" },
  "50%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Médio", "Alto": "Alto", "Muito Alto": "Alto" },
  "30%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Médio", "Alto": "Médio", "Muito Alto": "Alto" },
  "10%": { "Muito Baixo": "Baixo", "Baixo": "Baixo", "Moderado": "Baixo", "Alto": "Baixo", "Muito Alto": "Médio" }
};

// DONO E REPOSITÓRIO NO GITHUB
const REPO_INFO = { owner: "uepb-es-projetos", repo: "${repoName}" };

// FILTRO DE BUSCA GLOBAL
function handleSearchFilter(term) {
  const query = (term || "").toLowerCase().trim();
  const rows = document.querySelectorAll(".project-item-row");
  if (rows.length > 0) {
    rows.forEach(function(row) {
      const text = row.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  }
  const tableRows = document.querySelectorAll("#risks-tbody tr");
  if (tableRows.length > 0) {
    tableRows.forEach(function(row) {
      if (row.id === "empty-row") return;
      const text = row.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  }
}


// PARSER DE ISSUES DO GITHUB
function parseIssueBody(bodyText) {
  const data = {};
  if (!bodyText || typeof bodyText !== "string") return data;
  const text = bodyText.replace(/\\r\\n/g, "\\n").replace(/\\r/g, "\\n");

  let sections = [];
  if (/(?:^|\\n)#{1,6}\\s+/.test(text)) {
    sections = text.split(/(?:^|\\n)#{1,6}\\s+/).filter(Boolean);
  } else {
    sections = text.split(/(?:^|\\n)(?=(?:[#*_\\-\\s]*)(?:Equipe|Time|Risco|Causa|Probabilidade|Impacto|Ação|Acao|Resposta|Responsável|Responsavel)\\b)/i).filter(Boolean);
  }

  sections.forEach(function(sec) {
    const lines = sec.trim().split("\\n");
    if (lines.length === 0) return;
    const firstLine = lines[0].trim();

    const match = firstLine.match(/^(?:[#*_\\-\\s]*)(Equipe|Time|Risco|Causa|Probabilidade|Impacto|Ação|Acao|Resposta|Responsável|Responsavel)[^:\\n]*[:\\s-]*(.*)$/i);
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

    if (key.includes("equipe") || key.includes("time")) {
      const m = (content || firstLine).match(/\\bE([1-5])\\b/i) || (content || firstLine).match(/E([1-5])/i);
      if (m) data.equipe = "E" + m[1];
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
    } else if (key.includes("resposta") || key.includes("ação") || key.includes("acao") || key.includes("preventiva")) {
      data.resposta = content;
    } else if (key.includes("respons")) {
      data.responsavel = content;
    }
  });

  if (!data.equipe) {
    const m = text.match(/(?:equipe|time)[^\\n:]*[:\\s]+(E[1-5])/i) || text.match(/\\b(E[1-5])\\b/i);
    if (m) data.equipe = m[1].toUpperCase();
  }
  if (!data.probabilidade) {
    const m = text.match(/(?:probabilidade|chance)[^\\n:]*[:\\s]+(10%|30%|50%|70%|90%)/i) || text.match(/(10%|30%|50%|70%|90%)/);
    if (m) data.probabilidade = m[1];
  }
  if (!data.impacto) {
    const m = text.match(/(?:impacto|gravidade)[^\\n:]*[:\\s]+(muito\\s*baixo|muito\\s*alto|baixo|moderado|alto)/i);
    if (m) {
      const imp = m[1].toLowerCase();
      if (/muito\\s*baixo/.test(imp)) data.impacto = "Muito Baixo";
      else if (/muito\\s*alto/.test(imp)) data.impacto = "Muito Alto";
      else if (/baixo/.test(imp)) data.impacto = "Baixo";
      else if (/moderado/.test(imp)) data.impacto = "Moderado";
      else if (/alto/.test(imp)) data.impacto = "Alto";
    }
  }
  if (!data.risco) {
    const m = text.match(/(?:risco)[^\\n:]*[:\\s]+([^\\n]+)/i);
    if (m) data.risco = m[1].trim();
  }
  if (!data.causaConsequencia) {
    const m = text.match(/(?:causa[^\\n:]*|consequ[^\\n:]*)[:\\s]+([^\\n]+)/i);
    if (m) data.causaConsequencia = m[1].trim();
  }
  if (!data.resposta) {
    const m = text.match(/(?:resposta|ação|acao|preventiva)[^\\n:]*[:\\s]+([^\\n]+)/i);
    if (m) data.resposta = m[1].trim();
  }
  if (!data.responsavel) {
    const m = text.match(/(?:respons[^\\n:]*)[:\\s]+([^\\n]+)/i);
    if (m) data.responsavel = m[1].trim();
  }

  return data;
}

function formatRiskFromIssue(issue) {
  const parsed = parseIssueBody(issue.body);
  let teamKey = parsed.equipe;

  if (!teamKey && issue.title) {
    const m = issue.title.match(/\\[(E[1-5])\\]/i) || issue.title.match(/\\b(E[1-5])\\b/i);
    if (m) teamKey = m[1].toUpperCase();
  }

  if (!teamKey && issue.labels) {
    issue.labels.forEach(function(l) {
      const name = typeof l === 'string' ? l : l.name;
      const m = name.match(/E[1-5]/i);
      if (m) teamKey = m[0].toUpperCase();
    });
  }

  if (!teamKey) teamKey = "E1";

  const prob = parsed.probabilidade || "50%";
  const imp = parsed.impacto || "Moderado";
  let nivel = "Médio";
  if (MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) {
    nivel = MATRIX_LEVELS[prob][imp];
  }

  const cleanTitle = (issue.title || "").replace(/\\[E[1-5]\\]\\s*/i, "").trim();

  return {
    code: "R" + issue.number,
    issueNumber: issue.number,
    issueUrl: issue.html_url,
    teamKey: teamKey,
    risco: parsed.risco || cleanTitle || issue.title || "",
    causaConsequencia: parsed.causaConsequencia || "",
    probabilidade: prob,
    impacto: imp,
    nivel: nivel,
    resposta: parsed.resposta || "",
    responsavel: parsed.responsavel || (issue.user ? issue.user.login : ""),
    createdAt: issue.created_at
  };
}

let allRisks = [];

function getStorageKey(teamKey) {
  return STORAGE_PREFIX + "risks_" + teamKey;
}

function getTeamRisks(teamKey) {
  let deletedIssues = [];
  try {
    deletedIssues = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "deleted_issues") || "[]");
  } catch (e) {}

  const fromGithub = allRisks
    .filter(function(r) {
      if (r.teamKey !== teamKey) return false;
      if (r.issueNumber && deletedIssues.includes(Number(r.issueNumber))) return false;
      return true;
    })
    .sort(function(a, b) { return new Date(a.createdAt) - new Date(b.createdAt); });

  let localRisks = [];
  const primaryKey = getStorageKey(teamKey);
  const localRaw = localStorage.getItem(primaryKey);

  if (localRaw) {
    try {
      const parsed = JSON.parse(localRaw);
      if (Array.isArray(parsed)) localRisks = parsed;
    } catch (e) {}
  }

  if (fromGithub.length > 0) {
    const result = fromGithub.map(function(ghRisk) {
      const localEdit = localRisks.find(function(lr) { return lr.issueNumber === ghRisk.issueNumber; });
      if (localEdit) {
        return Object.assign({}, ghRisk, {
          risco: localEdit.risco || ghRisk.risco,
          causaConsequencia: localEdit.causaConsequencia || ghRisk.causaConsequencia,
          probabilidade: localEdit.probabilidade || ghRisk.probabilidade,
          impacto: localEdit.impacto || ghRisk.impacto,
          nivel: localEdit.nivel || ghRisk.nivel,
          resposta: localEdit.resposta || ghRisk.resposta,
          responsavel: localEdit.responsavel || ghRisk.responsavel
        });
      }
      return Object.assign({}, ghRisk);
    });

    const extraLocal = localRisks.filter(function(lr) {
      return lr.isCustom === true && !lr.issueNumber;
    });
    extraLocal.forEach(function(el) { result.push(el); });

    return result.map(function(r, idx) {
      return Object.assign({}, r, { code: "R" + (idx + 1) });
    });
  }

  if (localRisks.length > 0) {
    return localRisks.map(function(r, idx) {
      return Object.assign({}, r, { code: "R" + (idx + 1) });
    });
  }

  const examples = DEFAULT_EXAMPLES[teamKey];
  if (examples && examples.length > 0) {
    return examples.map(function(ex, idx) {
      return Object.assign({}, ex, { code: "R" + (idx + 1) });
    });
  }

  return [];
}

function saveTeamRisks(teamKey, risks) {
  try {
    localStorage.setItem(getStorageKey(teamKey), JSON.stringify(risks));
  } catch (e) {}
}

function resetTeamRisks(teamKey) {
  localStorage.removeItem(getStorageKey(teamKey));
  localStorage.removeItem(STORAGE_PREFIX + "deleted_issues");
  renderApp();
}

function getTotalRisksCount() {
  let count = 0;
  Object.keys(TEAMS).forEach(function(teamKey) {
    count += getTeamRisks(teamKey).length;
  });
  return count;
}

async function fetchIssues(isManualClick) {
  const statusBar = document.getElementById("status-bar");
  if (isManualClick && statusBar) {
    statusBar.style.display = "block";
    statusBar.innerHTML = "Atualizando dados...";
  }

  try {
    const apiUrl = "https://api.github.com/repos/" + REPO_INFO.owner + "/" + REPO_INFO.repo + "/issues?state=open&per_page=100&_t=" + Date.now();
    const response = await fetch(apiUrl, { cache: "no-store" });

    if (response.ok) {
      const issues = await response.json();
      const riskIssues = issues.filter(function(issue) {
        return !issue.pull_request;
      });
      allRisks = riskIssues.map(formatRiskFromIssue);
    }
    if (statusBar) statusBar.style.display = "none";
    if (isManualClick) {
      showSaveFeedback("Dados atualizados com sucesso!");
    }
  } catch (error) {
    if (statusBar) statusBar.style.display = "none";
    if (isManualClick) {
      showSaveFeedback("Dados locais prontos e atualizados!");
    }
  } finally {
    if (statusBar && !isManualClick) {
      statusBar.style.display = "none";
    }
    renderApp();
  }
}

// ATUALIZAÇÃO DO CABEÇALHO E NAVEGAÇÃO
function updateHeaderNavigation(selectedTeam) {
  const btnHome = document.getElementById("btn-home-nav");

  if (btnHome) {
    if (selectedTeam) {
      btnHome.classList.remove("nav-btn-primary");
    } else {
      btnHome.classList.add("nav-btn-primary");
    }
  }
}

// RENDERIZADOR PRINCIPAL DO APLICATIVO
function renderApp() {
  const params = new URLSearchParams(window.location.search);
  const selectedTeam = params.get("equipe") ? params.get("equipe").toUpperCase() : null;

  updateHeaderNavigation(selectedTeam);

  const appContent = document.getElementById("app-content");

  if (selectedTeam && TEAMS[selectedTeam]) {
    renderTeamView(selectedTeam, appContent);
  } else {
    renderHomeView(appContent);
  }
}

// TELA: LISTAGEM DE PROJETOS DA TURMA (DIRETÓRIO EXECUTIVO DE ALTA DENSIDADE)
function renderHomeView(container) {
  const totalProjects = Object.keys(TEAMS).length;

  let html = '';

  html += '<div class="directory-panel">';
  html += '  <div class="directory-header">';
  html += '    <span class="directory-header-title">Projetos de Software Cadastrados</span>';
  html += '    <span style="font-size: 11.5px; color: var(--text-muted); font-weight: 600;">Total: ' + (totalProjects === 1 ? '1 projeto' : totalProjects + ' projetos') + '</span>';
  html += '  </div>';

  html += '  <div class="project-directory-list" id="project-directory-list">';
  Object.keys(TEAMS).forEach(function(teamKey) {
    const team = TEAMS[teamKey];
    const teamRisks = getTeamRisks(teamKey);
    const count = teamRisks.length;

    html += '  <div class="project-item-row">';
    html += '    <div class="project-info-main">';
    html += '      <div class="project-title-line">';
    html += '        <span class="team-tag-pill">' + team.id + '</span>';
    html += '        <a href="?equipe=' + team.id + '" class="project-name-link">' + team.name + '</a>';
    html += '      </div>';
    html += '      <p class="project-scope-text">' + team.description + '</p>';
    html += '    </div>';

    html += '    <div class="project-team-meta">';
    html += '      <div class="po-info-text"><span class="po-label-prefix">PO:</span>' + team.po + '</div>';
    html += '      <div class="roster-info-text" title="' + escapeHtml(team.integrantes) + '">' + escapeHtml(team.integrantes) + '</div>';
    html += '    </div>';

    html += '    <div class="project-resources-cell">';
    if (team.prototipo) {
      const protoType = team.prototipo.includes("figma") ? "Figma" : (team.prototipo.includes("canva") ? "Canva" : "Protótipo");
      html += '      <a href="' + team.prototipo + '" target="_blank" rel="noopener" class="resource-badge-btn" title="Protótipo do Projeto">Protótipo (' + protoType + ')</a>';
    }
    if (team.trello) {
      const boardType = team.trello.includes("github") ? "GitHub" : "Trello";
      html += '      <a href="' + team.trello + '" target="_blank" rel="noopener" class="resource-badge-btn" title="Quadro de Tarefas">Quadro (' + boardType + ')</a>';
    }
    if (!team.prototipo && !team.trello) {
      html += '      <span style="font-size: 11px; color: var(--text-muted);">&mdash;</span>';
    }
    html += '    </div>';

    html += '    <div class="project-action-cell noprint">';
    html += '      <span class="risk-count-indicator">' + count + (count === 1 ? ' risco' : ' riscos') + '</span>';
    html += '      <a href="?equipe=' + team.id + '" class="btn-access-matrix">Acessar Matriz</a>';
    html += '    </div>';
    html += '  </div>';
  });
  html += '  </div>';
  html += '</div>';

  container.innerHTML = html;
}


// TELA: PAINEL DA EQUIPE (MATRIZ + TABELA)
function renderTeamView(teamKey, container) {
  const team = TEAMS[teamKey];
  const teamRisks = getTeamRisks(teamKey);
  const examples = DEFAULT_EXAMPLES[teamKey] || [];
  const example = examples[0] || {};

  let html = '';

  // Banner da Equipe
  html += '<div class="team-header-panel">';
  html += '  <div class="team-top-row">';
  html += '    <div class="breadcrumb-nav noprint">';
  html += '      <a href="index.html" class="btn-back-link">Voltar para o Diretório de Projetos</a>';
  html += '    </div>';
  html += '  </div>';
  html += '  <h2 class="team-project-title">Projeto: ' + team.name + ' <span class="team-tag-pill">' + team.id + '</span></h2>';
  html += '  <p class="team-project-desc">' + team.description + '</p>';
  html += '  <div class="team-details-grid">';
  html += '    <div class="detail-field"><strong>Product Owner:</strong> <span>' + team.po + '</span></div>';
  html += '    <div class="detail-field"><strong>Equipe:</strong> <span>' + team.integrantes + '</span></div>';
  if (team.prototipo || team.trello) {
    html += '    <div class="detail-field-links">';
    if (team.prototipo) {
      const protoType = team.prototipo.includes("figma") ? "Figma" : (team.prototipo.includes("canva") ? "Canva" : "Protótipo");
      html += '      <a href="' + team.prototipo + '" target="_blank" rel="noopener" class="resource-badge-btn">Acessar Protótipo (' + protoType + ')</a>';
    }
    if (team.trello) {
      const boardType = team.trello.includes("github") ? "GitHub" : "Trello";
      html += '      <a href="' + team.trello + '" target="_blank" rel="noopener" class="resource-badge-btn">Acessar Quadro (' + boardType + ')</a>';
    }
    html += '    </div>';
  }
  html += '  </div>';
  html += '</div>';

  // Box de Exemplo Didatico para a Equipe (se houver)
  if (example.risco) {
    let exampleLevelClass = "badge-media";
    if (example.nivel === "Baixo") exampleLevelClass = "badge-baixa";
    if (example.nivel === "Alto") exampleLevelClass = "badge-alta";

    html += '<div class="example-guide-box noprint">';
    html += '  <div class="example-guide-header">Exemplo de Risco Documentado para Este Projeto</div>';
    html += '  <table class="example-guide-table">';
    html += '    <tbody>';
    html += '      <tr><th>Risco:</th><td>' + escapeHtml(example.risco) + '</td></tr>';
    html += '      <tr><th>Causa e Consequência:</th><td>' + escapeHtml(example.causaConsequencia) + '</td></tr>';
    html += '      <tr><th>Probabilidade & Impacto:</th><td><strong>' + example.probabilidade + '</strong> &middot; <strong>' + example.impacto + '</strong> &nbsp; <span class="risk-badge-level ' + exampleLevelClass + '">' + example.nivel + '</span></td></tr>';
    html += '      <tr><th>Ação Preventiva:</th><td>' + escapeHtml(example.resposta) + '</td></tr>';
    html += '    </tbody>';
    html += '  </table>';
    html += '</div>';
  }

  // Matriz de Probabilidade x Impacto (5x5)
  html += '<div class="matrix-section">';
  html += '  <div class="matrix-section-header">';
  html += '    <div>';
  html += '      <h3 class="section-heading-title">Matriz de Probabilidade x Impacto (5x5)</h3>';
  html += '      <p style="font-size: 12.5px; color: var(--text-muted); margin-top: 2px;">Distribuição gráfica automática dos riscos da equipe ' + team.id + '.</p>';
  html += '    </div>';
  html += '    <div class="matrix-legend-row noprint">';
  html += '      <span class="legend-pill-item"><span class="color-dot dot-baixo"></span> Baixo</span>';
  html += '      <span class="legend-pill-item"><span class="color-dot dot-medio"></span> Médio</span>';
  html += '      <span class="legend-pill-item"><span class="color-dot dot-alto"></span> Alto</span>';
  html += '    </div>';
  html += '  </div>';

  html += '  <div class="matrix-scroll-wrapper">';
  html += '    <table class="matrix-table">';
  html += '      <thead>';
  html += '        <tr>';
  html += '          <th rowspan="2" class="matrix-corner-th">Probabilidade</th>';
  html += '          <th colspan="5" class="matrix-axis-header">Impacto (Gravidade para o Projeto de Software)</th>';
  html += '        </tr>';
  html += '        <tr>';
  IMP_COLS.forEach(function(imp) {
    html += '          <th class="matrix-col-th">' + imp + '</th>';
  });
  html += '        </tr>';
  html += '      </thead>';
  html += '      <tbody>';

  PROB_ROWS.forEach(function(prob) {
    html += '        <tr>';
    html += '          <th class="matrix-prob-th">' + prob + '</th>';
    IMP_COLS.forEach(function(imp) {
      const level = MATRIX_LEVELS[prob][imp];
      let levelClass = "cell-media";
      if (level === "Baixo") levelClass = "cell-baixa";
      if (level === "Alto") levelClass = "cell-alta";

      const cellRisks = teamRisks.filter(function(r) {
        return r.probabilidade === prob && r.impacto === imp;
      });

      html += '          <td class="matrix-cell ' + levelClass + '">';
      html += '            <div class="cell-chips-holder" id="cell-' + prob.replace('%', '') + '-' + imp.replace(/\s+/g, '') + '">';
      cellRisks.forEach(function(r) {
        html += '<a href="#row-' + r.code + '" class="risk-matrix-chip" title="' + escapeHtml(r.code + ': ' + r.risco) + '"><strong>' + r.code + '</strong></a>';
      });
      html += '            </div>';
      html += '          </td>';
    });
    html += '        </tr>';
  });

  html += '      </tbody>';
  html += '    </table>';
  html += '  </div>';
  html += '</div>';

  // Tabela de Registro de Riscos
  html += '<div class="table-section">';
  html += '  <div class="table-toolbar">';
  html += '    <div>';
  html += '      <h3 class="section-heading-title">Registro Contínuo de Riscos</h3>';
  html += '      <p style="font-size: 12.5px; color: var(--text-muted); margin-top: 2px;">Cadastre os riscos técnicos e gerenciais do projeto. Não há limite de linhas.</p>';
  html += '    </div>';
  html += '    <div class="table-actions-group noprint">';
  html += '      <button id="btn-save-team" class="btn-action-dark" title="Salvar alterações">Salvar Alterações</button>';
  html += '      <button id="btn-add-row" class="btn-action-primary">+ Adicionar Risco</button>';
  html += '      <button id="btn-reset-team" class="btn-action-neutral" title="Recarrega os dados">Recarregar</button>';
  html += '      <button onclick="syncPrintCells(); window.print();" class="btn-action-neutral">Imprimir / PDF</button>';
  html += '    </div>';
  html += '  </div>';
  html += '  <div id="save-feedback" class="save-feedback-banner" style="display:none;"></div>';

  html += '  <div class="table-responsive-box">';
  html += '    <table class="data-grid-table" id="risks-table">';
  html += '      <thead>';
  html += '        <tr>';
  html += '          <th class="col-id">ID</th>';
  html += '          <th class="col-risco">Risco Identificado</th>';
  html += '          <th class="col-causa">Causa e Consequência</th>';
  html += '          <th class="col-prob">Probabilidade</th>';
  html += '          <th class="col-imp">Impacto</th>';
  html += '          <th class="col-nivel">Nível</th>';
  html += '          <th class="col-resposta">Plano de Ação (Mitigação)</th>';
  html += '          <th class="col-resp">Responsável</th>';
  html += '          <th class="col-acoes noprint">Ações</th>';
  html += '        </tr>';
  html += '      </thead>';
  html += '      <tbody id="risks-tbody">';

  if (teamRisks.length === 0) {
    html += '        <tr id="empty-row"><td colspan="9" style="text-align:center; padding: 24px; color: var(--text-muted);">';
    html += '          Nenhum risco cadastrado ainda. Clique em <strong>+ Adicionar Risco</strong> para inserir os riscos da equipe e clique em <strong>Salvar Alterações</strong>.';
    html += '        </td></tr>';
  } else {
    teamRisks.forEach(function(r) {
      html += renderRiskRowHtml(r);
    });
  }

  html += '      </tbody>';
  html += '    </table>';
  html += '  </div>';
  html += '</div>';

  // Tabelas de Referência
  html += '<div class="scales-panel noprint">';
  html += '  <h3 class="section-heading-title">Escalas Técnicas de Apoio à Decisão</h3>';
  html += '  <p style="font-size: 12.5px; color: var(--text-muted); margin-top: 2px;">Diretrizes para atribuição de probabilidade e gravidade para as histórias e entregas do projeto.</p>';
  html += '  <div class="scales-columns">';
  html += '    <div>';
  html += '      <div class="scale-col-title">Escala 1: Probabilidade (Chance de Ocorrência)</div>';
  html += '      <table class="ref-scale-table">';
  html += '        <thead><tr><th style="width:60px;">Chance</th><th style="width:90px;">Nível</th><th>Critério</th></tr></thead>';
  html += '        <tbody>';
  html += '          <tr><td><strong>10%</strong></td><td>Muito Baixa</td><td>Incerteza mínima, equipe já domina a técnica.</td></tr>';
  html += '          <tr><td><strong>30%</strong></td><td>Baixa</td><td>Pouca probabilidade de impacto adverso.</td></tr>';
  html += '          <tr><td><strong>50%</strong></td><td>Média</td><td>Pode ocorrer devido a prazos curtos ou requisitos abertos.</td></tr>';
  html += '          <tr><td><strong>70%</strong></td><td>Alta</td><td>Tecnologia nova para a equipe ou dependência externa.</td></tr>';
  html += '          <tr><td><strong>90%</strong></td><td>Muito Alta</td><td>Quase certeza de problema caso não haja mitigação imediata.</td></tr>';
  html += '        </tbody>';
  html += '      </table>';
  html += '    </div>';
  html += '    <div>';
  html += '      <div class="scale-col-title">Escala 2: Impacto (Gravidade para o Software)</div>';
  html += '      <table class="ref-scale-table">';
  html += '        <thead><tr><th style="width:90px;">Gravidade</th><th>Efeito Observado</th></tr></thead>';
  html += '        <tbody>';
  html += '          <tr><td><strong>Muito Baixo</strong></td><td>Ajuste cosmético e rápido, sem atrasos.</td></tr>';
  html += '          <tr><td><strong>Baixo</strong></td><td>Pequeno retrabalho resolvido em poucas horas.</td></tr>';
  html += '          <tr><td><strong>Moderado</strong></td><td>Atrasa entrega parcial ou exige refatoração de rota/tela.</td></tr>';
  html += '          <tr><td><strong>Alto</strong></td><td>Compromete entrega de funcionalidade crítica ou quebra o fluxo.</td></tr>';
  html += '          <tr><td><strong>Muito Alto</strong></td><td>Inviabiliza a entrega ou compromete o funcionamento global.</td></tr>';
  html += '        </tbody>';
  html += '      </table>';
  html += '    </div>';
  html += '  </div>';
  html += '</div>';

  container.innerHTML = html;
  attachTableEventListeners(teamKey);
}


function renderRiskRowHtml(r) {
  let levelClass = "badge-media";
  if (r.nivel === "Baixo") levelClass = "badge-baixa";
  if (r.nivel === "Alto") levelClass = "badge-alta";

  let probOptions = '<option value="">Escolher</option>';
  PROB_ROWS.forEach(function(p) {
    const sel = (r.probabilidade === p) ? ' selected' : '';
    probOptions += '<option value="' + p + '"' + sel + '>' + p + '</option>';
  });

  let impOptions = '<option value="">Escolher</option>';
  IMP_COLS.forEach(function(i) {
    const sel = (r.impacto === i) ? ' selected' : '';
    impOptions += '<option value="' + i + '"' + sel + '>' + i + '</option>';
  });

  let html = '';
  html += '<tr id="row-' + r.code + '" data-code="' + r.code + '" data-issue="' + (r.issueNumber || '') + '" data-url="' + (r.issueUrl || '') + '" data-custom="' + (r.isCustom ? 'true' : 'false') + '" data-created="' + (r.createdAt || '') + '">';
  html += '  <td style="text-align: center; vertical-align: middle;"><strong>' + r.code + '</strong></td>';
  html += '  <td>';
  html += '    <div class="print-cell-text" data-print-field="risco">' + escapeHtml(r.risco || '-') + '</div>';
  html += '    <textarea class="field-input-box screen-only" data-code="' + r.code + '" data-field="risco" rows="2" placeholder="Descreva o risco...">' + escapeHtml(r.risco) + '</textarea>';
  html += '  </td>';
  html += '  <td>';
  html += '    <div class="print-cell-text" data-print-field="causaConsequencia">' + escapeHtml(r.causaConsequencia || '-') + '</div>';
  html += '    <textarea class="field-input-box screen-only" data-code="' + r.code + '" data-field="causaConsequencia" rows="2" placeholder="Causa raiz e consequência...">' + escapeHtml(r.causaConsequencia) + '</textarea>';
  html += '  </td>';
  html += '  <td style="text-align: center; vertical-align: middle;">';
  html += '    <div class="print-cell-text" data-print-field="probabilidade"><strong>' + escapeHtml(r.probabilidade || '-') + '</strong></div>';
  html += '    <select class="field-select-box select-prob screen-only" data-code="' + r.code + '">' + probOptions + '</select>';
  html += '  </td>';
  html += '  <td style="text-align: center; vertical-align: middle;">';
  html += '    <div class="print-cell-text" data-print-field="impacto"><strong>' + escapeHtml(r.impacto || '-') + '</strong></div>';
  html += '    <select class="field-select-box select-imp screen-only" data-code="' + r.code + '">' + impOptions + '</select>';
  html += '  </td>';
  html += '  <td style="text-align: center; vertical-align: middle;">';
  html += '    <span class="risk-badge-level ' + levelClass + '" id="badge-' + r.code + '">' + (r.nivel || '-') + '</span>';
  html += '  </td>';
  html += '  <td>';
  html += '    <div class="print-cell-text" data-print-field="resposta">' + escapeHtml(r.resposta || '-') + '</div>';
  html += '    <textarea class="field-input-box screen-only" data-code="' + r.code + '" data-field="resposta" rows="2" placeholder="Ação planejada para mitigar...">' + escapeHtml(r.resposta) + '</textarea>';
  html += '  </td>';
  html += '  <td style="vertical-align: middle;">';
  html += '    <div class="print-cell-text" data-print-field="responsavel">' + escapeHtml(r.responsavel || '-') + '</div>';
  html += '    <input type="text" class="field-input-box screen-only" data-code="' + r.code + '" data-field="responsavel" value="' + escapeHtml(r.responsavel) + '" placeholder="Responsável...">';
  html += '  </td>';
  html += '  <td class="noprint" style="text-align: center; white-space: nowrap; vertical-align: middle;">';
  html += '    <button type="button" class="btn-row-action-delete" data-code="' + r.code + '" data-issue="' + (r.issueNumber || '') + '" data-url="' + (r.issueUrl || '') + '" title="Excluir risco">Excluir</button>';
  html += '  </td>';
  html += '</tr>';
  return html;
}


function addNewRow(teamKey) {
  manualSaveTeam(teamKey);
  const risks = getTeamRisks(teamKey);
  const nextNumber = risks.length + 1;
  const newCode = "R" + nextNumber;

  const newRisk = {
    code: newCode,
    teamKey: teamKey,
    isCustom: true,
    risco: "",
    causaConsequencia: "",
    probabilidade: "50%",
    impacto: "Moderado",
    nivel: "Médio",
    resposta: "",
    responsavel: "",
    createdAt: new Date().toISOString()
  };

  risks.push(newRisk);
  saveTeamRisks(teamKey, risks);
  renderApp();

  showSaveFeedback("Nova linha " + newCode + " adicionada! Não há limite de riscos. Preencha os campos e clique em 'Salvar Alterações'.");

  setTimeout(function() {
    const newRow = document.getElementById('row-' + newCode);
    if (newRow) {
      newRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const newRowInput = newRow.querySelector('[data-field="risco"]');
      if (newRowInput) {
        newRowInput.focus();
      }
    }
  }, 100);
}

function manualSaveTeam(teamKey) {
  const tbody = document.getElementById("risks-tbody");
  if (!tbody) return;

  const rows = tbody.querySelectorAll("tr[data-code]");
  const risks = [];

  rows.forEach(function(row, idx) {
    const code = "R" + (idx + 1);
    const issueNum = row.dataset.issue ? Number(row.dataset.issue) : undefined;
    const issueUrl = row.dataset.url || "";
    const isCustom = row.dataset.custom === "true";

    const riscoInput = row.querySelector('[data-field="risco"]');
    const causaInput = row.querySelector('[data-field="causaConsequencia"]');
    const probSelect = row.querySelector('.select-prob');
    const impSelect = row.querySelector('.select-imp');
    const respTextarea = row.querySelector('[data-field="resposta"]');
    const responsavelInput = row.querySelector('[data-field="responsavel"]');

    const prob = probSelect ? probSelect.value : "50%";
    const imp = impSelect ? impSelect.value : "Moderado";
    let nivel = "-";
    if (prob && imp && MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) {
      nivel = MATRIX_LEVELS[prob][imp];
    }

    risks.push({
      code: code,
      teamKey: teamKey,
      issueNumber: issueNum,
      issueUrl: issueUrl,
      isCustom: isCustom,
      risco: riscoInput ? riscoInput.value : "",
      causaConsequencia: causaInput ? causaInput.value : "",
      probabilidade: prob,
      impacto: imp,
      nivel: nivel,
      resposta: respTextarea ? respTextarea.value : "",
      responsavel: responsavelInput ? responsavelInput.value : "",
      createdAt: row.dataset.created || new Date().toISOString()
    });
  });

  saveTeamRisks(teamKey, risks);
  recalculateMatrix(teamKey);
  showSaveFeedback("Riscos salvos com sucesso!");
}

function showSaveFeedback(message) {
  const banner = document.getElementById("save-feedback");
  if (!banner) return;
  banner.style.display = "flex";
  banner.innerHTML = '<span>' + message + '</span><button type="button" style="background:none;border:none;cursor:pointer;font-size:16px;font-weight:bold;color:#0f5132;" onclick="this.parentElement.style.display=\\'none\\'">×</button>';

  clearTimeout(window.__saveTimeout);
  window.__saveTimeout = setTimeout(function() {
    const b = document.getElementById("save-feedback");
    if (b) b.style.display = "none";
  }, 4000);
}

function attachTableEventListeners(teamKey) {
  const tbody = document.getElementById("risks-tbody");
  if (!tbody) return;

  tbody.querySelectorAll(".input-field").forEach(function(input) {
    input.addEventListener("input", function() {
      const code = this.dataset.code;
      const field = this.dataset.field;
      const val = this.value;
      const risks = getTeamRisks(teamKey);
      const item = risks.find(function(r) { return r.code === code; });
      if (item) {
        item[field] = val;
        saveTeamRisks(teamKey, risks);
      }
    });
  });

  tbody.querySelectorAll(".select-prob, .select-imp").forEach(function(select) {
    select.addEventListener("change", function() {
      const code = this.dataset.code;
      onRiskCriteriaChange(code, teamKey);
    });
  });

  tbody.querySelectorAll(".btn-delete-row").forEach(function(btn) {
    btn.addEventListener("click", function() {
      const code = this.dataset.code;
      const issueNum = this.dataset.issue;
      const issueUrl = this.dataset.url;
      openDeleteModal(teamKey, code, issueNum, issueUrl);
    });
  });

  tbody.querySelectorAll(".btn-save-row").forEach(function(btn) {
    btn.addEventListener("click", function() {
      manualSaveTeam(teamKey);
      showSaveFeedback("Riscos salvos com sucesso!");
    });
  });

  const btnSave = document.getElementById("btn-save-team");
  if (btnSave) {
    btnSave.addEventListener("click", function() {
      manualSaveTeam(teamKey);
    });
  }

  const btnAdd = document.getElementById("btn-add-row");
  if (btnAdd) {
    btnAdd.addEventListener("click", function() {
      addNewRow(teamKey);
    });
  }

  const btnReset = document.getElementById("btn-reset-team");
  if (btnReset) {
    btnReset.addEventListener("click", function() {
      if (confirm("Deseja recarregar os dados padrão desta equipe? Alterações locais não salvas no repositório serão redefinidas.")) {
        resetTeamRisks(teamKey);
      }
    });
  }
}

function onRiskCriteriaChange(code, teamKey) {
  const row = document.getElementById("row-" + code);
  if (!row) return;

  const prob = row.querySelector(".select-prob").value;
  const imp = row.querySelector(".select-imp").value;
  const badge = document.getElementById("badge-" + code);

  let nivel = "-";
  let levelClass = "badge-media";

  if (prob && imp && MATRIX_LEVELS[prob] && MATRIX_LEVELS[prob][imp]) {
    nivel = MATRIX_LEVELS[prob][imp];
    if (nivel === "Baixo") levelClass = "badge-baixa";
    if (nivel === "Alto") levelClass = "badge-alta";
  }

  if (badge) {
    badge.textContent = nivel;
    badge.className = "level-badge " + levelClass;
  }

  const risks = getTeamRisks(teamKey);
  const item = risks.find(function(r) { return r.code === code; });
  if (item) {
    item.probabilidade = prob;
    item.impacto = imp;
    item.nivel = nivel;
    saveTeamRisks(teamKey, risks);
  }

  recalculateMatrix(teamKey);
}

function recalculateMatrix(teamKey) {
  const risks = getTeamRisks(teamKey);

  PROB_ROWS.forEach(function(prob) {
    IMP_COLS.forEach(function(imp) {
      const cellId = "cell-" + prob.replace('%', '') + '-' + imp.replace(/\s+/g, '');
      const cell = document.getElementById(cellId);
      if (cell) {
        cell.innerHTML = "";
      }
    });
  });

  risks.forEach(function(r) {
    if (r.probabilidade && r.impacto) {
      const cellId = "cell-" + r.probabilidade.replace('%', '') + '-' + r.impacto.replace(/\s+/g, '');
      const cell = document.getElementById(cellId);
      if (cell) {
        cell.innerHTML += '<a href="#row-' + r.code + '" class="risk-matrix-chip" title="' + escapeHtml(r.code + ': ' + r.risco) + '"><strong>' + r.code + '</strong></a>';
      }
    }
  });
}


function openDeleteModal(teamKey, code, issueNum, issueUrl) {
  pendingDeleteTeamKey = teamKey;
  pendingDeleteCode = code;
  pendingDeleteIssueNum = issueNum;

  const modal = document.getElementById("delete-modal");
  const title = document.getElementById("modal-delete-title");
  const desc = document.getElementById("modal-delete-desc");

  title.textContent = "Remover Risco " + code;
  desc.innerHTML = "Deseja remover o risco <strong>" + code + "</strong>? A linha será excluída e a matriz atualizada.";

  modal.style.display = "flex";
}

function closeDeleteModal() {
  const modal = document.getElementById("delete-modal");
  if (modal) modal.style.display = "none";
  pendingDeleteCode = null;
  pendingDeleteTeamKey = null;
  pendingDeleteIssueNum = null;
}

function confirmDelete() {
  if (!pendingDeleteCode || !pendingDeleteTeamKey) return;

  const teamKey = pendingDeleteTeamKey;
  const code = pendingDeleteCode;
  const issueNum = pendingDeleteIssueNum;

  if (issueNum) {
    let deletedIssues = [];
    try {
      deletedIssues = JSON.parse(localStorage.getItem(STORAGE_PREFIX + "deleted_issues") || "[]");
    } catch (e) {}
    if (!deletedIssues.includes(Number(issueNum))) {
      deletedIssues.push(Number(issueNum));
      localStorage.setItem(STORAGE_PREFIX + "deleted_issues", JSON.stringify(deletedIssues));
    }
  }

  let risks = getTeamRisks(teamKey);
  risks = risks.filter(function(r) { return r.code !== code; });
  saveTeamRisks(teamKey, risks);

  closeDeleteModal();
  renderApp();
  showSaveFeedback("Risco " + code + " removido com sucesso!");
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function syncPrintCells() {
  const rows = document.querySelectorAll("#risks-tbody tr[data-code]");
  rows.forEach(function(row) {
    const riscoInput = row.querySelector('[data-field="risco"]');
    const causaInput = row.querySelector('[data-field="causaConsequencia"]');
    const probSelect = row.querySelector('.select-prob');
    const impSelect = row.querySelector('.select-imp');
    const respInput = row.querySelector('[data-field="resposta"]');
    const responsavelInput = row.querySelector('[data-field="responsavel"]');

    const pRisco = row.querySelector('[data-print-field="risco"]');
    const pCausa = row.querySelector('[data-print-field="causaConsequencia"]');
    const pProb = row.querySelector('[data-print-field="probabilidade"]');
    const pImp = row.querySelector('[data-print-field="impacto"]');
    const pResp = row.querySelector('[data-print-field="resposta"]');
    const pResponsavel = row.querySelector('[data-print-field="responsavel"]');

    if (pRisco && riscoInput) pRisco.textContent = riscoInput.value || '-';
    if (pCausa && causaInput) pCausa.textContent = causaInput.value || '-';
    if (pProb && probSelect) pProb.innerHTML = '<strong>' + (probSelect.value || '-') + '</strong>';
    if (pImp && impSelect) pImp.innerHTML = '<strong>' + (impSelect.value || '-') + '</strong>';
    if (pResp && respInput) pResp.textContent = respInput.value || '-';
    if (pResponsavel && responsavelInput) pResponsavel.textContent = responsavelInput.value || '-';
  });
}

window.addEventListener("beforeprint", syncPrintCells);

window.addEventListener("DOMContentLoaded", function() {
  fetchIssues(false);
});
</script>

</body>
</html>`;
}


const html = generateHtml('noite');
fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully generated index.html for Tópicos Especiais em Engenharia de Software I - Noite (' + html.length + ' bytes)!');
