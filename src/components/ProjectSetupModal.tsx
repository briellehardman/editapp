import React, { useState } from 'react'
import { X, Upload, ArrowRight } from 'lucide-react'
import { Project } from '@/store'

interface ProjectSetupModalProps {
  isOpen: boolean
  onClose: () => void
  onProjectCreate: (project: Omit<Project, 'id' | 'uploadedAt' | 'lastModified'>) => void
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

  if (!isOpen) return null

  const handleNext = () => {
    if (step === 1 && projectName.trim()) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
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
        status: 'draft',
        videoFiles: [],
      })
      setStep(1)
      setProjectName('')
      setProjectDescription('')
      setContentType('talking-to-camera')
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
        </div>

        {/* Footer */}
        <div className="border-t border-dark-800 p-lg flex gap-md justify-between">
          {step > 1 && (
            <button
              className="btn-secondary"
              onClick={() => setStep(step - 1)}
            >
              Back
            </button>
          )}
          {step < 3 ? (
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
              Create & Upload Files
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
