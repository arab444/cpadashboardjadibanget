'use client'

import { Component, ReactNode } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { RefreshCw, Home } from 'lucide-react'
import Link from 'next/link'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

export class ErrorBoundary extends Component<Props, { hasError: boolean, error: Error }> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error for monitoring
    console.error('Error caught by boundary:', {
      error,
      componentStack: errorInfo.componentStack,
      errorBoundary: errorInfo.errorBoundary,
      errorBoundaryStack: errorInfo.errorBoundaryStack,
      errorSource: (error as any).source || 'unknown',
      errorDigest: (error as any).digest || 'unknown',
    })

    // You can send this to your error tracking service (e.g., Sentry, LogRocket)
    // logErrorToService(error, errorInfo)
  }

  reset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full mx-auto">
            <Alert variant="destructive" className="mb-6">
              <AlertTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                Something Went Wrong
              </AlertTitle>
              <AlertDescription className="mt-2">
                {this.state.error?.message || 'An unexpected error occurred while rendering the page.'}
              </AlertDescription>
            </Alert>

            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-lg border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl font-semibold mb-4">What Happened?</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                The application encountered an error and couldn't continue. This could be due to:
              </p>
              <ul className="space-y-2 mb-6 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>A temporary network issue</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Database connection problem</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>API server unavailable</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>WebSocket connection failed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Browser compatibility issue</span>
                </li>
              </ul>

              <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-3 flex items-center gap-2">
                  <Home className="h-5 w-5" />
                  What You Can Do
                </h3>
                <div className="space-y-4 text-blue-800 dark:text-blue-200">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-bold">1</span>
                    <span>
                      <strong className="block">Refresh the page</strong>
                      <span className="block text-sm mt-1">Click the button below to reload the application</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-bold">2</span>
                    <span>
                      <strong className="block">Try going back to dashboard</strong>
                      <span className="block text-sm mt-1">Click the button to return to the main page</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-bold">3</span>
                    <span>
                      <strong className="block">Check your network connection</strong>
                      <span className="block text-sm mt-1">Ensure you have a stable internet connection</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-bold">4</span>
                    <span>
                      <strong className="block">Clear your browser cache</strong>
                      <span className="block text-sm mt-1">Press Ctrl+Shift+R (or Cmd+Shift+R) to hard refresh</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mt-6">
                <button
                  onClick={this.reset}
                  className="flex-1 min-w-[200px] bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="h-5 w-5" />
                  Refresh Page
                </button>
                <Link href="/">
                  <button className="flex-1 min-w-[200px] bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                    <Home className="h-5 w-5" />
                    Back to Dashboard
                  </button>
                </Link>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
              <p>CPA Network Dashboard</p>
              <p className="mt-1">
                If this error continues, please check our{' '}
                <Link href="/settings" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Settings
                </Link>
                {' '}or contact support
              </p>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
