import { create } from 'zustand'

export interface Project {
  id: string
  name: string
  description: string
  contentType: 'talking-to-camera' | 'food-review' | 'sponsored' | 'ugc' | 'product-demo' | 'lifestyle' | 'custom'
  videoFormat: '9:16' | '1:1' | '16:9'
  targetDuration: number
  uploadedAt: number
  lastModified: number
  status: 'draft' | 'editing' | 'processing' | 'completed'
  videoFiles: string[]
}

export interface EditingState {
  currentProjectId: string | null
  projects: Map<string, Project>
  setCurrentProject: (projectId: string | null) => void
  addProject: (project: Project) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  getProject: (id: string) => Project | undefined
}

export const useEditingStore = create<EditingState>((set, get) => ({
  currentProjectId: null,
  projects: new Map(),
  
  setCurrentProject: (projectId: string | null) => set({ currentProjectId: projectId }),
  
  addProject: (project: Project) => {
    const { projects } = get()
    const newProjects = new Map(projects)
    newProjects.set(project.id, project)
    set({ projects: newProjects })
  },
  
  updateProject: (id: string, updates: Partial<Project>) => {
    const { projects } = get()
    const project = projects.get(id)
    if (project) {
      const newProjects = new Map(projects)
      newProjects.set(id, { ...project, ...updates, lastModified: Date.now() })
      set({ projects: newProjects })
    }
  },
  
  deleteProject: (id: string) => {
    const { projects } = get()
    const newProjects = new Map(projects)
    newProjects.delete(id)
    set({ projects: newProjects })
  },
  
  getProject: (id: string) => {
    return get().projects.get(id)
  },
}))
