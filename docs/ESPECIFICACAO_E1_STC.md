# Especificação Técnica do Projeto — Equipe 1

**Universidade Estadual da Paraíba — UEPB**  
**Campus VII · Patos-PB**  
**Disciplina:** Tópicos Especiais em Engenharia de Software I  
**Professora:** Rebeca Barbosa Lourenço  
**Projeto:** Tecnologia para conectar pessoas a oportunidades de trabalho  
**Contexto Escolhido:** Sistema de Gestão Pedagógica (STC) — Escolas Municipais de Patos-PB  
**Data / Versão:** 21/09/2026 — v1.0 | 19/10/2026 — v2.0  

---

## Identificação da Equipe (Equipe 1)

| Integrante | Papel na Equipe | Principais Responsabilidades |
| :--- | :--- | :--- |
| **Gilvandro Alves Martins** | Product Owner (PO) | Organização e priorização do Product Backlog, acompanhamento no GitHub Projects e elaboração do BMC |
| **Taelis Costa de Holanda** | Requisitos e UX | Levantamento de necessidades, especificação de funcionalidades, análise de usabilidade e protótipo Figma (22 telas) |
| **Rodrigo da Nóbrega** | Requisitos e UX | Investigação de sistemas de referência (Solution Educacional e InovaPatos), análise comparativa e fluxos |
| **Thiago Pereira de Sousa** | Qualidade e Documentação | Revisão, padronização e garantia de coerência dos registros e documentos técnicos |
| **Erinilson Magno Santos Paulino** | Qualidade e Documentação | Elaboração do BMC, especificação de requisitos e organização da documentação técnica |

---

## 1. Contexto e Público-Alvo

### 1.1 Contexto e Recorte do Problema
O contexto escolhido é a gestão pedagógica das escolas da rede municipal de ensino de Patos-PB. Atualmente, os profissionais da educação utilizam sistemas estaduais ou planilhas para realizar atividades essenciais, como registro de frequência, lançamento de notas e acompanhamento do ano letivo. A proposta do Sistema de Gestão Pedagógica (STC) é criar uma plataforma própria voltada para a realidade municipal, com foco inicial nos professores da educação infantil e do ensino fundamental.

O recorte inicial abrange:
- Cadastro e gerenciamento de professores, turmas e alunos;
- Registro diário e periódico de frequência dos alunos;
- Lançamento e consulta de notas e avaliações;
- Acompanhamento descritivo para a educação infantil;
- Agenda pedagógica e calendário escolar;
- Geração de relatórios básicos de rendimento;
- Interface intuitiva, acessível e responsiva.

### 1.2 Público Envolvido
- **Professores:** Usuários principais para registro de presenças, notas e planejamento de aulas.
- **Gestores e Coordenadores Pedagógicos:** Acompanhamento de turmas, indicadores e relatórios.
- **Secretários Escolares:** Gestão de matrículas, cadastros e períodos letivos.
- **Responsáveis:** Acesso consultivo ao rendimento e frequência do aluno (em fase posterior).

### 1.3 Justificativa e Hipótese Inicial
A dispersão de informações e a falta de foco na usabilidade geram retrabalho e lentidão no fechamento de períodos letivos. A hipótese é que um sistema web centralizado e projetado sob medida reduzirá o tempo gasto em burocracia escolar e fornecerá dados confiáveis para a gestão educacional do município.

---

## 2. Product Backlog

### 2.1 Estrutura do Backlog (Épicos e Histórias)

| ID | Item do Backlog (Funcionalidade / User Story) | Prioridade | Status |
| :---: | :--- | :---: | :---: |
| **—** | Introdução e Alinhamento | Alta | Concluído |
| **—** | Levantamento de Requisitos | Alta | Concluído |
| **EP01** | **Autenticação e Controle de Acesso** | Alta | A fazer |
| HU01 | Realizar login institucional | Alta | Concluído |
| HU02 | Recuperar senha de acesso | Média | A fazer |
| HU03 | Gerenciar perfis e permissões | Alta | A fazer |
| HU04 | Gerenciar usuários e acessos | Alta | A fazer |
| **EP02** | **Gestão de Alunos** | Média | A fazer |
| HU05 | Cadastrar e consultar alunos | Alta | Concluído |
| **EP03** | **Gestão de Professores e Turmas** | Média | A fazer |
| HU06 | Cadastrar e gerenciar professores | Alta | Concluído |
| HU07 | Cadastrar turmas e anos letivos | Alta | Concluído |
| HU08 | Vincular professor às turmas correspondentes | Alta | A fazer |
| **EP04** | **Controle de Frequência** | Alta | A fazer |
| HU09 | Registrar frequência por turma e data | Alta | Concluído |
| HU10 | Impedir registro de frequência duplicada | Alta | A fazer |
| HU11 | Alterar frequência mediante justificativa | Média | A fazer |
| **EP05** | **Avaliações e Notas** | Alta | A fazer |
| HU12 | Cadastrar instrumentos de avaliação | Alta | Concluído |
| HU13 | Lançar e calcular notas dos alunos | Alta | Concluído |
| HU14 | Alterar notas após fechamento com auditoria | Média | A fazer |
| **EP06** | **Agenda Pedagógica** | Baixa | A fazer |
| HU15 | Cadastrar atividades pedagógicas na agenda | Média | A fazer |
| HU16 | Consultar agenda e eventos escolares | Média | A fazer |
| **EP07** | **Gestão e Relatórios Acadêmicos** | Média | A fazer |
| HU17 | Consultar informações consolidadas de turmas | Média | A fazer |
| HU18 | Gerar boletins e relatórios acadêmicos | Alta | A fazer |
| HU19 | Consultar indicadores de evasão e desempenho | Média | A fazer |
| **EP08** | **Acesso dos Responsáveis** | Baixa | A fazer |
| HU20 | Consultar frequência e notas pelo responsável | Média | A fazer |
| **EP09** | **Qualidade e Requisitos Técnicos** | Alta | A fazer |
| T01 | Garantir disponibilidade da aplicação | Alta | A fazer |
| T02 | Padronizar arquitetura e código-fonte | Alta | A fazer |
| T03 | Garantir compatibilidade com navegadores web | Alta | A fazer |
| T04 | Implementar rastreabilidade e logs de alteração | Alta | A fazer |
| T05 | Garantir acessibilidade digital | Média | A fazer |
| T06 | Garantir responsividade mobile e desktop | Alta | A fazer |
| T07 | Padronizar componentes visuais e de interface | Alta | A fazer |

### 2.2 Links de Acompanhamento
- **Quadro de Tarefas (GitHub Projects):** [Acessar Projeto no GitHub](https://github.com/users/Gilvandro09am/projects/2/views/3?visibleFields=%5B%22Title%22%2C%22Assignees%22%2C%22Status%22%2C%22Sub-issues+progress%22%2C%22Labels%22%2C417747686%2C417748271%2C417748766%2C415307543%2C417750701%5D)

---

## 3. Problema Central

### 3.1 Declaração
Os professores da rede municipal de Patos-PB enfrentam dificuldades operacionais na utilização de sistemas genéricos disponibilizados externamente, sobretudo no que tange à usabilidade no preenchimento diário de presenças, ao cálculo ágil de médias e à consulta rápida de dados de turmas. O STC foi projetado para eliminar etapas desnecessárias e focar nas necessidades específicas do cotidiano escolar municipal.

### 3.2 Causas e Consequências
- **Causas:** Falta de customização para a rede municipal, interface sobrecarregada com etapas excessivas e falta de suporte a relatórios descritivos da educação infantil.
- **Consequências:** Atrasos na entrega de notas, sobrecarga de trabalho extraclasse dos professores e dificuldade no acompanhamento tempestivo de faltas.

---

## 4. Evidências da Investigação

### 4.1 Metodologia
- **Entrevistas estruturadas:** Realizadas com 3 professores da rede municipal de Patos-PB (focando em rotinas de frequência, notas e agenda).
- **Observação e análise comparativa:** Confronto de interfaces do *Solution Educacional*, *InovaPatos* e do protótipo *STC*.

### 4.2 Síntese da Comparação
- **Dashboard:** Necessidade de priorizar atalhos para turmas e funções de preenchimento diário.
- **Frequência:** Importância de permitir navegação ágil entre dias letivos e validação contra duplicidades.
- **Notas:** Necessidade de visualização clara por componente avaliativo com cálculo automático de médias.

---

## 5. Requisitos do Sistema

### 5.1 Requisitos Funcionais (RF)

| ID | Descrição do Requisito | Prioridade |
| :---: | :--- | :---: |
| **RF01** | Cadastro, consulta e edição de dados de alunos e turmas | Alta |
| **RF02** | Registro, consulta e edição de frequência por turma e data | Alta |
| **RF03** | Cadastro de avaliações e lançamento de notas com cálculo de média | Alta |
| **RF04** | Dashboard centralizado com indicadores acadêmicos | Alta |
| **RF05** | Registro e consulta de eventos na agenda pedagógica | Média |
| **RF06** | Cadastro, consulta e edição de dados de professores | Alta |
| **RF07** | Consulta da lista de alunos vinculados por turma | Alta |
| **RF08** | Consulta de histórico escolar de notas e presenças | Média |
| **RF09** | Visualização e atualização de dados cadastrais de perfil | Média |
| **RF10** | Gerenciamento de usuários e perfis de permissão | Alta |

### 5.2 Requisitos Não Funcionais (RNF)

| ID | Descrição do Requisito | Prioridade |
| :---: | :--- | :---: |
| **RNF01** | Interface intuitiva e de navegação simples | Alta |
| **RNF02** | Controle de acesso estrito baseado em perfis (RBAC) | Alta |
| **RNF03** | Tempo de resposta rápido em consultas de turmas | Média |
| **RNF04** | Compatibilidade com os principais navegadores web | Média |
| **RNF05** | Integridade dos dados acadêmicos e auditoria de alterações | Alta |

---

## 6. Protótipo e Validação

- **Ferramenta:** Figma (22 telas navegáveis)
- **Link do Protótipo:** [Acessar Protótipo Interativo STC](https://www.figma.com/design/FP8U39nKmd7ZXx4CXlBexY/Arquivo-STC?node-id=0-1&t=XN65AJacee9UW1Lf-1)
- **Fluxos representados:** Acesso (Login), Consulta no Dashboard, Controle de Frequência e Lançamento de Notas.
- **Validação:** Avaliado positivamente por 3 professores da rede municipal de Patos-PB, que elogiaram a redução de etapas na chamada diária.

---

## 7. Modelo de Negócio (Business Model Canvas)

- **Segmento:** Administração Municipal de Patos-PB e Secretaria de Educação (contratante); professores e gestores (usuários).
- **Proposta de Valor:** Centralização de registros escolares com interface ágil e suporte à educação infantil.
- **Fontes de Receita:** Contrato institucional de prestação de serviços e manutenção (sem cobrança direta de alunos ou professores).
- **Novos Requisitos Derivados do BMC:** HU21 (Unidades escolares e anos letivos), HU22 (Gerenciar matrículas), HU23 (Acompanhamento descritivo infantil), HU24 (Importar planilha de alunos), T08 (Rotina de backup e restauração), T09 (Ciclo de vida de dados - LGPD), T10 (Exportação de dados) e T11 (Testes com usuários piloto).
