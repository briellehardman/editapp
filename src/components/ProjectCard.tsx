import React from 'react'
import { Plus, FileVideo, Trash2, Clock } from 'lucide-react'
import { Project } from '@/store'

interface ProjectCardProps {
  project: Project
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, onDelete }) => {
  const statusColors = {
    draft: 'bg-dark-700 text-dark-200',
    uploading: 'bg-blue-500/20 text-blue-200',
    editing: 'bg-brand-500/20 text-brand-200',
    processing: 'bg-yellow-500/20 text-yellow-200',
    completed: 'bg-green-500/20 text-green-200',
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div
      className="card-hover p-lg group"
      onClick={() => onSelect(project.id)}
    >
      <div className="flex items-start justify-between mb-md">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-dark-50 mb-xs truncate">
            {project.name}
          </h3>
          <p className="text-sm text-dark-400 line-clamp-2">
            {project.description || 'No description'}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(project.id)
          }}
          className="btn-ghost p-md opacity-0 group-hover:opacity-100 transition-opacity"
          title="Delete project"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="flex items-center gap-md text-xs text-dark-400">
        <div className="flex items-center gap-xs">
          <FileVideo size={14} />
          <span>{project.videoFiles.length} video(s)</span>
        </div>
        <span className="text-dark-700">•</span>
        <div className="flex items-center gap-xs">
          <Clock size={14} />
          <span>{formatDate(project.lastModified)}</span>
        </div>
      </div>

      <div className="mt-md flex items-center justify-between">
        <span className={`badge text-xs ${statusColors[project.status]}`}>
          {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
        </span>
        <span className="text-xs text-dark-400">
          {project.targetDuration}s target
        </span>
      </div>
    </div>
  )
}

interface EmptyStateProps {
  onCreateNew: () => void
}

export const ProjectEmptyState: React.FC<EmptyStateProps> = ({ onCreateNew }) => {
  return (
    <div className="card p-3xl text-center">
      <div className="mb-lg">
        <FileVideo size={48} className="mx-auto text-dark-600 mb-lg" />
      </div>
      <h3 className="text-xl font-semibold text-dark-50 mb-sm">
        No projects yet
      </h3>
      <p className="text-dark-400 mb-2xl max-w-md">
        Create your first project to start editing. Upload your video files and let AI do the heavy lifting.
      </p>
      <button className="btn-primary" onClick={onCreateNew}>
        <Plus size={18} />
        Create New Project
      </button>
    </div>
  )
}
