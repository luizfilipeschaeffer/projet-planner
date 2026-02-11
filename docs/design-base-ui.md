# Design Base UI - Project Planner

Este documento estabelece as diretrizes de design e padrões visuais para toda a interface do Project Planner.

---

## 1. Tipografia

### Fonte Principal
- **Família:** Inter
- **URL:** https://fonts.google.com/specimen/Inter
- **Weights:** 400 (regular), 500 (medium), 600 (semibold)

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

body {
    font-family: 'Inter', sans-serif;
}
```

### Hierarchy
| Element | Size | Weight | Color | Example |
|---------|------|--------|-------|---------|
| Page Title | 24px | 600 | zinc-900 | Dashboard |
| Section Title | 14px | 600 | zinc-900 | Project Name |
| Card Title | 14px | 500 | zinc-900 | Task Title |
| Body | 14px | 400 | zinc-600 | Description |
| Caption | 12px | 400 | zinc-500 | Labels |
| Tag | 10px | 500 | varies | Badge |
| Counter | 10px | 600 | zinc-500 | Count |

---

## 2. Cores

### Paleta Principal
```css
/* Cores do tema */
--color-primary: #6366f1;      /* Indigo-500 */
--color-primary-hover: #4f46e5; /* Indigo-600 */
--color-success: #10b981;      /* Emerald-500 */
--color-warning: #f59e0b;      /* Amber-500 */
--color-danger: #f43f5e;       /* Rose-500 */
--color-info: #3b82f6;         /* Blue-500 */
```

### Cores de Prioridade
| Priority | Color | Tailwind Classes |
|----------|-------|------------------|
| Urgent | Rose | `text-rose-500`, `bg-rose-50`, `border-rose-100` |
| High | Amber | `text-amber-500`, `bg-amber-50`, `border-amber-100` |
| Medium | Blue | `text-blue-500`, `bg-blue-50`, `border-blue-100` |
| Low | Emerald | `text-emerald-500`, `bg-emerald-50`, `border-emerald-100` |

### Cores de Status
| Status | Color | Tailwind Classes |
|--------|-------|------------------|
| TODO | Zinc | `bg-zinc-100`, `text-zinc-500` |
| IN_PROGRESS | Blue | `bg-blue-50`, `text-blue-600` |
| TESTING | Amber | `bg-amber-50`, `text-amber-600` |
| FIXING | Rose | `bg-rose-50`, `text-rose-600` |
| DONE | Emerald | `bg-emerald-50`, `text-emerald-600` |
| DEPLOYED | Purple | `bg-purple-50`, `text-purple-600` |

### Cores de Tag (Categorias)
Cada tag usa uma cor específica:
```css
/* Backend */
.bg-backend { background-color: #f3f4f6; color: #4b5563; }

/* Frontend */
.bg-frontend { background-color: #e0e7ff; color: #4f46e5; }

/* Auth */
.bg-auth { background-color: #fef3c7; color: #d97706; }

/* Design */
.bg-design { background-color: #fce7f3; color: #db2777; }

/* API */
.bg-api { background-color: #dbeafe; color: #2563eb; }

/* QA */
.bg-qa { background-color: #ede9fe; color: #7c3aed; }

/* DevOps */
.bg-devops { background-color: #d1fae5; color: #059669; }

/* Docs */
.bg-docs { background-color: #f1f5f9; color: #64748b; }

/* Bug */
.bg-bug { background-color: #fee2e2; color: #dc2626; }
```

---

## 3. Layout

### Estrutura Principal
```
┌─────────────────────────────────────┐
│             HEADER                   │  h-14 (56px)
├──────┬──────────────────────────────┤
│      │                              │
│SIDE  │        MAIN CONTENT           │
│BAR   │                              │
│w-64  │      overflow-y-auto          │
│      │                              │
│      │                              │
│      │                              │
│      │                              │
│      │                              │
│      │                              │
└──────┴──────────────────────────────┘
```

### Sidebar
- **Largura:** `w-full md:w-64`
- **Fundo:** `bg-zinc-50/50`
- **Borda:** `border-r border-zinc-200`
- **Itens:** `hover:bg-zinc-100`, `text-zinc-600 hover:text-zinc-900`

### Header
- **Altura:** `h-14` (56px)
- **Fundo:** `bg-white`
- **Borda:** `border-b border-zinc-200`

### Kanban Board
- **Colunas:** `w-72 md:w-80` (288px - 320px)
- **Gap:** `gap-5`
- **Scroll:** Horizontal no container, vertical nas colunas

---

## 4. Componentes

### 4.1 Botões

**Primary Button**
```jsx
<button className="
    bg-zinc-900 hover:bg-zinc-800
    text-white
    text-xs font-medium
    px-3 py-1.5
    rounded-md
    shadow-sm
    transition-all
">
    New Task
</button>
```

**Secondary Button**
```jsx
<button className="
    flex items-center gap-1.5
    bg-white hover:bg-zinc-50
    border border-zinc-200
    text-zinc-600 hover:text-zinc-900
    text-xs font-medium
    px-3 py-1.5
    rounded-md
    shadow-sm
    transition-all
">
    <Icon />
    Label
</button>
```

**Icon Button**
```jsx
<button className="
    p-1.5
    text-zinc-400 hover:text-zinc-600
    hover:bg-zinc-100
    rounded-md
    transition-colors
">
    <IconifyIcon icon="solar:add-linear" width={16} />
</button>
```

### 4.2 Cards (Task Card)

```jsx
<div className="
    group
    bg-white
    border border-zinc-200
    rounded-lg
    p-3
    shadow-sm
    hover:border-zinc-300
    hover:shadow-md
    transition-all
    cursor-pointer
">
    {/* Header: Tags */}
    <div className="flex items-start justify-between mb-2">
        <span className="bg-zinc-100 text-zinc-600 text-[10px] font-medium px-2 py-0.5 rounded-full border border-zinc-200/50">
            Backend
        </span>
        <button className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-zinc-600 transition-opacity">
            <iconify-icon icon="solar:menu-dots-linear" width={16} />
        </button>
    </div>

    {/* Title */}
    <h4 className="text-sm font-medium text-zinc-900 mb-2 leading-tight">
        Task Title
    </h4>

    {/* Footer: Metrics & Assignees */}
    <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-50">
        <div className="flex items-center gap-2">
            {/* Subtasks */}
            <div className="flex items-center gap-1 text-zinc-400">
                <iconify-icon icon="solar:list-check-linear" width={14} />
                <span className="text-xs">2/4</span>
            </div>
            {/* Priority */}
            <div className="flex items-center gap-1 text-rose-500" title="Urgent">
                <iconify-icon icon="solar:flag-bold" width={14} />
            </div>
        </div>
        {/* Avatar */}
        <div className="w-5 h-5 rounded-full bg-zinc-100 border border-white flex items-center justify-center text-[9px] font-bold text-zinc-500">
            JD
        </div>
    </div>
</div>
```

### 4.3 Tags/Badges

```jsx
<span className="text-[10px] font-medium px-2 py-0.5 rounded-full border">
    Label
</span>
```

Variações:
```jsx
/* Default */
className="bg-zinc-100 text-zinc-600 border border-zinc-200/50"

/* Indigo */
className="bg-indigo-50 text-indigo-600 border border-indigo-100"

/* Amber */
className="bg-amber-50 text-amber-600 border border-amber-100"

/* Emerald */
className="bg-emerald-50 text-emerald-600 border border-emerald-100"

/* Rose */
className="bg-rose-50 text-rose-600 border border-rose-100"

/* Purple */
className="bg-purple-50 text-purple-600 border border-purple-100"
```

### 4.4 Avatars

**Single Avatar**
```jsx
<div className="
    w-7 h-7
    rounded-full
    bg-zinc-100
    border border-white
    flex items-center justify-center
    text-[10px] font-medium
    text-zinc-600
    ring-1 ring-zinc-100
">
    JD
</div>
```

**Avatar Group**
```jsx
<div className="flex -space-x-2">
    <div className="w-7 h-7 rounded-full bg-zinc-100 border border-white ...">AM</div>
    <div className="w-7 h-7 rounded-full bg-indigo-100 border border-white ...">SK</div>
    <div className="w-7 h-7 rounded-full bg-emerald-100 border border-white ...">MR</div>
</div>
```

### 4.5 Progress Bar (Subtasks)
```jsx
<div className="w-full h-1 bg-zinc-100 rounded-full mb-3 overflow-hidden">
    <div className="h-full bg-blue-500 w-2/3"></div>
</div>
```

### 4.6 Column Header
```jsx
<div className="flex items-center justify-between mb-3 px-1">
    <div className="flex items-center gap-2">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
            Todo
        </h3>
        <span className="bg-zinc-100 text-zinc-500 text-[10px] font-semibold px-1.5 py-0.5 rounded-full border border-zinc-200">
            3
        </span>
    </div>
    <button className="text-zinc-400 hover:text-zinc-600">
        <iconify-icon icon="solar:add-linear" width={16} />
    </button>
</div>
```

### 4.7 Search Input
```jsx
<div className="relative group">
    <iconify-icon icon="solar:magnifer-linear" className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" width={16} />
    <input 
        type="text" 
        placeholder="Search tasks..."
        className="
            h-8 pl-8 pr-3
            text-sm
            bg-zinc-50
            border border-zinc-200
            rounded-md
            focus:outline-none
            focus:ring-2 focus:ring-indigo-500/10
            focus:border-indigo-500
            w-48 lg:w-64
            transition-all
            placeholder:text-zinc-400
        "
    />
</div>
```

### 4.8 Filter Pills
```jsx
<button className="
    flex items-center gap-1
    text-xs
    text-zinc-600
    bg-white
    border border-zinc-200
    px-2 py-1
    rounded-md
    shadow-sm
    whitespace-nowrap
">
    Assignee: <span className="font-medium text-zinc-900">Me</span>
    <iconify-icon icon="solar:close-circle-linear" className="ml-1 text-zinc-400 hover:text-zinc-600" width={12} />
</button>
```

### 4.9 Empty State
```jsx
<div className="text-center">
    <div className="
        w-12 h-12
        bg-zinc-100
        rounded-full
        flex items-center justify-center
        mx-auto mb-2
        text-zinc-300
    ">
        <iconify-icon icon="solar:check-circle-linear" width={24} />
    </div>
    <p className="text-xs text-zinc-400">No active bugs</p>
</div>
```

### 4.10 Modal
```jsx
<div className="
    fixed inset-0
    bg-black/50
    flex items-center justify-center
    z-50
">
    <div className="
        bg-white
        rounded-lg
        shadow-xl
        w-full max-w-md
        p-6
    ">
        {/* Content */}
    </div>
</div>
```

---

## 5. Ícones

### Biblioteca
- **Iconify Icon:** `iconify-icon`
- **Coleção:** Solar (solar:*)
- **CDN:** https://code.iconify.design/iconify-icon/1.0.7/

### Ícones Mais Usados
| Icon | Name | Usage |
|------|------|-------|
| `solar:widget-linear` | Dashboard | Nav item |
| `solar:folder-with-files-linear` | Projects | Nav item |
| `solar:checklist-minimalistic-linear` | My Tasks | Nav item |
| `solar:chart-square-linear` | Reports | Nav item |
| `solar:bug-linear` | Testing | Nav item |
| `solar:add-linear` | Add | Button |
| `solar:add-square-linear` | New Task | Header action |
| `solar:kanban-linear` | Kanban View | View toggle |
| `solar:list-linear` | List View | View toggle |
| `solar:magnifer-linear` | Search | Search input |
| `solar:filter-linear` | Filter | Filter button |
| `solar:flag-bold` | Priority Flag | Task card |
| `solar:list-check-linear` | Subtasks | Task card |
| `solar:chat-line-linear` | Comments | Task card |
| `solar:paperclip-linear` | Attachments | Task card |
| `solar:menu-dots-linear` | More options | Task card |
| `solar:close-circle-linear` | Remove filter | Filter pill |
| `solar:settings-linear` | Settings | User menu |
| `solar:check-circle-linear` | Empty state | Empty state |
| `solar:add-circle-linear` | Add assignee | Avatar group |

---

## 6. Espaçamentos

### Margens e Paddings
```css
/* Dentro de cards */
p-3         /* 12px */
py-2        /* 8px */
px-3 py-2   /* 12px 8px */

/* Entre elementos */
gap-2       /* 8px */
gap-3       /* 12px */
gap-4       /* 16px */
gap-5       /* 20px */

/* Colunas Kanban */
mb-3        /* 12px - Column header */
space-y-3   /* 12px - Cards */
pb-2        /* 8px - Scroll safety */
```

---

## 7. States e Transições

### Hover
```css
/* Cards */
hover:border-zinc-300
hover:shadow-md

/* Botões */
hover:bg-zinc-800  /* Primary */
hover:bg-zinc-50   /* Secondary */
hover:text-zinc-900
hover:bg-zinc-100  /* Icon buttons */

/* Links de navegação */
hover:bg-zinc-100
hover:text-zinc-900
```

### Transições
```css
transition-all     /* Usar em interactive elements */
transition-colors  /* Cores apenas */
transition-opacity /* Opacidade */
```

### Focus
```css
focus:outline-none
focus:ring-2 focus:ring-indigo-500/10
focus:border-indigo-500
```

---

## 8. Responsividade

### Breakpoints
```css
/* Mobile first */
flex-col          /* Mobile */
md:flex-row       /* Tablet+ */
md:w-64           /* Sidebar on desktop */
hidden md:flex    /* Show on desktop only */
hidden sm:flex    /* Show on tablet+ */
```

### Mobile Considerations
- **FAB Button:** Fixed bottom-right para criar tarefas
- **Sidebar:** Collapsible ou bottom nav
- **Kanban:** Horizontal scroll container
- **Touch:** Minimum touch target 44px

---

## 9. CSS Utilities

### Scrollbar Hide
```css
.no-scrollbar::-webkit-scrollbar {
    display: none;
}
.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
```

### Text Truncate
```css
.truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
```

### Selection Color
```css
.selection:bg-indigo-100
.selection:text-indigo-700
```

---

## 10. Exemplos de Código

### Page Layout (Dashboard)
```tsx
export default function Dashboard() {
    return (
        <div className="flex h-screen bg-white">
            <Sidebar />
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Header />
                <div className="flex-1 overflow-auto p-6">
                    {/* Content */}
                </div>
            </main>
        </div>
    );
}
```

### Kanban Column
```tsx
export function KanbanColumn({ title, count, children }) {
    return (
        <div className="w-72 md:w-80 flex flex-col h-full">
            <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                    <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
                        {title}
                    </h3>
                    <span className="bg-zinc-100 text-zinc-500 text-[10px] font-semibold px-1.5 py-0.5 rounded-full border border-zinc-200">
                        {count}
                    </span>
                </div>
                <button className="text-zinc-400 hover:text-zinc-600">
                    <iconify-icon icon="solar:add-linear" width={16} />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1 space-y-3 pb-2">
                {children}
            </div>
        </div>
    );
}
```

---

## 11. Checklist de Implementação

### UI Components
- [ ] Button variants (primary, secondary, icon)
- [ ] Input fields with icons
- [ ] Select dropdowns
- [ ] Modal dialogs
- [ ] Card component
- [ ] Avatar component
- [ ] Badge/Tag component
- [ ] Progress bar
- [ ] Empty state component
- [ ] Toast notifications

### Kanban Board
- [ ] Column component
- [ ] Task Card component
- [ ] Drag and drop
- [ ] Horizontal scroll
- [ ] Vertical scroll per column
- [ ] Column counter
- [ ] Add task button per column

### Navigation
- [ ] Sidebar with icons
- [ ] Active project list
- [ ] User profile section
- [ ] Header with search
- [ ] Filter bar
- [ ] View toggle (Kanban/List)

---

## 12. Referências

- **Tailwind CSS:** https://tailwindcss.com
- **Tailwind Colors:** https://tailwindcss.com/docs/customizing-colors
- **Iconify Icons:** https://iconify.design
- **Solar Icons:** https://icon-sets.iconify.design/solar
- **Google Fonts Inter:** https://fonts.google.com/specimen/Inter
- **Shadcn/UI:** https://ui.shadcn.com (inspiração adicional)

---

**Última atualização:** 2026-02-11
**Versão:** 1.0
