import React, { useState, useRef } from 'react'
import { X, Upload, ArrowRight, FileVideo, Trash2 } from 'lucide-react'
import { Project } from '@/store'

interface ProjectSetupModalProps {
  isOpen: boolean
  onClose: () => void
  onProjectCreate: (project: Omit<Project, 'id' | 'uploadedAt' | 'lastModified'>) => void
}

interface UploadedFile {
  name: string
  size: number
  type: string
  file: File
}

const contentTypeOptions = [
  { value: 'talking-to-camera', label: 'Talking to Camera', icon: '🎥' },
  { value: 'food-review', label: 'Food Review', icon: '🍔' },
  { value: 'sponsored', label: 'Sponsored Content', icon: '💼' },
  { value: 'ugc', label: 'UGC Advertisement', icon: '📢' },
  { value: 'product-demo', label: 'Product Demo', icon: '📦' },
  { value: 'lifestyle', label: 'Lifestyle & Vlogs', icon: '🌟' },
  { value: 'custom', label: 'Custom', icon: '⚙️' },
]

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

export const ProjectSetupModal: React.FC<ProjectSetupModalProps> = ({
  isOpen,
  onClose,
  onProjectCreate,
}) => {
  const [step, setStep] = useState(1)
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [contentType, setContentType] = useState<'talking-to-camera' | 'food-review' | 'sponsored' | 'ugc' | 'product-demo' | 'lifestyle' | 'custom'>('talking-to-camera')
  const [videoFormat, setVideoFormat] = useState<'9:16' | '1:1' | '16:9'>('9:16')
  const [targetDuration, setTargetDuration] = useState(30)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isDragActive, setIsDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true)
    } else if (e.type === 'dragleave') {
      setIsDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)

    const files = e.dataTransfer.files
    handleFileSelect(files)
  }

  const handleFileSelect = (files: FileList) => {
    const videoExtensions = ['.mp4', '.mov', '.webm', '.avi', '.mkv']
    const newFiles: UploadedFile[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const isVideo = videoExtensions.some(ext => file.name.toLowerCase().endsWith(ext))
      
      if (isVideo && file.size > 0) {
        newFiles.push({
          name: file.name,
          size: file.size,
          type: file.type,
          file,
        })
      }
    }

    setUploadedFiles([...uploadedFiles, ...newFiles])
  }

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))
  }

  if (!isOpen) return null

  const handleNext = () => {
    if (step === 1 && projectName.trim()) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    } else if (step === 3) {
      setStep(4)
    }
  }

  const handleCreate = () => {
    if (projectName.trim()) {
      onProjectCreate({
        name: projectName,
        description: projectDescription,
        contentType,
        videoFormat,
        targetDuration,
        status: uploadedFiles.length > 0 ? 'uploading' : 'draft',
        videoFiles: uploadedFiles.map(f => ({
          id: `file_${Date.now()}_${Math.random()}`,
          name: f.name,
          size: f.size,
          type: f.type,
          file: f.file,
        })),
      })
      setStep(1)
      setProjectName('')
      setProjectDescription('')
      setContentType('talking-to-camera')
      setUploadedFiles([])
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-lg">
      <div className="bg-dark-900 rounded-xl border border-dark-800 shadow-elevation w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-dark-900 border-b border-dark-800 p-lg flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-dark-50">
            {step === 1 && 'Create New Project'}
            {step === 2 && 'Select Content Type'}
            {step === 3 && 'Configure Settings'}
            {step === 4 && 'Upload Video Files'}
          </h2>
          <button
            onClick={onClose}
            className="btn-ghost p-md"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-2xl">
          {/* Step 1: Project Details */}
          {step === 1 && (
            <div className="space-y-lg">
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-md">
                  Project Name *
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="e.g., TikTok Haul - January 2025"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-200 mb-md">
                  Description
                </label>
                <textarea
                  className="input resize-none h-24"
                  placeholder="Describe your project (optional)"
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 2: Content Type */}
          {step === 2 && (
            <div className="space-y-md">
              <p className="text-dark-300 text-sm">
                Select a content type to optimize AI editing for your style
              </p>
              <div className="grid grid-cols-2 gap-md">
                {contentTypeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setContentType(option.value as any)}
                    className={`p-lg rounded-lg border-2 transition-smooth text-left ${
                      contentType === option.value
                        ? 'border-brand-500 bg-brand-500/10'
                        : 'border-dark-700 hover:border-dark-600 bg-dark-800'
                    }`}
                  >
                    <div className="text-2xl mb-sm">{option.icon}</div>
                    <div className="text-sm font-medium text-dark-50">
                      {option.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Configuration */}
          {step === 3 && (
            <div className="space-y-lg">
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-md">
                  Video Format
                </label>
                <div className="grid grid-cols-3 gap-md">
                  {(['9:16', '1:1', '16:9'] as const).map((format) => (
                    <button
                      key={format}
                      onClick={() => setVideoFormat(format)}
                      className={`p-md rounded-lg border-2 transition-smooth ${
                        videoFormat === format
                          ? 'border-brand-500 bg-brand-500/10'
                          : 'border-dark-700 hover:border-dark-600 bg-dark-800'
                      }`}
                    >
                      <div className="text-sm font-medium text-dark-50">{format}</div>
                      <div className="text-xs text-dark-400 mt-xs">
                        {format === '9:16' && 'Mobile'}
                        {format === '1:1' && 'Square'}
                        {format === '16:9' && 'Landscape'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-200 mb-md">
                  Target Duration: <span className="text-brand-400">{targetDuration}s</span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="300"
                  step="10"
                  value={targetDuration}
                  onChange={(e) => setTargetDuration(Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-dark-400 mt-sm">
                  Recommended: 15-60s for TikTok, 30-180s for YouTube Shorts
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Upload Files */}
          {step === 4 && (
            <div className="space-y-lg">
              {/* Drag and Drop Zone */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`relative rounded-lg border-2 border-dashed p-2xl text-center transition-all ${
                  isDragActive
                    ? 'border-brand-500 bg-brand-500/10'
                    : 'border-dark-600 bg-dark-800/50 hover:border-dark-500'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="video/mp4,video/quicktime,.mov,.webm,video/x-msvideo,video/x-matroska"
                  onChange={(e) => e.target.files && handleFileSelect(e.target.files)}
                  className="hidden"
                />

                <div className="flex flex-col items-center justify-center gap-md">
                  <div className="p-lg bg-dark-700 rounded-lg">
                    <Upload size={32} className="text-brand-400" />
                  </div>
                  <div>
                    <p className="text-dark-50 font-medium mb-xs">
                      Drag and drop your videos here
                    </p>
                    <p className="text-sm text-dark-400 mb-md">
                      or click to select from your device
                    </p>
                    <p className="text-xs text-dark-500">
                      Supported: MP4, MOV, WebM, AVI, MKV
                    </p>
                  </div>
                </div>

                {/* Click to upload button */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-lg btn-secondary"
                >
                  Select from Computer
                </button>
              </div>

              {/* Mobile/Photo App Upload Info */}
              <div className="p-md bg-dark-800 rounded-lg border border-dark-700">
                <p className="text-sm text-dark-300">
                  <span className="font-medium text-dark-200">📱 On mobile?</span> Use your browser's file picker or upload from your camera roll/photos app. Files will be processed once you tap "Create Project."
                </p>
              </div>

              {/* Uploaded Files List */}
              {uploadedFiles.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-dark-200 mb-md">
                    Selected Videos ({uploadedFiles.length})
                  </h3>
                  <div className="space-y-sm max-h-64 overflow-y-auto">
                    {uploadedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-md bg-dark-800 rounded-lg border border-dark-700"
                      >
                        <div className="flex items-center gap-md min-w-0">
                          <FileVideo size={20} className="text-brand-400 flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-dark-50 truncate">
                              {file.name}
                            </p>
                            <p className="text-xs text-dark-400">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFile(index)}
                          className="btn-ghost p-xs flex-shrink-0 hover:text-red-400"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Info */}
              <div className="p-md bg-brand-500/10 rounded-lg border border-brand-500/30">
                <p className="text-sm text-brand-300">
                  <span className="font-medium">ℹ️ Tip:</span> You can upload multiple video files. They'll be processed in order and can be rearranged in the editing workspace.
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="border-t border-dark-800 p-lg flex gap-md justify-between">
          {step > 1 && (
            <button
              className="btn-secondary"
              onClick={() => setStep(step - 1)}
            >
              Back
            </button>
          )}
          {step < 4 ? (
            <button
              className="btn-primary ml-auto"
              onClick={handleNext}
              disabled={step === 1 && !projectName.trim()}
            >
              Next
              <ArrowRight size={18} />
            </button>
          ) : (
            <button
              className="btn-primary ml-auto"
              onClick={handleCreate}
            >
              <Upload size={18} />
              {uploadedFiles.length > 0 
                ? `Create Project & Upload ${uploadedFiles.length} Video${uploadedFiles.length !== 1 ? 's' : ''}`
                : 'Create Project'
              }
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
