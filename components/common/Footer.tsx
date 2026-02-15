export default function Footer() {
  return (
    <footer className="bg-purple-50 border-t border-gray-200 py-8 sm:py-10 px-4 sm:px-6 animate-fadeIn delay-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-12 transition-all duration-300">
              <span className="text-white font-bold text-base sm:text-lg">P</span>
            </div>
            <span className="text-lg sm:text-xl font-semibold text-gray-900">PeerPay</span>
          </div>
          <div className="flex items-center space-x-4 sm:space-x-6 text-xs sm:text-sm text-gray-600">
            <a href="#" className="hover:text-gray-900 hover:scale-110 transition-all duration-300">Privacy</a>
            <a href="#" className="hover:text-gray-900 hover:scale-110 transition-all duration-300">Terms</a>
            <a href="#" className="hover:text-gray-900 hover:scale-110 transition-all duration-300">Contact</a>
          </div>
        </div>
        <div className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-gray-500">
          © 2026 PeerPay. Built with Next.js, NextAuth, Neon Postgres, and Drizzle ORM.
        </div>
      </div>
    </footer>
  );
}
