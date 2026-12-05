# Getting Started with EditApp

Welcome to EditApp! This guide will walk you through setting up and exploring the Phase 1 foundation.

## 🎯 What's Included in Phase 1

✅ **Professional UI/UX**
- Dark-mode editing workspace with premium design
- Smooth animations and transitions
- Responsive layouts for desktop and tablet
- Professional icons and typography

✅ **Project Management**
- Dashboard to view and manage projects
- Multi-step project creation workflow
- Project preview cards
- Project status tracking

✅ **Architecture & Foundation**
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS design system
- Zustand state management
- FastAPI backend skeleton
- Fully documented codebase

## 📦 Prerequisites

Before starting, make sure you have:

1. **Node.js** 18 or higher
   - Download from https://nodejs.org/
   - Verify: `node --version`

2. **npm** (comes with Node.js)
   - Verify: `npm --version`

3. **Python** 3.10 or higher (for backend, optional for Phase 1)
   - Download from https://www.python.org/
   - Verify: `python3 --version`

## 🚀 Installation & Setup

### Step 1: Navigate to the Project

```bash
cd /Users/briellehardman/Documents/GitHub/portfolio-briellehardman-copy/editapp
```

### Step 2: Install Frontend Dependencies

This installs all React, TypeScript, and UI dependencies:

```bash
npm install
```

**What gets installed:**
- React 18
- TypeScript
- Vite (build tool)
- Tailwind CSS
- Zustand (state management)
- Lucide React (icons)
- Framer Motion (ready for animations in Phase 2)

**Installation time:** ~2-3 minutes (depending on internet speed)

### Step 3: Start the Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Press h + enter to show help
```

### Step 4: Open in Browser

Visit **http://localhost:5173** in your web browser.

## 🎮 Exploring the Interface

### Dashboard
When you first open the app:

1. You'll see the **Dashboard** page
2. Click **"New Project"** to create your first project
3. This opens the **Project Setup Modal** with a 3-step workflow

### Project Setup Modal
**Step 1 - Project Details:**
- Enter a project name (required)
- Add a description (optional)
- Click "Next" to continue

**Step 2 - Content Type:**
- Choose how your content will be edited
- Options: Talking to Camera, Food Review, UGC, Sponsored, etc.
- Each type optimizes AI editing differently (Phase 2+)
- Click "Next" to continue

**Step 3 - Configuration:**
- Choose video format: 9:16 (Mobile), 1:1 (Square), 16:9 (Landscape)
- Set target duration: 10-300 seconds (default 30)
- Click "Create & Upload Files" to continue

### Project Setup Page
After creating a project:

1. You'll see the **Project Setup Page**
2. Drag and drop video files (placeholder for Phase 2)
3. The page shows your selected format and duration
4. Click "Start Editing" to enter the workspace (requires files in Phase 2)
5. Click "Back" to return to dashboard

### Editing Workspace
The main editing interface:

**Left Panel:**
- Media library (shows uploaded videos)
- AI Controls (placeholder for Phase 2)

**Center:**
- Large video preview (placeholder for Phase 2)
- Interactive timeline (placeholder for Phase 2)

**Right Panel:**
- Transcript and captions (placeholder for Phase 2)
- Caption style options (placeholder for Phase 2)

**Top Bar:**
- Project navigation
- Preview button
- Export button (Phase 2)

## 🛠️ Development Commands

### Run Development Server
```bash
npm run dev
```
Starts Vite dev server with hot reload at http://localhost:5173

### Build for Production
```bash
npm run build
```
Creates optimized bundle in `dist/` folder

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally to test

### Type Checking
```bash
npm run type-check
```
Checks TypeScript types (runs before build)

### Linting
```bash
npm run lint
```
Checks code style and quality issues

## 📚 Project Structure

### React Components

**Pages** (in `src/pages/`):
- `Dashboard.tsx` - Main page with projects list
- `ProjectSetupPage.tsx` - Video upload and configuration
- `EditingWorkspace.tsx` - Main editing interface

**Components** (in `src/components/`):
- `Navbar.tsx` - Top navigation bar
- `ProjectCard.tsx` - Project preview in grid
- `ProjectSetupModal.tsx` - Multi-step project creation

**Core Files** (in `src/`):
- `App.tsx` - Main app component with routing
- `store.ts` - Zustand state management
- `main.tsx` - React entry point
- `index.css` - Global styles

**Utilities** (in `src/utils/`):
- `api.ts` - API client for backend communication

### Styling

All styles use **Tailwind CSS** with custom configuration:
- Color palette in `tailwind.config.ts`
- Custom component classes in `src/index.css`
- Ready-to-use button, card, input, badge styles

### Configuration Files

- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `vite.config.ts` - Build tool configuration
- `tailwind.config.ts` - Tailwind CSS customization
- `postcss.config.js` - CSS processing

## 🎨 Customizing the Design

### Change Colors

Edit `tailwind.config.ts`:

```ts
colors: {
  'brand': {
    500: '#0ea5e9',  // Change to your color
    // ...
  }
}
```

Then use it in components:
```tsx
<button className="bg-brand-500">My Button</button>
```

### Modify Typography

Edit `tailwind.config.ts` under `fontFamily` or `fontSize`:

```ts
fontSize: {
  'base': ['16px', '24px'],  // Increase size
}
```

### Add New Tailwind Classes

Add to `src/index.css`:

```css
@layer components {
  .my-custom-class {
    @apply bg-dark-900 p-lg rounded-lg;
  }
}
```

### Modify Component Styles

Each component imports only what it needs. Edit components in `src/components/` and `src/pages/`.

## 🔄 State Management with Zustand

### Reading State

```tsx
import { useEditingStore } from '@/store'

function MyComponent() {
  const { projects } = useEditingStore()
  return <div>{projects.size} projects</div>
}
```

### Updating State

```tsx
import { useEditingStore } from '@/store'

function MyComponent() {
  const { addProject } = useEditingStore()
  
  const handleCreate = () => {
    addProject({
      id: 'unique-id',
      name: 'My Project',
      // ... other fields
    })
  }
  
  return <button onClick={handleCreate}>Create</button>
}
```

### Available Actions

```ts
useEditingStore()
  .setCurrentProject(projectId)       // Set active project
  .addProject(project)                // Add new project
  .updateProject(id, updates)         // Update project
  .deleteProject(id)                  // Delete project
  .getProject(id)                     // Get project by ID
```

## 🔌 Backend (Optional for Phase 1)

The backend is optional for now. When you need it for Phase 2+:

### Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start server
python main.py
```

Backend runs at: **http://localhost:8000**

CORS is configured to accept requests from the frontend.

## ❓ Troubleshooting

### "npm: command not found"
Node.js isn't installed. Download from https://nodejs.org/

### "Port 5173 already in use"
Another app is using the port. Either:
- Close the other app
- Use a different port: `npm run dev -- --port 5174`

### Blank page or errors in console
- Clear browser cache: Ctrl+Shift+Delete
- Restart dev server: Stop (Ctrl+C) and run `npm run dev` again
- Delete `node_modules`: `rm -rf node_modules` then `npm install`

### TypeScript errors
Run type checking:
```bash
npm run type-check
```

## 📖 Documentation Files

- **README.md** - Quick start and overview
- **ARCHITECTURE.md** - Detailed technical architecture
- **GETTING_STARTED.md** - This file

## 🚀 Next Steps

### Explore the Code
1. Open `src/pages/Dashboard.tsx` to see the main page
2. Look at `src/components/ProjectCard.tsx` to understand component structure
3. Check `src/store.ts` to see state management
4. Review `tailwind.config.ts` to understand the design system

### Try Customizing
1. Change the brand color in `tailwind.config.ts`
2. Modify the dashboard header text in `Dashboard.tsx`
3. Add a new button style in `src/index.css`

### Prepare for Phase 2
- Review the Phase 2 requirements in README.md
- Think about video upload UX
- Consider file storage strategy

## 💡 Tips

**Hot Reload:**
Save any file and the browser updates instantly. No manual refresh needed.

**TypeScript Errors:**
If you see red squiggles, hover over them for detailed error messages. This helps catch bugs before runtime.

**Component Reusability:**
When adding features, try to create reusable components in `src/components/` rather than duplicate code.

**Styling:**
Use Tailwind classes when possible. Only use custom CSS for truly unique styles.

## 📞 Getting Help

If you encounter issues:

1. **Check the terminal output** - error messages are usually helpful
2. **Review documentation files** - README.md and ARCHITECTURE.md
3. **Look at similar components** - explore existing code for patterns
4. **Check TypeScript errors** - type checking catches many issues

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Zustand Docs](https://github.com/pmndrs/zustand)

---

**Ready to start?** Run `npm install && npm run dev` and visit http://localhost:5173 !

Questions? Check ARCHITECTURE.md for more technical details.
