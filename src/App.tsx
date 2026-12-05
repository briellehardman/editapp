import { useState, useEffect } from 'react'
import { Dashboard } from './pages/Dashboard'
import { ProjectSetupPage } from './pages/ProjectSetupPage'
import { EditingWorkspace } from './pages/EditingWorkspace'

type Page = 'dashboard' | 'project-setup' | 'editing-workspace'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null)
  const [appLoaded, setAppLoaded] = useState(false)

  useEffect(() => {
    console.log('EditApp loaded successfully')
    console.log('Base path:', import.meta.env.BASE_URL)
    console.log('Current URL:', window.location.href)
    setAppLoaded(true)
  }, [])

  const handleNavigate = (page: string, projectId?: string) => {
    setCurrentPage(page as Page)
    if (projectId) {
      setCurrentProjectId(projectId)
    } else {
      setCurrentProjectId(null)
    }
  }

  if (!appLoaded) {
    return (
      <div className="bg-dark-950 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block mb-lg">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-2xl">E</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-dark-50 mb-sm">EditApp</h1>
          <p className="text-dark-400">Loading...</p>
        </div>
      </div>
    )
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
