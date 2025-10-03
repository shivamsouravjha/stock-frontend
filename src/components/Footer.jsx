import { Link } from 'react-router-dom'
import { Github, Code, AlertCircle, Info } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-t-2 border-gray-200 dark:border-gray-700">
      {/* Top Section - Logo and Copyright */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col items-start">
            <Link to={'/'} className="group">
              <div className="flex gap-3 items-center mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primaryColor to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <img src="/icon.png" alt="logo" className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-extrabold bg-gradient-to-r from-primaryColor to-purple-600 bg-clip-text text-transparent">
                  STOCKSIGHT
                </h1>
              </div>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md">
              Empowering investors with data-driven insights and comprehensive
              stock analysis.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <span className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              ⓒ 2024 StockSight. All rights reserved.
            </span>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="https://github.com/shivamsouravjha/stock-backend"
                className="group flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-primaryColor dark:hover:border-blue-400 shadow-sm hover:shadow-md"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github
                  size={18}
                  className="text-primaryColor dark:text-blue-400"
                />
                <span className="text-sm font-semibold">Backend</span>
                <Code
                  size={16}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </Link>
              <Link
                to="https://github.com/shivamsouravjha/stock-frontend"
                className="group flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-purple-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-purple-600 dark:hover:border-purple-400 shadow-sm hover:shadow-md"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github
                  size={18}
                  className="text-purple-600 dark:text-purple-400"
                />
                <span className="text-sm font-semibold">Frontend</span>
                <Code
                  size={16}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-gray-300 dark:border-gray-700 w-[90%] mx-auto" />

      {/* About Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <Info
                className="text-primaryColor dark:text-blue-400"
                size={18}
              />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              About Us
            </h3>
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Our platform provides investors with insights into where mutual
            funds are investing their money. By leveraging mutual fund portfolio
            disclosures from Excel sheets or Gmail, we identify the stocks that
            mutual funds have invested in and provide detailed ratings based on
            multiple factors, including F-Score and overall performance. This
            tool helps investors track mutual fund stock allocations and assess
            the potential of individual stocks.
          </p>
        </div>
      </div>

      <hr className="border-gray-300 dark:border-gray-700 w-[90%] mx-auto" />

      {/* Disclaimer Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-2xl p-6 border-2 border-yellow-200 dark:border-yellow-800">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
              <AlertCircle
                className="text-yellow-600 dark:text-yellow-400"
                size={18}
              />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Disclaimer
            </h3>
          </div>
          <div className="space-y-4 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
            <p>
              <strong>Educational Purpose Only:</strong> The information and
              ratings provided on this platform are for educational and
              informational purposes only. The ratings, analysis, and stock
              details are based on publicly available information and
              proprietary algorithms designed to simulate the analysis process
              for educational purposes.
            </p>
            <p>
              <strong>Not Financial Advice:</strong> We are not licensed as a
              Registered Investment Advisor or any other regulated financial
              entity under SEBI or any other financial regulatory authority. The
              platform should not be used as the basis for making any financial
              or investment decisions.
            </p>
            <p>
              <strong>Consult Professionals:</strong> Users are strongly advised
              to consult with a certified financial professional before making
              any actual investments. By using this platform, you acknowledge
              that the information presented is for learning and demonstration
              purposes only, and any decisions made based on this information
              are done at your own risk.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-xs text-gray-500 dark:text-gray-500">
            Made with ❤️ for investors • Open Source Project
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
