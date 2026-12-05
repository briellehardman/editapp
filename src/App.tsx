import React, { useState } from 'react'
import { Dashboard } from './pages/Dashboard'
import { ProjectSetupPage } from './pages/ProjectSetupPage'
import { EditingWorkspace } from './pages/EditingWorkspace'

type Page = 'dashboard' | 'project-setup' | 'editing-workspace'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null)

  const handleNavigate = (page: string, projectId?: string) => {
    setCurrentPage(page as Page)
    if (projectId) {
      setCurrentProjectId(projectId)
    } else {
      setCurrentProjectId(null)
    }
  }

  return (
    <div className="bg-dark-950 min-h-screen">
      {currentPage === 'dashboard' && (
        <Dashboard onNavigate={handleNavigate} />
      )}

      {currentPage === 'project-setup' && currentProjectId && (
        <ProjectSetupPage
          projectId={currentProjectId}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === 'editing-workspace' && currentProjectId && (
        <EditingWorkspace
          projectId={currentProjectId}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  )
}
