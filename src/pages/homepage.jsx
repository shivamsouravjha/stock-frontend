import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import lottie from 'lottie-web'
import waveAnimation from '../animation/homepage.json' // Ensure the path is correct
import ReactGA from 'react-ga'
import { ArrowRight, TrendingUp, Shield, Target } from 'lucide-react'

const Homepage = () => {
  const animationContainer = useRef(null)

  useEffect(() => {
    const anim = lottie.loadAnimation({
      container: animationContainer.current, // Referencing the container
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: waveAnimation, // Using animation JSON
    })

    return () => anim.destroy() // Cleanup on unmount
  }, [])

  const handleButtonClick = () => {
    ReactGA.send({ hitType: 'DiscoverMore', page: '/homepage' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-6 py-16 container mx-auto max-w-6xl">
        <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-sm font-medium text-primaryColor dark:text-blue-400 animate-slideInFromTop">
          <TrendingUp size={16} />
          <span>Smart Investment Analysis Platform</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 animate-slideInFromTop leading-tight">
          Find where your{' '}
          <span className="bg-gradient-to-r from-primaryColor to-purple-600 bg-clip-text text-transparent">
            money
          </span>{' '}
          is invested
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl animate-slideInFromTop leading-relaxed">
          Discover how and where your investments are being managed, and take
          control of your financial future with data-driven insights.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-slideInFromTop">
          <Link to="/scanMutualFunds">
            <button
              onClick={handleButtonClick}
              className="group px-8 py-4 rounded-xl bg-gradient-to-r from-primaryColor to-purple-600 hover:from-purple-600 hover:to-primaryColor text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              Get Started
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </Link>
          <Link to="/stocks">
            <button className="px-8 py-4 rounded-xl bg-white dark:bg-gray-800 text-primaryColor dark:text-blue-400 font-semibold border-2 border-primaryColor dark:border-blue-400 hover:bg-primaryColor dark:hover:bg-blue-400 hover:text-white dark:hover:text-gray-900 transition-all duration-300 transform hover:scale-105 shadow-lg">
              View Stocks
            </button>
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
              <Target
                className="text-primaryColor dark:text-blue-400"
                size={24}
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Precise Analysis
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Get detailed insights into mutual fund allocations and stock
              performance
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
              <Shield
                className="text-purple-600 dark:text-purple-400"
                size={24}
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Secure & Private
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Your financial data is processed securely with complete privacy
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp
                className="text-green-600 dark:text-green-400"
                size={24}
              />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Real-time Data
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Access up-to-date stock ratings and market cap information
            </p>
          </div>
        </div>
      </div>

      {/* Animation Section */}
      <div className="flex justify-center px-6 pb-16">
        <div
          ref={animationContainer}
          className="w-full lg:w-2/3 xl:w-1/2 h-[350px] rounded-3xl shadow-2xl bg-white dark:bg-gray-800 p-4"
        />
      </div>
    </div>
  )
}

export default Homepage
