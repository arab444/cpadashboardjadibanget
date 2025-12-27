'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertTriangle, RefreshCw, ArrowLeft, Server, Database, Globe, Lock, WifiOff } from 'lucide-react'
import Link from 'next/link'

const getErrorIcon = (errorType?: string) => {
  const icons: { [key: string]: JSX.Element } = {
    deployment: <Server className="h-6 w-6" />,
    database: <Database className="h-6 w-6" />,
    network: <WifiOff className="h-6 w-6" />,
    api: <Globe className="h-6 w-6" />,
    authentication: <Lock className="h-6 w-6" />,
    websocket: <WifiOff className="h-6 w-6" />,
    default: <AlertTriangle className="h-6 w-6" />
  }
  return icons[errorType || 'default'] || icons.default
}

const getErrorTitle = (errorType?: string) => {
  const titles: { [key: string]: string } = {
    deployment: 'Deployment Error',
    database: 'Database Connection Failed',
    network: 'Network Connection Error',
    api: 'API Request Failed',
    authentication: 'Authentication Failed',
    websocket: 'WebSocket Connection Failed',
    default: 'An Error Occurred'
  }
  return titles[errorType || 'default'] || titles.default
}

const getErrorDescription = (errorType?: string) => {
  const descriptions: { [key: string]: string } = {
    deployment: 'Failed to deploy or start the application. Please check your deployment configuration and try again.',
    database: 'Unable to connect to the database. Please verify your DATABASE_URL and ensure the database service is running.',
    network: 'Network connection error detected. Please check your internet connection and try again.',
    api: 'Failed to communicate with the API server. The service might be temporarily unavailable.',
    authentication: 'Invalid credentials or expired session. Please try logging in again or clear your browser cache.',
    websocket: 'WebSocket connection could not be established. Real-time updates may not be available.',
    default: 'Something went wrong. Please refresh the page and try again.'
  }
  return descriptions[errorType || 'default'] || descriptions.default
}

const getSolutions = (errorType?: string) => {
  const solutions: { [key: string]: { title: string; steps: string[] } } = {
    deployment: {
      title: 'How to Fix Deployment Issues',
      steps: [
        'Check Vercel deployment logs in your dashboard',
        'Verify all environment variables are set correctly',
        'Ensure DATABASE_URL points to a valid database',
        'Try redeploying the application',
        'Contact support if the issue persists'
      ]
    },
    database: {
      title: 'How to Fix Database Issues',
      steps: [
        'Verify DATABASE_URL environment variable is set',
        'Check if the database service is running',
        'Ensure database credentials are correct',
        'For production, use PostgreSQL instead of SQLite',
        'Check database connection in Vercel/Railway dashboard'
      ]
    },
    network: {
      title: 'How to Fix Network Issues',
      steps: [
        'Check your internet connection',
        'Disable VPN or proxy temporarily',
        'Clear browser cache and cookies',
        'Try a different browser',
        'Check if firewall is blocking the connection'
      ]
    },
    api: {
      title: 'How to Fix API Issues',
      steps: [
        'Check if the backend service is running',
        'Verify API endpoints are correct',
        'Check CORS configuration',
        'Review API response in browser DevTools',
        'Contact support if API is down'
      ]
    },
    authentication: {
      title: 'How to Fix Authentication Issues',
      steps: [
        'Clear your browser cookies and cache',
        'Try logging out and logging back in',
        'Verify your API keys are valid',
        'Check if your session has expired',
        'Reset your password if needed'
      ]
    },
    websocket: {
      title: 'How to Fix WebSocket Issues',
      steps: [
        'Check if WebSocket service is running on port 3001',
        'Verify no firewall is blocking WebSocket',
        'Check WebSocket URL is correct',
        'Try refreshing the page',
        'WebSocket may not be available on some hosting plans'
      ]
    },
    default: {
      title: 'General Troubleshooting',
      steps: [
        'Refresh the page to try again',
        'Clear your browser cache and cookies',
        'Try using a different browser',
        'Check the browser console for detailed error messages',
        'Contact support if the issue continues'
      ]
    }
  }
  return solutions[errorType || 'default'] || solutions.default
}

export default function ErrorPage({
  errorType = 'default',
  errorMessage,
  statusCode
}: {
  errorType?: string
  errorMessage?: string
  statusCode?: number
}) {
  const icon = getErrorIcon(errorType)
  const title = getErrorTitle(errorType)
  const description = getErrorDescription(errorType)
  const solution = getSolutions(errorType)

  useEffect(() => {
    // Log error for monitoring
    console.error('Application Error:', {
      type: errorType,
      message: errorMessage,
      statusCode,
      timestamp: new Date().toISOString(),
      url: typeof window !== 'undefined' ? window.location.href : 'unknown',
      userAgent: typeof window !== 'undefined' ? navigator.userAgent : 'unknown'
    })
  }, [errorType, errorMessage, statusCode])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full mx-auto space-y-6">
        {/* Main Error Card */}
        <Card className="border-2 border-red-200 dark:border-red-900">
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-3 bg-red-100 dark:bg-red-900/30 rounded-full">
                {icon}
              </div>
              <div className="flex-1">
                <CardTitle className="text-2xl text-red-600 dark:text-red-400">
                  {title}
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  {description}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Status Code */}
            {statusCode && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle className="ml-2">Status Code</AlertTitle>
                <AlertDescription className="mt-2 font-mono text-lg">
                  {statusCode}
                </AlertDescription>
              </Alert>
            )}

            {/* Custom Error Message */}
            {errorMessage && (
              <Alert>
                <AlertTitle>Additional Information</AlertTitle>
                <AlertDescription className="mt-2 text-red-600 dark:text-red-400">
                  {errorMessage}
                </AlertDescription>
              </Alert>
            )}

            {/* Deployment-Specific Message */}
            {errorType === 'deployment' && (
              <Alert variant="destructive">
                <Server className="h-4 w-4" />
                <AlertTitle className="ml-2">Vercel Deployment Detected</AlertTitle>
                <AlertDescription className="mt-2">
                  You've successfully deployed to Vercel! However, there might be configuration issues. 
                  Please follow the troubleshooting steps below.
                </AlertDescription>
              </Alert>
            )}

            {/* Solutions */}
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4 flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                {solution.title}
              </h3>
              <ul className="space-y-3">
                {solution.steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </span>
                    <span className="text-blue-800 dark:text-blue-200 text-sm">
                      {step}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/">
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Dashboard
                </Button>
              </Link>
              <Button
                onClick={() => window.location.reload()}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh Page
              </Button>
              <Link href="/settings">
                <Button variant="secondary" className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Check Settings
                </Button>
              </Link>
            </div>

            {/* Support Links */}
            <div className="border-t pt-6">
              <h4 className="text-lg font-semibold mb-4">Need More Help?</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <Link href="/settings" className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Globe className="h-4 w-4" />
                  Configure CPA Networks
                </Link>
                <a
                  href="https://vercel.com/docs/deployments/overview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Server className="h-4 w-4" />
                  Vercel Deployment Logs
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Database className="h-4 w-4" />
                  View Source Code
                </a>
                <a
                  href="https://github.com/issues/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <AlertTriangle className="h-4 w-4" />
                  Report Issue
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error Details for Developers */}
        {process.env.NODE_ENV === 'development' && (
          <Card className="bg-slate-900 text-slate-50">
            <CardHeader>
              <CardTitle className="text-lg">Debug Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 font-mono text-sm">
                <div><strong>Error Type:</strong> {errorType}</div>
                <div><strong>Status Code:</strong> {statusCode || 'N/A'}</div>
                <div><strong>Message:</strong> {errorMessage || 'N/A'}</div>
                <div><strong>Timestamp:</strong> {new Date().toISOString()}</div>
                <div><strong>Environment:</strong> {process.env.NODE_ENV || 'development'}</div>
                <div><strong>User Agent:</strong> {typeof window !== 'undefined' ? navigator.userAgent : 'Server-side'}</div>
                <div><strong>URL:</strong> {typeof window !== 'undefined' ? window.location.href : 'Server-side'}</div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Footer */}
        <div className="text-center text-sm text-slate-500 dark:text-slate-400">
          <p>CPA Network Dashboard - Error Page</p>
          <p className="mt-1">
            If you continue to experience issues, please contact support or check our{' '}
            <Link href="/settings" className="text-blue-600 dark:text-blue-400 hover:underline">
              Settings
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
