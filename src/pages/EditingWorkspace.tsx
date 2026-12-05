import React, { useState } from 'react'
import { ArrowLeft, Maximize2, Settings, Download, Zap, MessageCircle } from 'lucide-react'
import { useEditingStore } from '@/store'
import { formatFileSize } from '@/utils/video'

interface EditingWorkspaceProps {
  projectId: string
  onNavigate: (page: string, projectId?: string) => void
}

export const EditingWorkspace: React.FC<EditingWorkspaceProps> = ({ projectId, onNavigate }) => {
  const { getProject } = useEditingStore()
  const project = getProject(projectId)
  const [showTranscript, setShowTranscript] = useState(true)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)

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

  const currentVideo = project.videoFiles[selectedVideoIndex]

  return (
    <div className="h-screen bg-dark-950 flex flex-col">
      {/* Top Bar */}
      <div className="h-16 bg-dark-900 border-b border-dark-800 flex items-center justify-between px-lg">
        <div className="flex items-center gap-lg">
          <button
            onClick={() => onNavigate('dashboard')}
            className="btn-ghost p-md"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-dark-50">{project.name}</h1>
            <p className="text-xs text-dark-400">
              {project.videoFiles.length} video{project.videoFiles.length !== 1 ? 's' : ''} uploaded
            </p>
          </div>
        </div>

        <div className="flex items-center gap-md">
          <button className="btn-secondary" title="Preview">
            <Maximize2 size={18} />
          </button>
          <button className="btn-primary">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex gap-lg p-lg">
        {/* Left Sidebar - Media Library & Controls */}
        <div className="w-64 bg-dark-900 rounded-lg border border-dark-800 p-lg flex flex-col overflow-hidden">
          <h3 className="text-sm font-semibold text-dark-200 mb-lg uppercase tracking-wide">
            Media Library
          </h3>
          <div className="flex-1 overflow-y-auto space-y-md mb-lg">
            {project.videoFiles.map((videoFile, index) => (
              <button
                key={videoFile.id}
                onClick={() => setSelectedVideoIndex(index)}
                className={`card p-md hover:bg-dark-800 cursor-pointer transition-smooth w-full text-left ${
                  index === selectedVideoIndex ? 'ring-2 ring-brand-500' : ''
                }`}
              >
                <p className="text-xs font-medium text-dark-50 truncate">{videoFile.name}</p>
                <p className="text-xs text-dark-500 mt-xs">{formatFileSize(videoFile.size)}</p>
              </button>
            ))}
          </div>

          <div className="divider mb-lg" />

          <h3 className="text-sm font-semibold text-dark-200 mb-lg uppercase tracking-wide">
            AI Controls
          </h3>
          <div className="space-y-md">
            <button className="btn-secondary w-full text-sm">
              <Zap size={16} />
              Auto-Edit Video
            </button>
            <button className="btn-ghost w-full text-sm">
              <Settings size={16} />
              Edit Preferences
            </button>
          </div>

          {/* Coming Soon */}
          <div className="mt-lg p-md bg-brand-500/10 rounded-lg border border-brand-500/20">
            <p className="text-xs text-brand-200">
              Phase 2: AI will analyze your footage and suggest edits
            </p>
          </div>
        </div>

        {/* Center - Video Preview */}
        <div className="flex-1 flex flex-col gap-lg">
          {/* Video Preview */}
          <div className="flex-1 bg-black rounded-lg border border-dark-800 overflow-hidden flex items-center justify-center">
            {currentVideo ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-black">
                <div className="mb-lg">
                  <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center">
                    <Maximize2 size={32} className="text-dark-600" />
                  </div>
                </div>
                <h3 className="text-dark-100 font-semibold mb-md text-center">
                  {currentVideo.name}
                </h3>
                <p className="text-dark-400 text-center max-w-xs mb-lg">
                  Video preview coming in Phase 2. File size: {formatFileSize(currentVideo.size)}
                </p>
                <div className="bg-dark-800 px-lg py-md rounded-lg">
                  <p className="text-xs text-dark-500">
                    Real-time playback with AI analysis will be available soon
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-dark-800 flex items-center justify-center mx-auto mb-lg">
                  <Maximize2 size={48} className="text-dark-600" />
                </div>
                <p className="text-dark-400">
                  No videos uploaded
                </p>
              </div>
            )}
          </div>

          {/* Timeline */}
          <div className="h-32 bg-dark-900 rounded-lg border border-dark-800 p-lg">
            <h3 className="text-sm font-semibold text-dark-200 mb-md">Timeline</h3>
            <div className="h-20 bg-dark-800 rounded border border-dark-700 flex items-center justify-center">
              <p className="text-xs text-dark-500">
                Interactive timeline coming in Phase 2
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Transcript & Captions */}
        <div className="w-80 bg-dark-900 rounded-lg border border-dark-800 p-lg flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-lg">
            <h3 className="text-sm font-semibold text-dark-200 uppercase tracking-wide">
              Transcript
            </h3>
            <button
              onClick={() => setShowTranscript(!showTranscript)}
              className="btn-ghost p-md"
            >
              <MessageCircle size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="space-y-md bg-dark-800/50 rounded p-md">
              <p className="text-sm text-dark-400 text-center py-lg">
                💬 Transcript will appear here after Phase 2 speech recognition is implemented
              </p>
              <div className="text-xs text-dark-500 space-y-sm">
                <p>• Real-time speech recognition</p>
                <p>• Word-level timestamps</p>
                <p>• Filler word detection</p>
                <p>• Sentiment analysis</p>
              </div>
            </div>
          </div>

          <div className="divider my-lg" />

          <h3 className="text-sm font-semibold text-dark-200 mb-lg uppercase tracking-wide">
            Caption Styles
          </h3>
          <div className="space-y-md">
            <div className="card p-md bg-dark-800 hover:border-brand-500 cursor-pointer transition-smooth">
              <p className="text-xs text-dark-300">Modern Bold</p>
              <p className="text-sm font-bold text-white mt-xs">Sample Text</p>
            </div>
            <div className="card p-md bg-dark-800 hover:border-brand-500 cursor-pointer transition-smooth">
              <p className="text-xs text-dark-300">Subtle Minimal</p>
              <p className="text-sm text-gray-300 mt-xs">Sample Text</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - Status Bar */}
      <div className="h-12 bg-dark-900 border-t border-dark-800 flex items-center px-lg justify-between text-xs text-dark-400">
        <div>Status: Ready to edit • {project.videoFiles.length} video(s) loaded</div>
        <div>Project: {project.contentType.replace(/-/g, ' ')}</div>
      </div>
    </div>
  )
}
