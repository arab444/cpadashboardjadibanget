import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { FileX, ArrowLeft, Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full mx-auto text-center space-y-8">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-amber-100 dark:bg-amber-900/30 rounded-full animate-ping opacity-20" />
            <div className="relative p-8 bg-amber-100 dark:bg-amber-900/20 rounded-full">
              <FileX className="h-20 w-20 text-amber-600 dark:text-amber-400" />
            </div>
          </div>
        </div>

        {/* Main Card */}
        <Card className="border-2 border-amber-200 dark:border-amber-900 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-3xl text-slate-900 dark:text-slate-100 mb-2">
              Page Not Found
            </CardTitle>
            <CardDescription className="text-xl text-slate-600 dark:text-slate-400">
              404 - The page you're looking for doesn't exist.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            {/* Description */}
            <div className="text-slate-700 dark:text-slate-300 text-lg">
              <p className="mb-4">
                Oops! It seems like you've taken a wrong turn or the page has been moved.
              </p>
              <p>
                Don't worry, this happens to the best of us. Let's get you back on track!
              </p>
            </div>

            {/* Helpful Suggestions */}
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-6 border border-slate-200 dark:border-slate-800">
              <h3 className="text-xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
                Here are some helpful suggestions:
              </h3>
              <ul className="space-y-4 text-left">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  <div className="flex-1">
                    <strong className="block text-slate-900 dark:text-slate-100">
                      Check of URL
                    </strong>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Make sure you haven't mistyped the address. Common mistakes include:
                    </p>
                    <ul className="text-sm text-slate-500 dark:text-slate-500 mt-2 ml-4 space-y-1">
                      <li>• Adding extra slashes (/)</li>
                      <li>• Using wrong domain</li>
                      <li>• Typing errors in the path</li>
                      <li>• Using HTTP instead of HTTPS</li>
                    </ul>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  <div className="flex-1">
                    <strong className="block text-slate-900 dark:text-slate-100">
                      Navigate back
                    </strong>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Use the back button below to return to the dashboard home page.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  <div className="flex-1">
                    <strong className="block text-slate-900 dark:text-slate-100">
                      Use the navigation menu
                    </strong>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Click on "CPA Network" in the header to access to the main dashboard.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center justify-center text-sm font-bold">
                    4
                  </span>
                  <div className="flex-1">
                    <strong className="block text-slate-900 dark:text-slate-100">
                      Contact support
                    </strong>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      If you believe this is a mistake or need assistance, please reach out to our support team.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/" className="flex-1 min-w-[200px]">
                <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <Home className="h-5 w-5 mr-2" />
                  Go to Dashboard
                </Button>
              </Link>
              <Link href="/settings" className="flex-1 min-w-[200px]">
                <Button size="lg" variant="outline" className="w-full">
                  <Search className="h-5 w-5 mr-2" />
                  View All Pages
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            Quick Links
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              Dashboard
            </Link>
            <Link href="/settings" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              Network Settings
            </Link>
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Vercel Dashboard
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-slate-500 dark:text-slate-400">
          <p>CPA Network Dashboard</p>
          <p className="mt-1">
            Need help? Visit our{' '}
            <Link href="/settings" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              Settings
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
