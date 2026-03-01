import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold text-gray-900">ProConnect</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-brand-500 transition"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 text-sm font-medium text-white bg-brand-500 rounded-full hover:bg-brand-600 transition"
            >
              Join now
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Welcome to your
              <span className="text-brand-500"> professional</span> community
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              Connect with professionals, discover opportunities, and build your career on the
              platform designed for meaningful professional relationships.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-brand-500 rounded-full hover:bg-brand-600 transition shadow-lg shadow-brand-500/25"
              >
                Get started — it&apos;s free
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-brand-500 border-2 border-brand-500 rounded-full hover:bg-brand-50 transition"
              >
                Sign in
              </Link>
            </div>
          </div>

          {/* Stats / Features */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: '👥', label: 'Connect', desc: 'Build your professional network' },
              { icon: '💼', label: 'Jobs', desc: 'Discover career opportunities' },
              { icon: '📝', label: 'Share', desc: 'Post insights and articles' },
              { icon: '📚', label: 'Learn', desc: 'Grow with expert courses' },
              { icon: '💬', label: 'Message', desc: 'Real-time professional chat' },
              { icon: '📊', label: 'Analytics', desc: 'Track your growth metrics' },
            ].map((item) => (
              <div
                key={item.label}
                className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900">{item.label}</h3>
                <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} ProConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
