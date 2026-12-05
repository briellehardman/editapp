# EditApp Architecture Documentation

## Overview

EditApp is a full-stack web application for AI-powered video editing. It's designed to eventually support cloud deployment with user authentication and subscription management, while starting as a locally-running application.

## Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety and better developer experience
- **Vite** - Next-generation build tool (fast HMR, optimized build)
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Zustand** - Lightweight state management
- **Framer Motion** - Animation library (ready for Phase 2+)
- **Lucide React** - Professional icon library

### Backend
- **Python 3.10+** - Language
- **FastAPI** - Modern async web framework
- **Uvicorn** - ASGI server
- **SQLite** - Local database (Phase 2+)

### AI/ML Stack (Phase 2+)
- **FFmpeg** - Video processing, cutting, combining, rendering
- **Faster Whisper** - Speech recognition with word-level timestamps
- **Silero VAD** - Voice activity detection (silence/speech)
- **Ollama + Local LLM** - Intelligent transcript analysis
- **OpenCV** - Visual analysis (future)

## Project Structure

```
editapp/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx              # Top navigation
│   │   ├── ProjectCard.tsx         # Project list item
│   │   └── ProjectSetupModal.tsx   # Project creation modal
│   ├── pages/
│   │   ├── Dashboard.tsx           # Main dashboard
│   │   ├── ProjectSetupPage.tsx    # Upload and config
│   │   └── EditingWorkspace.tsx    # Main editor
│   ├── utils/
│   │   └── api.ts                  # API client utilities
│   ├── store.ts                    # Zustand state management
│   ├── App.tsx                     # Root component
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Global styles
├── backend/
│   ├── main.py                     # FastAPI app
│   └── requirements.txt            # Python dependencies
├── index.html                      # HTML template
├── package.json                    # NPM dependencies
├── tsconfig.json                   # TypeScript config
├── tailwind.config.ts              # Tailwind CSS config
├── postcss.config.js               # PostCSS config
├── vite.config.ts                  # Vite config
└── README.md                       # Quick start guide
```

## State Management (Zustand)

The application uses Zustand for global state management. Located in `src/store.ts`:

```typescript
interface Project {
  id: string
  name: string
  description: string
  contentType: 'talking-to-camera' | 'food-review' | ...
  videoFormat: '9:16' | '1:1' | '16:9'
  targetDuration: number
  uploadedAt: number
  lastModified: number
  status: 'draft' | 'editing' | 'processing' | 'completed'
  videoFiles: string[]
}

interface EditingState {
  currentProjectId: string | null
  projects: Map<string, Project>
  setCurrentProject: (projectId: string | null) => void
  addProject: (project: Project) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  getProject: (id: string) => Project | undefined
}
```

Usage in components:
```tsx
const { projects, addProject } = useEditingStore()
```

## Component Architecture

### Page Components (Routing)
- **Dashboard.tsx** - Lists projects, creates new ones
- **ProjectSetupPage.tsx** - Video upload and project configuration
- **EditingWorkspace.tsx** - Main editing interface

### UI Components
- **Navbar.tsx** - Navigation and user menu
- **ProjectCard.tsx** - Project preview card
- **ProjectSetupModal.tsx** - Multi-step project creation

## API Structure

Backend endpoints (Phase 2+):

```
GET    /                          - Health check
GET    /health                    - Detailed health
POST   /projects                  - Create project
GET    /projects/{id}             - Get project
POST   /projects/{id}/upload      - Upload video
POST   /projects/{id}/edit        - Start AI editing
POST   /projects/{id}/export      - Export video
```

CORS is configured to allow requests from:
- `http://localhost:5173` (Vite dev server)
- `http://localhost:3000` (alternative dev port)

## Styling System

### Tailwind Configuration
Located in `tailwind.config.ts`, includes:

**Colors:**
- `dark-50` to `dark-950` - Gray palette
- `brand-50` to `brand-900` - Accent color (cyan/blue)

**Component Utilities:**
- `.btn-*` - Button styles
- `.card` - Card container
- `.input` - Input fields
- `.badge-*` - Badge styles
- `.transition-smooth` - Smooth animations

**Spacing:**
- `xs` = 4px
- `sm` = 8px
- `md` = 12px
- `lg` = 16px
- `xl` = 24px
- `2xl` = 32px
- `3xl` = 48px

## Development Workflow

### Frontend Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start dev server:**
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:5173` with hot module replacement

3. **Build for production:**
   ```bash
   npm run build
   ```
   Creates optimized bundle in `dist/`

### Backend Development

1. **Create virtual environment:**
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start dev server:**
   ```bash
   python main.py
   ```
   Or with auto-reload:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

## Phase Implementation Plan

### Phase 1: Architecture & Design Foundation ✅
- Project structure and tooling setup
- Design system and component library
- Page layouts and navigation
- State management setup
- UI mockups for all major pages

### Phase 2: Video Upload & Local Storage
- Drag-and-drop file upload
- Local file system management
- Video preview and playback
- Project persistence (SQLite backend)
- Video format detection

### Phase 3: Speech Recognition & Detection
- Faster Whisper integration
- Real-time speech recognition
- Word-level timestamp generation
- Silero VAD for silence/speech detection
- Filler word detection (using transcript analysis)
- Transcript display and editing

### Phase 4: Intelligent Editing
- Take detection and selection algorithm
- Mistake/stutter identification
- Context-aware silence removal
- Automatic video cutting with FFmpeg
- Repeated content detection
- Hook identification

### Phase 5: Interactive Editing & Export
- Interactive timeline controls
- Manual clip rearrangement
- Undo/redo functionality
- Caption generation and styling
- Multiple format export (9:16, 1:1, 16:9)
- Quality settings (1080p, 4K)
- Preview before export

### Phase 6: Polish & Optimization
- Performance optimization
- Video quality preservation
- Testing and bug fixes
- User feedback implementation
- Documentation

## Database Schema (Phase 2+)

```sql
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  content_type TEXT,
  video_format TEXT,
  target_duration INTEGER,
  status TEXT,
  created_at TIMESTAMP,
  modified_at TIMESTAMP
);

CREATE TABLE video_files (
  id TEXT PRIMARY KEY,
  project_id TEXT,
  filename TEXT,
  file_path TEXT,
  file_size INTEGER,
  duration REAL,
  format TEXT,
  resolution TEXT,
  uploaded_at TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

CREATE TABLE edits (
  id TEXT PRIMARY KEY,
  project_id TEXT,
  original_duration REAL,
  final_duration REAL,
  cuts TEXT,  -- JSON array of cut segments
  created_at TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

CREATE TABLE captions (
  id TEXT PRIMARY KEY,
  project_id TEXT,
  text TEXT,
  start_time REAL,
  end_time REAL,
  style TEXT,
  position TEXT,
  created_at TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id)
);
```

## Security Considerations (Future)

- File upload validation (video format, size limits)
- Local-only operation (no data sent to external services initially)
- Authentication and authorization (Phase with cloud support)
- Input sanitization (SQL injection prevention)
- API rate limiting (when cloud-deployed)

## Performance Optimization (Future)

- Lazy load components with React.lazy()
- Code splitting by page
- Image and video optimization
- Efficient state updates (Zustand)
- Memoization for expensive operations
- Web Workers for heavy computation (FFmpeg processing)

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers supported

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus management

## Configuration & Environment

Create `.env.local` for environment variables:

```env
VITE_API_URL=http://localhost:8000
```

The API client in `src/utils/api.ts` reads this variable.

## Deployment (Future)

- **Frontend**: Vercel, Netlify, or static hosting
- **Backend**: Heroku, Railway, AWS, or VPS
- **Database**: PostgreSQL (cloud), SQLite (local)
- **Storage**: S3, Cloudflare R2, or local filesystem

## Troubleshooting

**Port already in use:**
```bash
# Change Vite port
npm run dev -- --port 5174

# Change backend port
python main.py --port 8001
```

**Node modules issues:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors:**
```bash
npm run type-check
```

## Contributing Guidelines

1. Use TypeScript for all new code
2. Follow existing code style
3. Keep components small and focused
4. Write comments for complex logic
5. Test changes before committing
6. Update documentation as needed

## Resources & References

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vite Guide](https://vitejs.dev/guide)
- [Tailwind CSS](https://tailwindcss.com)
- [FastAPI Docs](https://fastapi.tiangolo.com)
- [Zustand Docs](https://github.com/pmndrs/zustand)

---

For questions or clarification, refer to the README.md or consult the Phase implementation plan.
