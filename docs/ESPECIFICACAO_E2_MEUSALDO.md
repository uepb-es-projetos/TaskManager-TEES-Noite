# Especificação Técnica do Projeto — Equipe 2

**Universidade Estadual da Paraíba — UEPB**  
**Campus VII · Patos-PB**  
**Disciplina:** Tópicos Especiais em Engenharia de Software I  
**Professora:** Rebeca Barbosa Lourenço  
**Projeto:** Tecnologia para conectar pessoas a oportunidades de trabalho  
**Contexto Escolhido:** MeuSaldo — Aplicação Web para Acompanhamento de Gastos Pessoais  
**Data / Versão:** 09/11/2026 — v0.3  

---

## Identificação da Equipe (Equipe 2)

| Integrante | Papel na Unidade 1 | Função na Unidade 2 | Atribuições Principais |
| :--- | :--- | :--- | :--- |
| **Thyago Oliveira Diniz** | Product Owner (PO) | Fullstack | Arquitetura geral, regras de negócio, persistência e backlog |
| **Arthur Henrique Alexandre Bezerra** | Qualidade e Doc. | Qualidade / QA | Casos de teste, validação de fluxos e documentação técnica |
| **Weverton Mamede Leite** | Requisitos e UX | Requisitos / UX | Mapeamento de jornadas, refinamento de requisitos e usabilidade |
| **Ana Luiza Pereira Tenorio** | Requisitos e UX | Frontend | Prototipação no Figma, telas mobile-first e integração de interface |
| **Damião da Silva** | Qualidade e Doc. | Backend | APIs, modelagem de dados, validações e requisitos derivados do BMC |

---

## 1. Contexto e Público-Alvo

### 1.1 Recorte do Problema
Dificuldade recorrente de pessoas físicas em registrar, categorizar e acompanhar suas despesas e receitas diárias de forma simples e rápida, acarretando perda de controle financeiro e endividamento.

### 1.2 Público Envolvido
Jovens adultos, universitários e trabalhadores (faixa de 20 a 25 anos) que atualmente utilizam bloco de notas, anotações soltas no WhatsApp ou controle puramente mental para gerenciar suas contas.

### 1.3 Justificativa e Hipótese Inicial
A falta de uma ferramenta descomplicada, que permita o registro imediato do gasto no ato da compra sem exigir dezenas de campos, é o principal motivo pelo qual as pessoas abandonam o hábito do controle financeiro. A hipótese é que uma aplicação web mobile-first, com registro em até 3 passos e alertas visuais por limites de gastos (verde, laranja e vermelho), promove a disciplina orçamentária dos usuários.

---

## 2. Product Backlog

### 2.1 Itens do Backlog

| ID | Item do Backlog (Funcionalidade / User Story) | Prioridade | Status |
| :---: | :--- | :---: | :---: |
| **BL01** | Como usuário, quero registrar receitas e despesas com valor, descrição, categoria e data. | Alta | A fazer |
| **BL02** | Como usuário, quero visualizar receitas e despesas para acompanhar meu fluxo financeiro. | Alta | A fazer |
| **BL03** | Como usuário, quero classificar despesas por categorias (alimentação, transporte, lazer etc.). | Alta | A fazer |
| **BL04** | Como usuário, quero visualizar resumo do mês com saldo total, receitas e despesas. | Alta | A fazer |
| **BL05** | Como usuário, quero consultar meu histórico completo de movimentações. | Média | A fazer |
| **BL06** | Como usuário, quero uma interface simples e acessível para celular. | Alta | A fazer |
| **BL07** | Como usuário, quero criar conta e fazer login individual seguro. | Alta | A fazer |
| **BL08** | Como usuário, quero editar e excluir transações cadastradas. | Alta | A fazer |
| **BL09** | Como usuário, quero filtrar movimentações por período, categoria e tipo. | Média | A fazer |
| **BL10** | Como usuário, quero gráficos de distribuição dos gastos por categoria. | Média | A fazer |
| **BL11** | Como usuário, quero definir limite mensal e receber alertas (verde, laranja e vermelho). | Média | A fazer |
| **BL12** | Como usuário, quero recuperar senha por e-mail em caso de esquecimento. | Alta | A fazer |
| **BL13** | Como usuário, quero enviar sugestões ou relatar problemas diretamente pelo app. | Média | A fazer |
| **BL14** | Como usuário, quero visualizar opções dos planos Gratuito e Premium. | Baixa | A fazer |

### 2.2 Links de Acompanhamento
- **Quadro de Tarefas (GitHub Projects):** [Acessar Projeto de E2 no GitHub](https://github.com/users/thyagodnz/projects/2)

---

## 3. Problema Central

### 3.1 Declaração
Muitas pessoas perdem a percepção real de quanto gastam no mês por falta de centralização das despesas. Métodos manuais em papel ou planilhas complexas falham por exigirem tempo e disciplina excessivos. O MeuSaldo atua diretamente nessa dor com foco no registro em até 3 cliques e alertas preventivos de teto de gastos.

---

## 4. Evidências da Investigação

### 4.1 Entrevistas e Formulário
- Foram realizadas **5 entrevistas com usuários do público-alvo** (estudantes e jovens profissionais de 21 a 24 anos) e aplicado questionário com o público.
- **Principais descobertas:** 80% relataram dificuldade em manter o controle quando há gastos inesperados; forte demanda por visualização gráfica simples e necessidade explícita de alertas antes de estourar o limite mensal.
- **Formulário de Pesquisa:** [Visualizar Questionário Aplicado](https://docs.google.com/forms/d/e/1FAIpQLSff6AJW3nrNlzd5RVQh8Lb2t4y5nDya72Js9la7WeDtn7yRag/viewform?usp=publish-editor)

---

## 5. Requisitos do Sistema

### 5.1 Requisitos Funcionais (RF)

| ID | Descrição do Requisito | Prioridade |
| :---: | :--- | :---: |
| **RF01** | Criação de conta e autenticação individual por e-mail e senha | Alta |
| **RF02** | Registro de despesas com valor, título, categoria e data | Alta |
| **RF03** | Registro de receitas com valor, descrição e data | Alta |
| **RF04** | Edição e exclusão de receitas e despesas | Alta |
| **RF05** | Listagem visual diferenciando receitas e despesas | Alta |
| **RF06** | Categorias predefinidas (Alimentação, Transporte, Moradia, Lazer, Saúde etc.) | Alta |
| **RF07** | Resumo mensal com saldo disponível e totais | Média |
| **RF08** | Gráfico de distribuição percentual dos gastos por categoria | Média |
| **RF09** | Filtros avançados por período, tipo e categoria | Média |
| **RF10** | Definição de teto de gastos mensal com alertas (verde, laranja e vermelho) | Média |
| **RF11** | Diferenciação entre perfil Gratuito e Premium (recursos extras) | Baixa |
| **RF12** | Canal interno de feedback e envio de relatos de erros | Média |
| **RF13** | Recuperação de credenciais via e-mail transacional | Alta |

### 5.2 Requisitos Não Funcionais (RNF)

| ID | Descrição do Requisito | Prioridade |
| :---: | :--- | :---: |
| **RNF01** | Usabilidade intuitiva sem necessidade de treinamento prévio | Alta |
| **RNF02** | Registro de movimentação em até 3 passos/telas | Alta |
| **RNF03** | Responsividade mobile-first focada no uso em smartphones | Alta |
| **RNF04** | Armazenamento de senhas com hash criptográfico seguro | Alta |
| **RNF05** | Persistência íntegra em banco de dados relacional/NoSQL | Alta |
| **RNF06** | Operação otimizada dentro dos limites de planos gratuitos em nuvem | Média |

---

## 6. Protótipo e Validação

- **Ferramenta:** Figma
- **Link do Protótipo:** [Acessar Protótipo Interativo MeuSaldo](https://www.figma.com/design/0DHmxuAOckP7nuUfkpxk6D/APPmeuSaldo?node-id=0-1&t=uXAsdVIVsWUb6MfX-1)
- **Fluxos representados:** Login e Cadastro, Tela Inicial com Resumo e Alertas, Adição Rápida de Despesa/Receita, e Configuração do Limite Mensal.
- **Validação:** Realizada com 3 participantes. O destaque positivo foi a facilidade de adicionar lançamentos e o retorno visual dos alertas por cores.

---

## 7. Modelo de Negócio (Business Model Canvas)

- **Segmento:** Pessoas físicas (jovens adultos, estudantes e trabalhadores).
- **Proposta de Valor:** Controle financeiro simples, registro rápido e alertas visuais proativos de limite de gastos.
- **Fontes de Receita:** Modelo Freemium (acesso gratuito a recursos essenciais com plano pago futuro para exportação e múltiplas metas financeiras).
