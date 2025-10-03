import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Filter,
  ArrowUpDown,
} from 'lucide-react'

const StocksPage = () => {
  const [stocks, setStocks] = useState([])
  const [page, setPage] = useState(1)
  const [error, setError] = useState(null)
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('stockRate') // Default sort by rating
  const [sortOrder, setSortOrder] = useState('desc') // Default descending
  const [visibleFields, setVisibleFields] = useState({
    name: true,
    marketCap: true,
    marketCapValue: true,
    stockRate: true,
    fScore: true,
    recommendation: true,
    currentPrice: true,
    targetPrice: true,
  })
  const [selectedStock, setSelectedStock] = useState(null)
  const [infoType, setInfoType] = useState(null) // 'target' | 'rating' | 'fscore'

  const fetchStocks = async (pageNumber) => {
    try {
      const response = await axios.get(
        `https://stock-backend-u4kd.onrender.com/api/fetchStocksWithRecommendations?pageNumber=${pageNumber}`
      )
      const stockData = response.data
        .trim()
        .split('\n')
        .map((line) => {
          try {
            return JSON.parse(line)
          } catch (error) {
            console.error('Error loading json:', error)
          }
        })
        .filter((stock) => stock && stock.name && stock.stockRate)
      setStocks(stockData)
    } catch (err) {
      console.error('Error fetching stocks:', err.message)
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchStocks(page)
  }, [page])

  // Client-side sorting function
  const sortStocks = (stocksToSort) => {
    if (!stocksToSort || stocksToSort.length === 0) return stocksToSort

    return [...stocksToSort].sort((a, b) => {
      let aValue, bValue

      switch (sortBy) {
        case 'stockRate':
          aValue = parseFloat(a.stockRate) || 0
          bValue = parseFloat(b.stockRate) || 0
          break
        case 'fScore':
          aValue = parseFloat(a.fScore) || 0
          bValue = parseFloat(b.fScore) || 0
          break
        case 'currentPrice':
          aValue = parseFloat(String(a.currentPrice).replace(/,/g, '')) || 0
          bValue = parseFloat(String(b.currentPrice).replace(/,/g, '')) || 0
          break
        case 'targetPrice':
          aValue = parseFloat(String(a.targetPrice).replace(/,/g, '')) || 0
          bValue = parseFloat(String(b.targetPrice).replace(/,/g, '')) || 0
          break
        case 'marketCapValue':
          aValue = parseFloat(String(a.marketCapValue).replace(/,/g, '')) || 0
          bValue = parseFloat(String(b.marketCapValue).replace(/,/g, '')) || 0
          break
        case 'name':
          aValue = a.name || ''
          bValue = b.name || ''
          return sortOrder === 'asc'
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue)
        case 'recommendation':
          const order = { BUY: 3, HOLD: 2, SELL: 1 }
          aValue = order[a.recommendation] || 0
          bValue = order[b.recommendation] || 0
          break
        default:
          return 0
      }

      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue
    })
  }

  const sortedStocks = sortStocks(stocks)

  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      // Toggle sort order if clicking the same column
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      // Set new sort field with default descending order
      setSortBy(newSortBy)
      setSortOrder('desc')
    }
  }

  const toggleFieldVisibility = (field) => {
    setVisibleFields((prev) => ({ ...prev, [field]: !prev[field] }))
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'marketCap', label: 'Category' },
    { key: 'marketCapValue', label: 'Market Cap Value' },
    { key: 'stockRate', label: 'Rating' },
    { key: 'fScore', label: 'F Score' },
    { key: 'recommendation', label: 'Recommendation' },
    { key: 'currentPrice', label: 'Current Price' },
    { key: 'targetPrice', label: 'Target Price' },
  ]

  if (error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-6">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-red-200 dark:border-red-800 max-w-md">
          <div className="text-red-500 dark:text-red-400 text-center">
            <p className="text-xl font-bold mb-2">Error Loading Stocks</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      </div>
    )

  const formatNumber = (v) => {
    if (v === null || v === undefined) return '-'
    // accept numbers or numeric strings with commas, currency symbols, etc.
    const str = String(v)
      .replace(/,/g, '')
      .replace(/[^0-9.\-]/g, '')
      .trim()
    const n = Number(str)
    return Number.isFinite(n) ? n.toFixed(2) : '-'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20 pb-12">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3 bg-gradient-to-r from-primaryColor to-purple-600 bg-clip-text text-transparent">
            Stock Rankings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Comprehensive analysis and ratings of top performing stocks
          </p>
          {/* Current Sort Indicator */}
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-sm">
            <ArrowUpDown size={14} />
            <span className="text-gray-700 dark:text-gray-300">
              Sorted by:{' '}
              <span className="font-semibold text-primaryColor dark:text-blue-400">
                {columns.find((col) => col.key === sortBy)?.label || sortBy}
              </span>
              <span className="ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>
            </span>
          </div>
        </div>

        {/* Filter Toggle Button */}
        <div className="mb-6 flex justify-end">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700"
          >
            <Filter size={18} />
            <span className="font-medium">
              {showFilters ? 'Hide' : 'Show'} Filters
            </span>
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mb-6 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 animate-slideInFromTop">
            {/* Sort By Section */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Sort By
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'stockRate', label: 'Rating' },
                  { key: 'fScore', label: 'F-Score' },
                  { key: 'currentPrice', label: 'Current Price' },
                  { key: 'targetPrice', label: 'Target Price' },
                  { key: 'marketCapValue', label: 'Market Cap' },
                  { key: 'recommendation', label: 'Recommendation' },
                  { key: 'name', label: 'Name' },
                ].map((option) => (
                  <button
                    key={option.key}
                    onClick={() => handleSortChange(option.key)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      sortBy === option.key
                        ? 'bg-gradient-to-r from-primaryColor to-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {option.label}
                    {sortBy === option.key && (
                      <span className="ml-1">
                        {sortOrder === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                Click on a sort option to sort. Click again to toggle between
                ascending and descending order.
              </p>
            </div>

            {/* Column Visibility Section */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Column Visibility
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {columns.map((col) => (
                  <label
                    key={col.key}
                    className="flex items-center gap-2 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={visibleFields[col.key]}
                      onChange={() => toggleFieldVisibility(col.key)}
                      className="form-checkbox h-5 w-5 text-primaryColor rounded focus:ring-2 focus:ring-primaryColor cursor-pointer"
                    />
                    <span className="text-gray-700 dark:text-gray-300 group-hover:text-primaryColor dark:group-hover:text-blue-400 transition-colors">
                      {col.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Table Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 border-b-2 border-primaryColor dark:border-blue-400">
                  {columns.map(
                    (col) =>
                      visibleFields[col.key] && (
                        <th
                          key={col.key}
                          className="px-6 py-4 text-left text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider"
                        >
                          {col.label}
                        </th>
                      )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {sortedStocks.length > 0 ? (
                  sortedStocks.map((stock, index) => (
                    <tr
                      key={index}
                      className="hover:bg-blue-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors duration-200 group"
                      onClick={() => window.open(stock.url, '_blank')}
                    >
                      {columns.map(
                        (col) =>
                          visibleFields[col.key] && (
                            <td
                              key={col.key}
                              className={`px-6 py-4 text-sm ${
                                col.key === 'recommendation'
                                  ? stock[col.key] === 'SELL'
                                    ? 'font-bold text-red-600 dark:text-red-400'
                                    : stock[col.key] === 'HOLD'
                                      ? 'font-bold text-yellow-600 dark:text-yellow-400'
                                      : stock[col.key] === 'BUY'
                                        ? 'font-bold text-green-600 dark:text-green-400'
                                        : 'text-gray-900 dark:text-gray-300'
                                  : 'text-gray-900 dark:text-gray-300'
                              }`}
                            >
                              {col.key === 'targetPrice' ? (
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold">
                                    {formatNumber(stock[col.key])}
                                  </span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setSelectedStock(stock)
                                      setInfoType('target')
                                    }}
                                    title="How target price was calculated"
                                    className="text-white bg-primaryColor hover:bg-purple-600 rounded-full w-7 h-7 flex items-center justify-center transition-colors duration-200 opacity-70 group-hover:opacity-100"
                                  >
                                    <Info size={14} />
                                  </button>
                                </div>
                              ) : col.key === 'currentPrice' ? (
                                <span className="font-semibold">
                                  {formatNumber(stock.currentPrice)}
                                </span>
                              ) : col.key === 'stockRate' ? (
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold">
                                    {formatNumber(stock.stockRate)}
                                  </span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setSelectedStock(stock)
                                      setInfoType('rating')
                                    }}
                                    title="How rating was derived"
                                    className="text-white bg-primaryColor hover:bg-purple-600 rounded-full w-7 h-7 flex items-center justify-center transition-colors duration-200 opacity-70 group-hover:opacity-100"
                                  >
                                    <Info size={14} />
                                  </button>
                                </div>
                              ) : col.key === 'fScore' ? (
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold">
                                    {stock.fScore ?? '-'}
                                  </span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setSelectedStock(stock)
                                      setInfoType('fscore')
                                    }}
                                    title="How F-Score was calculated"
                                    className="text-white bg-primaryColor hover:bg-purple-600 rounded-full w-7 h-7 flex items-center justify-center transition-colors duration-200 opacity-70 group-hover:opacity-100"
                                  >
                                    <Info size={14} />
                                  </button>
                                </div>
                              ) : col.key === 'name' ? (
                                <span className="font-semibold text-primaryColor dark:text-blue-400 group-hover:underline">
                                  {stock.name}
                                </span>
                              ) : (
                                // default render for other fields
                                stock[col.key]
                              )}
                            </td>
                          )
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={
                        Object.keys(visibleFields).filter(
                          (key) => visibleFields[key]
                        ).length
                      }
                      className="text-center py-12 text-gray-500 dark:text-gray-400"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <p className="text-lg font-medium">
                          No stocks available.
                        </p>
                        <p className="text-sm">
                          Try adjusting your filters or check back later.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center gap-4 py-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primaryColor to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              <ChevronLeft size={20} />
              Previous
            </button>
            <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white font-semibold">
              Page {page}
            </span>
            <button
              onClick={() => setPage((prev) => prev + 1)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primaryColor to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Next
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Info Modal */}
        {selectedStock && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700">
              <div className="sticky top-0 bg-gradient-to-r from-primaryColor to-purple-600 p-6 rounded-t-2xl flex justify-between items-start">
                <h2 className="text-2xl font-bold text-white">
                  {infoType === 'target'
                    ? 'Target Price Breakdown'
                    : infoType === 'rating'
                      ? 'Rating Breakdown'
                      : infoType === 'fscore'
                        ? 'F-Score Breakdown'
                        : 'Info'}
                </h2>
                <button
                  onClick={() => {
                    setSelectedStock(null)
                    setInfoType(null)
                  }}
                  className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors duration-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="p-6">
                <p className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  {selectedStock.name}
                </p>

                {infoType === 'target' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 p-4 bg-blue-50 dark:bg-gray-700/50 rounded-xl">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Current Price
                        </p>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">
                          ₹{formatNumber(selectedStock.currentPrice)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Target Price
                        </p>
                        <p className="text-xl font-bold text-green-600 dark:text-green-400">
                          ₹{formatNumber(selectedStock.targetPrice)}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white mb-3">
                        Components
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                          <span className="text-gray-700 dark:text-gray-300">
                            DCF
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {formatNumber(selectedStock.dcfValue)}
                          </span>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                          <span className="text-gray-700 dark:text-gray-300">
                            Relative Value
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {formatNumber(selectedStock.relativeValue)}
                          </span>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                          <span className="text-gray-700 dark:text-gray-300">
                            Scenario Value
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {formatNumber(selectedStock.scenarioValue)}
                          </span>
                        </div>
                        <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                          <span className="text-gray-700 dark:text-gray-300">
                            Upside/Downside (%)
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {formatNumber(selectedStock.upsideDownside)}%
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                      <p className="font-semibold text-gray-900 dark:text-white mb-2">
                        Approximate contribution
                      </p>
                      {(() => {
                        const d = Number(selectedStock.dcfValue) || 0
                        const r = Number(selectedStock.relativeValue) || 0
                        const s = Number(selectedStock.scenarioValue) || 0
                        const sum = d + r + s
                        if (sum === 0)
                          return (
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              No component values available to show breakdown.
                            </p>
                          )
                        const t = Number(selectedStock.targetPrice) || 0
                        const contrib = (v) => ({
                          pct: ((v / sum) * 100).toFixed(1),
                          value: ((v / sum) * t).toFixed(2),
                        })
                        const dc = contrib(d)
                        const rc = contrib(r)
                        const sc = contrib(s)
                        return (
                          <div className="space-y-2 text-sm">
                            <p className="text-gray-700 dark:text-gray-300">
                              DCF:{' '}
                              <span className="font-semibold">{dc.pct}%</span> →
                              contribution ≈{' '}
                              <span className="font-semibold">₹{dc.value}</span>
                            </p>
                            <p className="text-gray-700 dark:text-gray-300">
                              Relative:{' '}
                              <span className="font-semibold">{rc.pct}%</span> →
                              contribution ≈{' '}
                              <span className="font-semibold">₹{rc.value}</span>
                            </p>
                            <p className="text-gray-700 dark:text-gray-300">
                              Scenario:{' '}
                              <span className="font-semibold">{sc.pct}%</span> →
                              contribution ≈{' '}
                              <span className="font-semibold">₹{sc.value}</span>
                            </p>
                            <p className="mt-3 text-xs text-gray-600 dark:text-gray-400 italic">
                              Formula (approx): target ≈ α×DCF + β×Relative +
                              γ×Scenario (then risk overlay)
                            </p>
                          </div>
                        )
                      })()}
                    </div>
                  </div>
                )}

                {infoType === 'rating' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 dark:bg-gray-700/50 rounded-xl">
                      <p className="font-semibold text-gray-900 dark:text-white mb-2">
                        RateStock Algorithm
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        RateStock evaluates a stock by peer comparison (50%) and
                        trend analysis (40%), then rounds the result to two
                        decimals.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <span className="text-gray-700 dark:text-gray-300">
                          Peer comparison score
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatNumber(
                            selectedStock.peerComparisonScore ??
                              selectedStock.peerScore ??
                              '-'
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <span className="text-gray-700 dark:text-gray-300">
                          Trend analysis score
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatNumber(
                            selectedStock.trendScore ??
                              selectedStock.trendAnalysisScore ??
                              '-'
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <span className="text-gray-700 dark:text-gray-300">
                          Final rating
                        </span>
                        <span className="font-bold text-green-600 dark:text-green-400 text-lg">
                          {formatNumber(selectedStock.stockRate)}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 italic p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      Approx formula: rating ≈ 0.5×peer + 0.4×trend (+ 0.1×other
                      adjustments)
                    </p>
                  </div>
                )}

                {infoType === 'fscore' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 dark:bg-gray-700/50 rounded-xl">
                      <p className="font-semibold text-gray-900 dark:text-white mb-2">
                        GenerateFScore
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        F-Score sums profitability, leverage and operating
                        efficiency. If any category fails, result may be -1.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <span className="text-gray-700 dark:text-gray-300">
                          Profitability score
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatNumber(
                            selectedStock.profitabilityScore ??
                              selectedStock.profitScore ??
                              '-'
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <span className="text-gray-700 dark:text-gray-300">
                          Leverage score
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatNumber(
                            selectedStock.leverageScore ??
                              selectedStock.leverage ??
                              '-'
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <span className="text-gray-700 dark:text-gray-300">
                          Operating efficiency
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatNumber(
                            selectedStock.operatingEfficiencyScore ??
                              selectedStock.operatingEfficiency ??
                              '-'
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <span className="text-gray-700 dark:text-gray-300">
                          Final F-Score
                        </span>
                        <span className="font-bold text-green-600 dark:text-green-400 text-lg">
                          {selectedStock.fScore ?? '-'}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 italic p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      Component values and weights are calculated based on
                      financial statements and industry benchmarks.
                    </p>
                  </div>
                )}

                <div className="mt-6 flex gap-3 justify-end">
                  <a
                    href={selectedStock.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View Source
                  </a>
                  <button
                    onClick={() => {
                      setSelectedStock(null)
                      setInfoType(null)
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-primaryColor to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StocksPage
