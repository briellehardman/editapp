import React, { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-red-50 flex items-center justify-center p-lg">
          <div className="max-w-md bg-white rounded-lg shadow-lg p-2xl">
            <h1 className="text-2xl font-bold text-red-600 mb-md">Something went wrong</h1>
            <p className="text-dark-600 mb-lg">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <details className="text-xs text-dark-500 bg-gray-100 p-md rounded">
              <summary className="cursor-pointer font-mono">Error details</summary>
              <pre className="mt-sm overflow-auto">
                {this.state.error?.stack}
              </pre>
            </details>
            <button
              onClick={() => window.location.reload()}
              className="mt-lg w-full bg-blue-500 text-white py-md rounded hover:bg-blue-600"
            >
              Reload Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
