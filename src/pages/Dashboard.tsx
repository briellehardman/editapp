import React, { useState } from 'react'
import { Plus, Zap } from 'lucide-react'
import { useEditingStore, Project } from '@/store'
import { Navbar } from '@/components/Navbar'
import { ProjectCard, ProjectEmptyState } from '@/components/ProjectCard'
import { ProjectSetupModal } from '@/components/ProjectSetupModal'

export const Dashboard: React.FC<{
  onNavigate: (page: string, projectId?: string) => void
}> = ({ onNavigate }) => {
  const { projects, addProject, deleteProject } = useEditingStore()
  const [showSetupModal, setShowSetupModal] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const projectsArray = Array.from(projects.values()).sort(
    (a, b) => b.lastModified - a.lastModified
  )

  const handleCreateProject = (projectData: Omit<Project, 'id' | 'uploadedAt' | 'lastModified'>) => {
    const newProject: Project = {
      ...projectData,
      id: `project_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
      uploadedAt: Date.now(),
      lastModified: Date.now(),
    }
    addProject(newProject)
    setShowSetupModal(false)
    onNavigate('project-setup', newProject.id)
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar onSettingsClick={() => setShowSettings(true)} />

      <main className="pt-24 pb-12 px-lg">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-3xl">
            <h1 className="text-4xl font-semibold text-dark-50 mb-md">
              Welcome back
            </h1>
            <p className="text-dark-400 max-w-2xl">
              Transform your raw video footage into polished, engaging content. Upload your files and let AI handle the editing.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="mb-3xl">
            <button
              onClick={() => setShowSetupModal(true)}
              className="btn-primary text-lg"
            >
              <Plus size={20} />
              New Project
            </button>
          </div>

          {/* Projects Section */}
          {projectsArray.length === 0 ? (
            <ProjectEmptyState onCreateNew={() => setShowSetupModal(true)} />
          ) : (
            <div>
              <div className="mb-lg flex items-center justify-between">
                <h2 className="text-xl font-semibold text-dark-50">
                  Recent Projects
                </h2>
                <span className="text-sm text-dark-400">
                  {projectsArray.length} project{projectsArray.length !== 1 ? 's' : ''}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
                {projectsArray.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={() => onNavigate('editing-workspace', project.id)}
                    onDelete={() => deleteProject(project.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <ProjectSetupModal
        isOpen={showSetupModal}
        onClose={() => setShowSetupModal(false)}
        onProjectCreate={handleCreateProject}
      />

      {/* Settings Modal Placeholder */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-lg">
          <div className="bg-dark-900 rounded-xl border border-dark-800 p-2xl max-w-md w-full">
            <h2 className="text-2xl font-semibold text-dark-50 mb-lg">Settings</h2>
            <p className="text-dark-400 mb-2xl">
              Settings will be implemented in Phase 2. For now, you can configure basic preferences.
            </p>
            <button
              onClick={() => setShowSettings(false)}
              className="btn-primary w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
