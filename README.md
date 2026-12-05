# EditApp - AI-Powered Video Editing Platform

A professional, locally-running AI-powered video editing website designed for TikTok creators, UGC creators, influencers, and short-form content creators. Transform raw video footage into polished, engaging content with minimal manual editing.

## 🎯 Project Status

**Phase 1: Architecture & Design Foundation** ✅

This is the foundation phase. The website has:
- ✅ Professional dark-mode UI with premium design
- ✅ Dashboard with project management
- ✅ Project creation and setup workflows
- ✅ Editing workspace skeleton
- ✅ State management with Zustand
- ✅ Responsive design system
- ✅ Backend API skeleton with FastAPI

**Coming in Phase 2+:**
- 🚀 Video upload and local storage
- 🚀 Speech recognition (Faster Whisper)
- 🚀 Silence detection (Silero VAD)
- 🚀 Filler word removal
- 🚀 Caption generation
- 🚀 Video cutting and combining (FFmpeg)
- 🚀 Interactive editing timeline
- 🚀 Export functionality

## 📋 Requirements

- **Node.js** 18+ (for frontend)
- **Python** 3.10+ (for backend)
- **npm** or **pnpm** (for package management)

## 🚀 Quick Start

### 1. Install Frontend Dependencies

```bash
cd /Users/briellehardman/Documents/GitHub/portfolio-briellehardman-copy/editapp
npm install
# or
pnpm install
```

### 2. Start Frontend Development Server

```bash
npm run dev
# or
pnpm dev
```

The frontend will be available at: **http://localhost:5173**

### 3. Set Up Backend (Optional - for Phase 2+)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

The backend API will be available at: **http://localhost:8000**

## 📁 Project Structure

```
editapp/
├── frontend (React + TypeScript + Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── store.ts        # State management
│   │   ├── utils/          # Utility functions
│   │   ├── App.tsx         # Main app component
│   │   ├── main.tsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── index.html          # HTML template
│   ├── package.json        # Dependencies
│   ├── tsconfig.json       # TypeScript config
│   └── tailwind.config.ts  # Tailwind CSS config
│
├── backend (Python + FastAPI)
│   ├── main.py             # API entry point
│   └── requirements.txt    # Python dependencies
│
├── .gitignore
└── README.md
```

## 🎨 Design System

The project uses a professional dark-mode design system with:

- **Colors**: Dark gray palette (dark-900 to dark-50) with cool blue accents
- **Typography**: Inter font family with carefully tuned sizing
- **Components**: Button, Card, Input, Badge styles with Tailwind CSS
- **Animations**: Smooth transitions (200ms base duration)
- **Spacing**: Consistent 4px base unit spacing
- **Shadows**: Layered shadow system for depth

### Component Classes

Ready-to-use Tailwind classes:

```tsx
// Buttons
<button className="btn-primary">Primary Button</button>
<button className="btn-secondary">Secondary Button</button>
<button className="btn-ghost">Ghost Button</button>
<button className="btn-danger">Danger Button</button>

// Cards
<div className="card">Card content</div>
<div className="card-hover">Hoverable card</div>

// Badges
<span className="badge-primary">Badge</span>
<span className="badge-secondary">Badge</span>
<span className="badge-success">Badge</span>

// Inputs
<input className="input" placeholder="Text input" />

// Transitions
<div className="transition-smooth">Smooth transition</div>
<div className="transition-fast">Fast transition</div>
```

## 🔧 Available Scripts

### Frontend

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript
```

### Backend

```bash
python main.py       # Start development server
# Or use with uvicorn:
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## 🗂️ Pages & Routes

### Dashboard (`/`)
- View recent projects
- Create new projects
- Delete projects
- Quick access to editing workspace

### Project Setup (`/project-setup/:projectId`)
- Select content type (talking-to-camera, food review, UGC, etc.)
- Choose video format (9:16, 1:1, 16:9)
- Set target duration
- Drag-and-drop video upload (placeholder)
- Configure AI preferences

### Editing Workspace (`/editing-workspace/:projectId`)
- Large video preview (placeholder)
- Interactive timeline (placeholder)
- Transcript and caption editor (placeholder)
- Media library
- AI editing controls (placeholder)
- Export button (placeholder)

### Settings (placeholder)
- Video quality preferences
- Caption style options
- AI processing settings
- Local storage management

## 🛠️ Customization

### Modify Colors

Edit `tailwind.config.ts` to change the color palette:

```ts
colors: {
  'brand': {
    500: '#0ea5e9',  // Change this
    // ...
  }
}
```

### Add New Pages

1. Create a new component in `src/pages/`
2. Import it in `src/App.tsx`
3. Add navigation logic in the `handleNavigate` function

### Extend Components

All components use Tailwind CSS classes and are located in `src/components/`. Modify them to suit your needs.

## 📝 Development Workflow

1. **Make changes** to React components
2. **Hot reload** happens automatically (Vite)
3. **Preview** changes at http://localhost:5173
4. **Build** for production when ready: `npm run build`

## 🚨 Important Notes

- **Phase 1** is focused on the UI/UX foundation and architecture
- **No actual video processing** is implemented yet (Phase 2+)
- **Local storage** is handled by browser localStorage (Phase 2 will add backend storage)
- **AI features** are stubbed out with placeholder text (Phase 2+)
- **No watermarks** will be added to exports (future implementation)

## 🔮 Phase 2 Preview

Phase 2 will implement:
- FFmpeg integration for video processing
- Faster Whisper for speech recognition
- Silero VAD for silence detection
- Local file management
- Video upload and storage
- Real video preview and playback
- Timeline interaction
- Actual AI editing decisions

## 📚 Resources Used

- **React**: UI framework
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling
- **Zustand**: State management
- **Lucide Icons**: UI icons
- **FastAPI**: Backend API
- **Uvicorn**: ASGI server

## 🤝 Contributing

This is a personal project. Future contributions will be welcome after the initial phases are complete.

## 📄 License

MIT License - Use this code freely for personal and commercial projects.

## 🚀 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. ✅ Explore the UI
4. ⏭️ Phase 2: Implement video upload and local storage
5. ⏭️ Phase 3: Add speech recognition and silence detection
6. ⏭️ Phase 4: Implement AI editing logic
7. ⏭️ Phase 5: Add advanced editing features
8. ⏭️ Phase 6: Performance testing and optimization

---

**Questions or issues?** Check the architecture documentation or start Phase 2 when ready.
