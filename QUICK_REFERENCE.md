# EditApp Quick Reference Guide

## 🚀 Quick Commands

```bash
# Install dependencies
npm install

# Start development (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Check types
npm run type-check

# Lint code
npm run lint
```

## 📁 Key Files to Know

```
src/
├── App.tsx                 # Main router & page switcher
├── store.ts                # Zustand state management
├── index.css               # Global styles & components
├── pages/
│   ├── Dashboard.tsx       # Project list page
│   ├── ProjectSetupPage.tsx # Upload & config page
│   └── EditingWorkspace.tsx # Main editor workspace
└── components/
    ├── Navbar.tsx          # Top navigation
    ├── ProjectCard.tsx     # Project preview card
    └── ProjectSetupModal.tsx # Project creation modal
```

## 🎨 Tailwind CSS Quick Classes

### Buttons
```tsx
<button className="btn-primary">Primary</button>
<button className="btn-secondary">Secondary</button>
<button className="btn-ghost">Ghost</button>
<button className="btn-danger">Danger</button>
```

### Cards & Containers
```tsx
<div className="card">Regular card</div>
<div className="card-hover">Hoverable card</div>
```

### Inputs & Forms
```tsx
<input className="input" placeholder="Text input" />
<textarea className="input">Textarea</textarea>
```

### Badges
```tsx
<span className="badge-primary">Primary</span>
<span className="badge-secondary">Secondary</span>
<span className="badge-success">Success</span>
```

### Spacing
```
xs  = 4px   (mb-xs)
sm  = 8px   (gap-sm)
md  = 12px  (p-md)
lg  = 16px  (px-lg)
xl  = 24px  (my-xl)
2xl = 32px  (p-2xl)
3xl = 48px  (mt-3xl)
```

### Colors
```
dark-50/100/200/300/400/500/600/700/800/900/950
brand-50/100/200/300/400/500/600/700/800/900
```

### Common Patterns
```tsx
// Center content
<div className="flex items-center justify-center">

// Space between items
<div className="flex items-center gap-md">

// Grid layout
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">

// Smooth transition
<div className="transition-smooth hover:bg-dark-700">

// Hover effect
<div className="card-hover">
```

## 💾 State Management

### Access State
```tsx
const { projects, currentProjectId } = useEditingStore()
```

### Update State
```tsx
const { addProject, updateProject, deleteProject } = useEditingStore()

// Add project
addProject({
  id: 'unique-id',
  name: 'Project Name',
  description: 'Description',
  contentType: 'talking-to-camera',
  videoFormat: '9:16',
  targetDuration: 30,
  uploadedAt: Date.now(),
  lastModified: Date.now(),
  status: 'draft',
  videoFiles: []
})

// Update project
updateProject('project-id', { name: 'New Name' })

// Delete project
deleteProject('project-id')
```

## 🧩 Creating New Components

### Basic Component Template
```tsx
import React from 'react'
import { SomeIcon } from 'lucide-react'

interface MyComponentProps {
  title: string
  onClick?: () => void
}

export const MyComponent: React.FC<MyComponentProps> = ({ 
  title, 
  onClick 
}) => {
  return (
    <div className="card p-lg">
      <h2 className="text-lg font-semibold text-dark-50 mb-md">
        {title}
      </h2>
      <button onClick={onClick} className="btn-primary">
        <SomeIcon size={18} />
        Action
      </button>
    </div>
  )
}
```

### Using State in Component
```tsx
import { useEditingStore } from '@/store'

export const MyComponent = () => {
  const { projects, addProject } = useEditingStore()
  
  return (
    <div>
      {projects.size} projects
    </div>
  )
}
```

## 📱 Responsive Design

```tsx
// Mobile first
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>

// Grid responsive
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  <div>Item</div>
  <div>Item</div>
  <div>Item</div>
</div>

// Hidden/visible
<div className="hidden md:block">Only on medium+</div>
<div className="md:hidden">Only on small screens</div>
```

## 🎯 Navigation Between Pages

### From Component
```tsx
interface PageProps {
  onNavigate: (page: string, projectId?: string) => void
}

export const MyPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <button onClick={() => onNavigate('dashboard')}>
      Go to Dashboard
    </button>
  )
}
```

## 🔗 Available Icons (Lucide React)

```tsx
import { 
  Plus,
  Trash2,
  FileVideo,
  Clock,
  Maximize2,
  Settings,
  Download,
  Zap,
  ArrowLeft,
  ChevronRight,
  MessageCircle,
  Upload,
  // ... many more
} from 'lucide-react'

<Plus size={18} />
```

[Full icon list](https://lucide.dev)

## 🌙 Color Usage Examples

```tsx
// Background
<div className="bg-dark-900">Dark background</div>
<div className="bg-dark-800">Slightly lighter</div>

// Text
<p className="text-dark-50">Bright text (readable)</p>
<p className="text-dark-400">Muted text (secondary)</p>

// Borders
<div className="border border-dark-700">Border</div>
<div className="border-b border-dark-800">Bottom border</div>

// Accent
<button className="bg-brand-500 hover:bg-brand-600">
  Accent button
</button>
```

## 📋 Project Interface

```tsx
interface Project {
  id: string                    // Unique ID
  name: string                  // Project name
  description: string           // Description
  contentType: 'talking-to-camera' | 'food-review' | ...
  videoFormat: '9:16' | '1:1' | '16:9'
  targetDuration: number        // Seconds
  uploadedAt: number            // Timestamp
  lastModified: number          // Timestamp
  status: 'draft' | 'editing' | 'processing' | 'completed'
  videoFiles: string[]          // File names/paths
}
```

## ⚙️ Configuration Files

### tailwind.config.ts
- Change colors here
- Modify spacing values
- Adjust breakpoints
- Add custom theme values

### tsconfig.json
- `@/` alias resolves to `src/`
- Use for clean imports: `import { Component } from '@/components/Component'`

### vite.config.ts
- Dev server port: 5173
- Proxy to backend: `/api` → `http://localhost:8000`

## 🐛 Debugging

### TypeScript Issues
```bash
npm run type-check
# Shows all type errors
```

### Check Component Renders
```tsx
export const MyComponent = () => {
  console.log('MyComponent rendered')
  return <div>Content</div>
}
```

### Browser Dev Tools
- F12 or Cmd+Option+I
- React Developer Tools extension
- Check Console, Network, Elements tabs

## 📦 Useful NPM Commands

```bash
npm install package-name     # Add dependency
npm update                    # Update all dependencies
npm outdated                  # Check outdated packages
npm run build -- --watch     # Build with watch mode
```

## 🚀 Performance Tips

1. **Use React.memo** for components that don't need frequent updates
2. **Lazy load pages** with React.lazy() (Phase 2+)
3. **Memoize callbacks** with useCallback when needed
4. **Use Zustand** for state (already optimized)
5. **Keep components small** and focused

## 📚 File Naming Conventions

```
Components: PascalCase (ProjectCard.tsx)
Utilities: camelCase (api.ts)
Interfaces: PascalCase (Project interface)
CSS classes: kebab-case (.card-hover)
Variables: camelCase (projectId)
Constants: UPPER_CASE (CONTENT_TYPES)
```

## ✨ Common Patterns

### Loading State
```tsx
const [loading, setLoading] = useState(false)

{loading && <div className="animate-spin">Loading...</div>}
```

### Conditional Rendering
```tsx
{projects.length === 0 ? (
  <ProjectEmptyState />
) : (
  <ProjectsList />
)}
```

### Form Input
```tsx
const [value, setValue] = useState('')
<input 
  className="input"
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

### Modal
```tsx
{isOpen && (
  <div className="fixed inset-0 bg-black/50 z-50">
    <div className="card">
      {/* Modal content */}
    </div>
  </div>
)}
```

---

**Save this for quick reference while developing!**

For more details, see GETTING_STARTED.md or ARCHITECTURE.md
