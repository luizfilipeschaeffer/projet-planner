# Project Planner - Product Requirements Document (PRD)

## 1. Visão Geral

**Project Planner** é uma aplicação web de gestão de projetos e tarefas focada em equipes de desenvolvimento de software. Permite criar projetos, atribuir tarefas aos membros da equipe, acompanhar o progresso via Kanban board, gerenciar campanhas de teste e gerar relatórios de produtividade.

### 1.1 Objetivos
- Simplificar o gerenciamento de projetos e tarefas
- Facilitar a colaboração entre membros da equipe
- Rastrear progresso com métricas e relatórios
- Suportar ciclos de teste e feedback de usuários

### 1.3 Público-Alvo
- Equipes de desenvolvimento de software
- Product managers
- QAs e testadores
- Qualquer equipe que utilize metodologias ágeis

---

## 2. Funcionalidades

### 2.1 Gestão de Projetos

#### Criar Projeto
- Nome do projeto
- Descrição opcional
- Cor para identificação visual
- Status: Ativo, Arquivado, Concluído

#### Listar Projetos
- Visualização em grid ou lista
- Filtros por status
- Pesquisa por nome
- Indicador de progresso (tarefas completadas/total)

#### Editar Projeto
- Atualizar nome, descrição, cor
- Alterar status
- Adicionar/remover membros

#### Arquivar Projeto
- Arquivamento soft (dados preservados)
- Projetos arquivados não aparecem no dashboard principal

---

### 2.2 Gestão de Tarefas

#### Criar Tarefa
- Título (obrigatório)
- Descrição (editor de texto)
- Prioridade: Baixa, Média, Alta, Urgente
- Data de vencimento
- Tags múltiplas
- Subtarefas (hierarquia ilimitada)
- Múltiplos assignees

#### Kanban Board
**6 Colunas:**
1. **TODO** - Tarefas pendentes
2. **IN_PROGRESS** - Em andamento
3. **TESTING** - Em teste
4. **FIXING** - Corrigindo bugs/issues
5. **DONE** - Concluído
6. **DEPLOYED** - Em produção

**Features:**
- Drag and drop entre colunas
- Cards com informações resumidas
- Indicador de prioridade (cores)
- Avatares de assignees
- Contador de tarefas por coluna
- Filtros por prioridade, assignee, tags
- Pesquisa de tarefas

#### Subtarefas
- Hierarquia ilimitada (tarefa > subtarefa > subsubtarefa)
- Progresso automático (checkbox de completude)
- Visualização em árvore ou lista

#### Editar Tarefa
- Atualizar todos os campos
- Alterar status
- Mover entre projetos
- Adicionar/remove assignees
- Adicionar/remove tags
- Adicionar comentários

#### Excluir Tarefa
- Soft delete
- Confirmação antes de excluir
- Tarefas excluídas podem ser restauradas (se arquivadas)

---

### 2.3 Gestão de Equipe

#### Membros do Projeto
- Adicionar membros por email
- Roles: Owner, Admin, Member, Viewer
- Remover membros

#### Atribuição de Tarefas
- Múltiplos assignees por tarefa
- Notificação automática quando atribuído
- Histórico de atribuições

---

### 2.4 Tags e Categorização

#### Criar Tag
- Nome
- Cor para identificação
- Associada a um projeto específico

#### Usar Tags
- Múltiplas tags por tarefa
- Filtros por tag no Kanban
- Pesquisa por tag

---

### 2.5 Marcos (Milestones)

#### Criar Marco
- Nome
- Descrição opcional
- Data de vencimento
- Associado a um projeto

#### Acompanhar Marcos
- Visualização no projeto
- Indicador de progresso
- Alertas de proximidade de data

---

### 2.6 Comentários e Atividades

#### Comentários
- Adicionar comentários em tarefas
- Edição e exclusão de comentários
- Menções com @
- Notificação para mencionados

#### Atividades (Log)
- Registro automático de ações:
  - Tarefa criada
  - Tarefa atualizada
  - Status alterado
  - Tarefa atribuída
  - Tarefa completada
  - Comentário adicionado
  - Projeto criado
  - Projeto atualizado

---

### 2.7 Campanhas de Teste

#### Criar Campanha
- Nome
- Descrição
- Data de início e fim
- Usuários participantes
- Associada a um projeto

#### Casos de Teste
- Título
- Passos
- Resultado esperado
- Prioridade
- Status: Pendente, Passou, Falhou, Bloqueado, Pulado

#### Feedback de Testes
- Conteúdo do feedback
- Severidade: Info, Baixa, Média, Alta, Crítica
- Status: Aberto, Em Revisão, Resolvido, Fechado
- Screenshots/anexos
- Associado a um caso de teste ou campanha

#### Atribuição de Testers
- Adicionar usuários à campanha
- Rastrear quem testou o quê
- Relatórios de cobertura de teste

---

### 2.8 Notificações

#### Tipos de Notificação
- **TASK_ASSIGNED** - Tarefa atribuída
- **TASK_UNASSIGNED** - Tarefa removida
- **COMMENT_ADDED** - Novo comentário
- **MENTION** - Mencionado em comentário
- **DUE_DATE_REMINDER** - Lembrete de data de vencimento
- **PROJECT_INVITED** - Convidado para projeto
- **TASK_STATUS_CHANGED** - Status da tarefa alterado
- **TEST_FEEDBACK_RECEIVED** - Feedback de teste recebido

#### Preferências de Notificação
Por usuário:
- Email para atribuição
- Email para comentário
- Email para menção
- Email para data de vencimento
- Push para atribuição
- Push para comentário
- Push para menção
- Push para data de vencimento

#### Centro de Notificações
- Lista de notificações não lidas
- Marcar como lida
- Marcar todas como lidas
- Filtros por tipo

---

### 2.9 Relatórios e Analytics

#### Tipos de Relatório
- **PROJECT_SUMMARY** - Resumo do projeto
- **TASK_BURNDOWN** - Burndown chart
- **TEAM_VELOCITY** - Velocidade da equipe
- **INDIVIDUAL_PERFORMANCE** - Performance individual
- **CUSTOM** - Relatório personalizado

#### Métricas de Projeto
Diariamente:
- Total de tarefas
- Tarefas completadas
- Tarefas em progresso
- Tarefas atrasadas
- Tempo médio de conclusão

#### Métricas de Usuário
Diariamente:
- Tarefas completadas
- Tarefas atribuídas
- Tempo médio de resposta

#### Visualizações
- Gráficos de barras
- Burndown charts
- Line charts de progresso
- Heatmaps de atividade

---

### 2.10 Filtros Avançados

#### Filtros Disponíveis
- Por prioridade
- Por assignee
- Por tags
- Por data de vencimento
- Por status
- Por projeto
- Por tipo de tarefa (tarefa/subtarefa)
- Por data de criação

#### Pesquisa Avançada
- Pesquisa em texto livre
- Filtros combinados
- Salvamento de filtros
- Filtros recentes

---

### 2.11 Arquivamento

#### Arquivar Projeto
- Status alterado para ARCHIVED
- Não aparece no dashboard
- Dados preservados

#### Arquivar Tarefa
- Tarefas completadas podem ser arquivadas
- Histórico preservado
- Podem ser restauradas

#### Restaurar
- Admin pode restaurar projetos/tarefas arquivados

---

## 3. Modelo de Dados

### 3.1 Entidades Principais

```
User
├── id: String (PK)
├── name: String?
├── email: String (unique)
├── image: String?
├── password: String?
├── createdAt: DateTime
├── updatedAt: DateTime
├── accounts: Account[]
├── sessions: Session[]
├── projects: Project[]
├── assignedTasks: TaskAssignees[]
├── comments: Comment[]
├── activities: Activity[]
├── testFeedbacks: TestFeedback[]
├── userTestAssignments: UserTestAssignment[]
├── notifications: Notification[]
├── notificationPreferences: NotificationPreference[]
└── userMetrics: UserMetrics[]

Project
├── id: String (PK)
├── name: String
├── description: String?
├── color: String
├── status: ProjectStatus (ACTIVE, ARCHIVED, COMPLETED)
├── ownerId: String (FK → User)
├── createdAt: DateTime
├── updatedAt: DateTime
├── owner tasks: Task[]
├── tags: Tag[]
├── milestones:: User
├── Milestone[]
├── testCampaigns: TestCampaign[]
├── reports: Report[]
├── projectMetrics: ProjectMetrics[]
└── notifications: Notification[]

Task
├── id: String (PK)
├── title: String
├── description: String?
├── priority: Priority (LOW, MEDIUM, HIGH, URGENT)
├── status: TaskStatus (TODO, IN_PROGRESS, TESTING, FIXING, DONE, DEPLOYED)
├── order: Int
├── dueDate: DateTime?
├── projectId: String (FK → Project)
├── parentId: String? (FK → Task)
├── createdAt: DateTime
├── updatedAt: DateTime
├── completedAt: DateTime?
├── project: Project
├── parent: Task?
├── subtasks: Task[]
├── assignees: TaskAssignees[]
├── tags: TaskTags[]
├── comments: Comment[]
├── activities: Activity[]
└── notifications: Notification[]
```

### 3.2 Entidades de Suporte

```
Tag
├── id: String (PK)
├── name: String
├── color: String
├── projectId: String (FK → Project)
├── project: Project
└── tasks: TaskTags[]

Milestone
├── id: String (PK)
├── name: String
├── description: String?
├── dueDate: DateTime?
├── completed: Boolean
├── projectId: String (FK → Project)
├── createdAt: DateTime
├── updatedAt: DateTime
└── project: Project

Comment
├── id: String (PK)
├── content: String
├── taskId: String (FK → Task)
├── authorId: String (FK → User)
├── createdAt: DateTime
├── updatedAt: DateTime
├── task: Task
└── author: User

Activity
├── id: String (PK)
├── action: ActivityType
├── details: String?
├── taskId: String? (FK → Task)
├── userId: String? (FK → User)
├── createdAt: DateTime
├── task: Task?
└── user: User?
```

### 3.3 Entidades de Teste

```
TestCampaign
├── id: String (PK)
├── name: String
├── description: String?
├── status: TestCampaignStatus (DRAFT, PLANNING, IN_PROGRESS, COMPLETED, CANCELLED)
├── startDate: DateTime?
├── endDate: DateTime?
├── projectId: String (FK → Project)
├── createdAt: DateTime
├── updatedAt: DateTime
├── project: Project
├── testCases: TestCase[]
├── feedbacks: TestFeedback[]
└── userTestAssignments: UserTestAssignment[]

TestCase
├── id: String (PK)
├── title: String
├── steps: String?
├── expectedResult: String?
├── priority: Priority
├── status: TestCaseStatus (PENDING, PASSED, FAILED, BLOCKED, SKIPPED)
├── campaignId: String (FK → TestCampaign)
├── createdAt: DateTime
├── updatedAt: DateTime
├── campaign: TestCampaign
└── feedbacks: TestFeedback[]

TestFeedback
├── id: String (PK)
├── content: String
├── status: FeedbackStatus (OPEN, IN_REVIEW, RESOLVED, CLOSED)
├── severity: BugSeverity (INFO, LOW, MEDIUM, HIGH, CRITICAL)
├── campaignId: String (FK → TestCampaign)
├── testCaseId: String? (FK → TestCase)
├── userId: String (FK → User)
├── createdAt: DateTime
├── updatedAt: DateTime
├── campaign: TestCampaign
├── testCase: TestCase?
└── user: User

UserTestAssignment
├── id: String (PK)
├── userId: String (FK → User)
├── campaignId: String (FK → TestCampaign)
├── assignedAt: DateTime
├── user: User
└── campaign: TestCampaign
```

### 3.4 Entidades de Notificação

```
Notification
├── id: String (PK)
├── type: NotificationType
├── title: String
├── message: String
├── read: Boolean
├── data: Json?
├── createdAt: DateTime
├── userId: String (FK → User)
├── taskId: String? (FK → Task)
├── projectId: String? (FK → Project)
├── user: User
├── task: Task?
└── project: Project?

NotificationPreference
├── id: String (PK)
├── userId: String (FK → User, unique)
├── user: User
├── emailOnAssignment: Boolean
├── emailOnComment: Boolean
├── emailOnMention: Boolean
├── emailOnDueDate: Boolean
├── pushOnAssignment: Boolean
├── pushOnComment: Boolean
├── pushOnMention: Boolean
├── pushOnDueDate: Boolean
└── updatedAt: DateTime
```

### 3.5 Entidades de Relatório

```
Report
├── id: String (PK)
├── name: String
├── type: ReportType
├── parameters: Json?
├── result: Json?
├── generatedBy: String?
├── createdAt: DateTime
├── projectId: String? (FK → Project)
└── project: Project?

ProjectMetrics
├── id: String (PK)
├── date: Date
├── projectId: String (FK → Project)
├── totalTasks: Int
├── completedTasks: Int
├── inProgressTasks: Int
├── overdueTasks: Int
├── avgCompletionDays: Float?
├── createdAt: DateTime
└── project: Project

UserMetrics
├── id: String (PK)
├── date: Date
├── userId: String
├── tasksCompleted: Int
├── tasksAssigned: Int
├── avgResponseTime: Float?
└── createdAt: DateTime
```

---

## 4. Tecnologias

### 4.1 Frontend
- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **Styling:** Tailwind CSS 4
- **Componentes:** Shadcn/UI
- **Ícones:** Lucide React
- **State Management:** Zustand
- **Data Fetching:** TanStack React Query

### 4.2 Backend
- **Framework:** Next.js API Routes
- **ORM:** Prisma 7
- **Database:** PostgreSQL 16

### 4.3 Autenticação
- **NextAuth.js 5 (Beta)**
- JWT + OAuth
- Providers: GitHub, Google (opcional)

### 4.4 DevOps
- **Containerização:** Docker
- **Deploy:** Vercel / Docker

---

## 5. UI/UX

### 5.1 Design System
- Cores primárias: Indigo (#6366f1)
- Dark mode suportado
- Ícones consistentes
- Espaçamento padronizado
- Tipografia legível

### 5.2 Páginas Principais
1. **Dashboard** - Visão geral dos projetos
2. **Projects** - Lista de projetos
3. **Project Details** - Kanban Board
4. **Task Details** - Detalhes da tarefa
5. **Reports** - Visualização de métricas
6. **Notifications** - Centro de notificações
7. **Settings** - Configurações do usuário

### 5.3 Responsividade
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

---

## 6. APIs e Integrações

### 6.1 API Routes
- `GET /api/projects` - Listar projetos
- `POST /api/projects` - Criar projeto
- `GET /api/projects/[id]` - Detalhes do projeto
- `PUT /api/projects/[id]` - Atualizar projeto
- `DELETE /api/projects/[id]` - Excluir projeto
- `GET /api/projects/[id]/tasks` - Listar tarefas
- `POST /api/projects/[id]/tasks` - Criar tarefa
- `PUT /api/tasks/[id]` - Atualizar tarefa
- `PATCH /api/tasks/[id]/status` - Alterar status
- `GET /api/notifications` - Listar notificações
- `PATCH /api/notifications/[id]/read` - Marcar como lida
- `GET /api/reports` - Listar relatórios
- `POST /api/reports/generate` - Gerar relatório

---

## 7. Métricas de Sucesso

### 7.1 KPIs Técnicos
- Tempo de carregamento da página: < 2s
- Tempo de resposta da API: < 200ms
- Uptime: 99.9%
- Cobertura de testes: > 80%

### 7.2 KPIs de Produto
- Taxa de conclusão de tarefas
- Velocidade da equipe
- Satisfação dos usuários (NPS)
- Engajamento com notificações

---

## 8. Roadmap

### 8.1 Versão 1.0 (MVP)
- [x] Gestão de projetos
- [x] Kanban board
- [x] Subtarefas
- [x] Tags
- [x] Comentários
- [x] Atividades
- [x] Dashboard

### 8.2 Versão 1.1
- [ ] Autenticação (NextAuth)
- [ ] Notificações
- [ ] Campanhas de teste
- [ ] Relatórios básicos

### 8.3 Versão 1.2
- [ ] Relatórios avançados
- [ ] Filtros avançados
- [ ] Métricas detalhadas
- [ ] Arquivamento

### 8.4 Versão 2.0
- [ ] Webhooks
- [ ] Integrações (Slack, Discord)
- [ ] Exportação (PDF, CSV)
- [ ] Templates de projeto
- [ ] Sprints (metodologia Scrum)

---

## 9. Considerações Técnicas

### 9.1 Segurança
- Autenticação JWT com refresh tokens
- Autorização baseada em roles
- Validação de entrada (Zod)
- Proteção CSRF
- Rate limiting

### 9.2 Performance
- Server-side rendering (SSR)
- Client-side caching (React Query)
- Virtual scrolling para listas grandes
- Lazy loading de componentes

### 9.3 Escalabilidade
- Database indexing
- Query optimization
- Pagination
- Connection pooling

### 9.4 Backup e Recovery
- Backups automáticos
- Retenção de 30 dias
- Point-in-time recovery

---

## 10. Glossário

| Termo | Definição |
|-------|-----------|
| **Kanban** | Método visual de gestão de fluxo de trabalho |
| **Burndown Chart** | Gráfico que mostra o progresso de conclusão de tarefas |
| **Velocity** | Quantidade de trabalho que a equipe consegue completar em um sprint |
| **Sprint** | Período fixo de tempo para completar um conjunto de tarefas |
| **MVP** | Minimum Viable Product - versão mínima funcional |
| **Role** | Função do usuário no sistema |
| **Soft Delete** | Exclusão lógica (dados preservados) |
| **Cascade** | Exclusão em cascata (filhos são excluídos com o pai) |

---

## 11. Contatos e Suporte

- **Desenvolvedor:** Filipe
- **Email:** +554896846044 (WhatsApp)
- **Repositório:** `D:\Projetos_locais\projet-planner`

---

**Última atualização:** 2026-02-11
**Versão do documento:** 1.0
