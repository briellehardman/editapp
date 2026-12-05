import React, { useState } from 'react'
import { ArrowLeft, Upload, FileVideo, Play, Trash2, ChevronRight } from 'lucide-react'
import { useEditingStore, Project } from '@/store'

interface ProjectSetupPageProps {
  projectId: string
  onNavigate: (page: string, projectId?: string) => void
}

export const ProjectSetupPage: React.FC<ProjectSetupPageProps> = ({ projectId, onNavigate }) => {
  const { getProject, updateProject } = useEditingStore()
  const project = getProject(projectId)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)

  if (!project) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-dark-50 mb-md">Project not found</h1>
          <button
            onClick={() => onNavigate('dashboard')}
            className="btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files).filter((file) =>
      ['video/mp4', 'video/quicktime', 'video/x-msvideo'].includes(file.type)
    )
    setUploadedFiles((prev) => [...prev, ...files])
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setUploadedFiles((prev) => [...prev, ...files])
    }
  }

  const handleRemoveFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleStartEditing = () => {
    if (uploadedFiles.length > 0) {
      updateProject(projectId, {
        videoFiles: uploadedFiles.map((f) => f.name),
        status: 'editing',
      })
      onNavigate('editing-workspace', projectId)
    }
  }

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Header */}
      <div className="bg-dark-900 border-b border-dark-800 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-lg py-lg flex items-center justify-between">
          <div className="flex items-center gap-lg">
            <button
              onClick={() => onNavigate('dashboard')}
              className="btn-ghost p-md"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-semibold text-dark-50">{project.name}</h1>
              <p className="text-sm text-dark-400">{project.description}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-dark-400">Content Type</div>
            <div className="text-dark-50 font-medium capitalize">
              {project.contentType.replace(/-/g, ' ')}
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-lg py-2xl">
        {/* Upload Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`card border-2 border-dashed p-3xl text-center transition-smooth mb-2xl ${
            isDragging
              ? 'border-brand-500 bg-brand-500/5'
              : 'border-dark-700 hover:border-dark-600'
          }`}
        >
          <Upload size={48} className="mx-auto text-dark-500 mb-lg" />
          <h2 className="text-2xl font-semibold text-dark-50 mb-sm">
            Upload your video files
          </h2>
          <p className="text-dark-400 mb-lg max-w-md mx-auto">
            Drag and drop MP4, MOV, or AVI files here, or click below to browse
          </p>
          <label className="inline-block">
            <input
              type="file"
              multiple
              accept="video/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <span className="btn-primary cursor-pointer">
              <FileVideo size={18} />
              Choose Files
            </span>
          </label>
        </div>

        {/* Uploaded Files List */}
        {uploadedFiles.length > 0 && (
          <div className="mb-2xl">
            <h3 className="text-lg font-semibold text-dark-50 mb-lg">
              Uploaded Files ({uploadedFiles.length})
            </h3>
            <div className="space-y-md">
              {uploadedFiles.map((file, index) => (
                <div
                  key={index}
                  className="card p-lg flex items-center justify-between hover:bg-dark-800 transition-smooth"
                >
                  <div className="flex items-center gap-lg flex-1">
                    <FileVideo size={24} className="text-brand-400" />
                    <div className="flex-1">
                      <p className="text-dark-50 font-medium truncate">{file.name}</p>
                      <p className="text-sm text-dark-400">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveFile(index)}
                    className="btn-ghost p-md"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg mb-2xl">
          <div className="card p-lg">
            <h4 className="text-sm font-semibold text-dark-200 mb-md uppercase tracking-wide">
              Video Format
            </h4>
            <p className="text-2xl font-semibold text-dark-50 mb-md">
              {project.videoFormat === '9:16' && 'Mobile (9:16)'}
              {project.videoFormat === '1:1' && 'Square (1:1)'}
              {project.videoFormat === '16:9' && 'Landscape (16:9)'}
            </p>
            <p className="text-sm text-dark-400">
              {project.videoFormat === '9:16' && 'Perfect for TikTok, Instagram Reels, YouTube Shorts'}
              {project.videoFormat === '1:1' && 'Great for Instagram Posts and Stories'}
              {project.videoFormat === '16:9' && 'Ideal for YouTube and streaming platforms'}
            </p>
          </div>

          <div className="card p-lg">
            <h4 className="text-sm font-semibold text-dark-200 mb-md uppercase tracking-wide">
              Target Duration
            </h4>
            <p className="text-2xl font-semibold text-dark-50 mb-md">
              {project.targetDuration}s
            </p>
            <p className="text-sm text-dark-400">
              AI will edit your footage to approximately this length
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-lg">
          <button
            onClick={() => onNavigate('dashboard')}
            className="btn-secondary"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <button
            onClick={handleStartEditing}
            disabled={uploadedFiles.length === 0}
            className="btn-primary ml-auto"
          >
            <Play size={18} />
            Start Editing
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Coming Soon Section */}
        <div className="mt-3xl bg-dark-900 border border-dark-800 rounded-lg p-lg">
          <h4 className="text-sm font-semibold text-dark-200 mb-md">
            💡 Phase 2 Features Coming Soon
          </h4>
          <ul className="text-sm text-dark-400 space-y-sm">
            <li>✓ Automatic silence removal and filler word detection</li>
            <li>✓ Speech recognition and caption generation</li>
            <li>✓ Intelligent take selection</li>
            <li>✓ Automatic video cutting and combining</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
