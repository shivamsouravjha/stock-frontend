import { useState, useEffect } from 'react'
import { useGoogleLogin } from '@react-oauth/google'
import Lottie from 'lottie-react'
import stockAnimationData from '../animation/stock.json'
import useUpload from '../hooks/useUpload'
import { UploadCloud, ChevronLeft, ChevronRight, X } from 'lucide-react'
import Button from '../components/Button'
import ReactGA from 'react-ga'
import Result from '../components/Result'
import * as xlsx from 'xlsx'

const ROWS_PER_PAGE = 25

const ScanMutualFunds = () => {
  const [search, setSearch] = useState('')
  const {
    loading,
    handleFileSelection,
    handleUploadFile,
    error,
    stockDetails,
    setStockDetails,
    selectedFile,
    previewData,
  } = useUpload()
  const [shortBy, setShortBy] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isUploading, setIsUploading] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [showSamplePreview, setShowSamplePreview] = useState(false)
  const [samplePreviewData, setSamplePreviewData] = useState(null)
  const [showFilePreview, setShowFilePreview] = useState(false)
  const [isGridView, setIsGridView] = useState(true)

  useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page: '/homepage' })
  }, [])

  const googleLogin = useGoogleLogin({
    scope: 'https://www.googleapis.com/auth/gmail.readonly',
    onSuccess: async (tokenResponse) => {
      const { access_token } = tokenResponse

      try {
        const response = await fetch(
          'https://stock-backend-u4kd.onrender.com/api/fetchGmail',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({ token: access_token }),
          }
        )

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const reader = response.body.getReader()
        const decoder = new TextDecoder('utf-8')

        let done = false
        let accumulatedData = ''

        while (!done) {
          const { value, done: readerDone } = await reader.read()
          done = readerDone
          accumulatedData += decoder.decode(value, { stream: true })

          const jsonObjects = accumulatedData.split('\n').filter(Boolean)

          jsonObjects.forEach((jsonString) => {
            try {
              const stockDetail = JSON.parse(jsonString)
              // add filter on ISIN to remove duplicate stock
              setStockDetails((prevDetails) => {
                const uniqueStocks = [...prevDetails, stockDetail].filter(
                  (stock, index, self) =>
                    index === self.findIndex((s) => s.ISIN === stock.ISIN)
                )
                return uniqueStocks
              })
              ReactGA.event({
                category: 'Stock',
                action: 'Added stock detail',
                label: stockDetail.ISIN,
              })
            } catch (error) {
              console.error('Failed to parse stock data:', error, jsonString)
            }
          })

          accumulatedData = ''
        }
      } catch (error) {
        console.error(
          'Error sending token to backend or reading stream:',
          error
        )
      }
    },
    onError: () => console.log('Login Failed'),
  })

  const handleConfirmUpload = async () => {
    setIsUploading(true)
    setShowFilePreview(false) // Close the preview immediately
    try {
      await handleUploadFile()
    } catch (error) {
      console.error('Upload failed:', error)
      // Optionally, you can set an error state here to display to the user
    } finally {
      setIsUploading(false)
      setShowConfirmation(false)
    }
  }

  const handlePreviewClick = () => {
    setShowConfirmation(false)
    setShowFilePreview(true)
  }

  const loadSampleFile = async () => {
    try {
      const response = await fetch('/sample.xlsx')
      const arrayBuffer = await response.arrayBuffer()
      const data = new Uint8Array(arrayBuffer)
      const workbook = xlsx.read(data, { type: 'array' })

      if (workbook && workbook.SheetNames.length > 0) {
        const sheet = workbook.Sheets[workbook.SheetNames[0]]
        const jsonData = xlsx.utils.sheet_to_json(sheet, { header: 1 })
        const headers = jsonData[0]
        const rows = jsonData.slice(1)
        setSamplePreviewData({ headers, rows })
        setShowSamplePreview(true)
      } else {
        console.error('Unable to parse the sample file.')
      }
    } catch (error) {
      console.error('Error loading sample file:', error)
    }
  }

  const totalPages = (data) =>
    data ? Math.ceil(data.rows.length / ROWS_PER_PAGE) : 0

  const renderFilePreview = (data, fileName, isFilePreview = true) => {
    if (!data) return null

    const startIndex = (currentPage - 1) * ROWS_PER_PAGE
    const endIndex = startIndex + ROWS_PER_PAGE
    const currentRows = data.rows.slice(startIndex, endIndex)

    return (
      <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl overflow-hidden mt-8 border border-gray-200 dark:border-gray-700">
        <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 border-b border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                File Preview: {fileName}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing page {currentPage} of {totalPages(data)} •{' '}
                {data.rows.length} total rows
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {isFilePreview && (
              <button
                onClick={handleConfirmUpload}
                disabled={isUploading}
                className="px-4 py-2 bg-gradient-to-r from-primaryColor to-purple-600 hover:from-purple-600 hover:to-primaryColor text-white rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
              >
                {isUploading ? 'Uploading...' : 'Upload File'}
                {!isUploading && <UploadCloud size={18} />}
              </button>
            )}
            <button
              onClick={() =>
                isFilePreview
                  ? setShowFilePreview(false)
                  : setShowSamplePreview(false)
              }
              className="px-4 py-2 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-900 dark:text-white rounded-xl font-semibold flex items-center gap-2 transition-all duration-300"
            >
              Close
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="p-4 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700 border-b-2 border-primaryColor dark:border-blue-400">
                {data.headers.map((header, index) => (
                  <th
                    key={index}
                    className="px-4 py-3 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {currentRows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-blue-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-4 py-3 text-sm text-gray-900 dark:text-gray-300 whitespace-nowrap"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="flex items-center gap-2 px-4 py-2 bg-primaryColor text-white rounded-xl font-semibold disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed hover:shadow-md transition-all duration-200"
          >
            <ChevronLeft size={18} />
            Previous
          </button>
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg">
            Page {currentPage} of {totalPages(data)}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages(data)))
            }
            disabled={currentPage === totalPages(data)}
            className="flex items-center gap-2 px-4 py-2 bg-primaryColor text-white rounded-xl font-semibold disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed hover:shadow-md transition-all duration-200"
          >
            Next
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    )
  }

  if (stockDetails.length > 0) {
    return (
      <Result
        search={search}
        setSearch={setSearch}
        shortBy={shortBy}
        setShortBy={setShortBy}
        isGridView={isGridView}
        setIsGridView={setIsGridView}
        stockDetails={stockDetails}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
            Scan Mutual Funds
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Upload your portfolio or connect with Google to analyze your
            investments
          </p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 text-red-700 dark:text-red-400 p-4 rounded-lg mb-6 shadow-md animate-slideInFromTop">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-semibold">{error}</span>
            </div>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="p-8 md:p-12">
            {/* Animation */}
            <div className="w-full max-w-md mx-auto mb-8">
              <Lottie animationData={stockAnimationData} />
            </div>

            {/* Upload Section */}
            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Left Side - Info */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    Upload Your Portfolio
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Upload your mutual fund portfolio as an XLSX file to get
                    detailed insights and analysis.
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <span className="font-semibold">
                      Need help with the format?
                    </span>
                  </p>
                  <button
                    onClick={loadSampleFile}
                    className="text-primaryColor dark:text-blue-400 font-semibold hover:underline text-sm flex items-center gap-1"
                  >
                    View sample file format
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>

                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Instant portfolio analysis
                  </p>
                  <p className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Detailed stock ratings
                  </p>
                  <p className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Secure and private processing
                  </p>
                </div>
              </div>

              {/* Right Side - Upload Actions */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 p-8 rounded-2xl border-2 border-dashed border-blue-300 dark:border-blue-600">
                  <label
                    className="flex flex-col items-center justify-center cursor-pointer group"
                    htmlFor="file-upload"
                  >
                    <div className="w-16 h-16 bg-primaryColor/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primaryColor/20 transition-colors duration-200">
                      <UploadCloud
                        className="text-primaryColor dark:text-blue-400"
                        size={32}
                      />
                    </div>
                    <span className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {loading ? 'Uploading...' : 'Click to Upload'}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      XLSX files only
                    </span>
                  </label>
                  <input
                    onChange={(ev) => {
                      handleFileSelection(ev.currentTarget.files)
                      setShowConfirmation(true)
                    }}
                    accept=".xlsx"
                    className="hidden"
                    id="file-upload"
                    type="file"
                    disabled={loading}
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-medium">
                      OR
                    </span>
                  </div>
                </div>

                <button
                  className="w-full px-6 py-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl flex gap-3 items-center justify-center cursor-pointer border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-lg transition-all duration-300 font-semibold"
                  onClick={googleLogin}
                >
                  <img src="/google.webp" alt="Google" className="w-6 h-6" />
                  Sign in with Google
                </button>
              </div>
            </div>
          </div>
        </div>

        {showFilePreview && renderFilePreview(previewData, selectedFile.name)}
        {showSamplePreview &&
          renderFilePreview(samplePreviewData, 'sample.xlsx', false)}

        {showConfirmation && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
                <h3 className="text-2xl font-bold text-white">
                  Confirm Upload
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  Would you like to preview the file before uploading, or upload
                  it directly?
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handlePreviewClick}
                    className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-xl font-semibold transition-colors duration-200"
                  >
                    Preview First
                  </button>
                  <button
                    onClick={handleConfirmUpload}
                    disabled={isUploading}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-primaryColor to-purple-600 hover:from-purple-600 hover:to-primaryColor text-white rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                  >
                    {isUploading ? 'Uploading...' : 'Upload Now'}
                  </button>
                </div>
                <button
                  onClick={() => setShowConfirmation(false)}
                  className="w-full mt-3 px-4 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 font-medium transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ScanMutualFunds
