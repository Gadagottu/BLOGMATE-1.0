import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { blogAPI } from '../services/api'
import toast from 'react-hot-toast'
import { 
  Search, 
  Filter, 
  Clock, 
  Calendar,
  Loader2,
  BookOpen,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const BlogList = () => {
  const [blogs, setBlogs] = useState([])
  const [filteredBlogs, setFilteredBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDomain, setSelectedDomain] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const blogsPerPage = 9

  const domains = [
    { value: 'all', label: 'All Domains', color: 'purple' },
    { value: 'ml', label: 'Machine Learning', color: 'blue' },
    { value: 'dl', label: 'Deep Learning', color: 'pink' },
    { value: 'nlp', label: 'NLP', color: 'green' },
    { value: 'cv', label: 'Computer Vision', color: 'yellow' },
    { value: 'genai', label: 'Generative AI', color: 'red' },
    { value: 'statistics', label: 'Statistics', color: 'indigo' },
    { value: 'ainews', label: 'AI News', color: 'cyan' },
  ]

  useEffect(() => {
    fetchBlogs()
  }, [])

  useEffect(() => {
    filterBlogs()
    setCurrentPage(1) // Reset to first page when filters change
  }, [searchTerm, selectedDomain, blogs])

  const fetchBlogs = async () => {
    try {
      const data = await blogAPI.getAllBlogs()
      // API returns { total, blogs }, we need the blogs array
      const blogsArray = data.blogs || []
      
      // Sort by date (latest first)
      const sortedBlogs = blogsArray.sort((a, b) => {
        const dateA = new Date(a.date)
        const dateB = new Date(b.date)
        return dateB - dateA // Descending order (latest first)
      })
      
      setBlogs(sortedBlogs)
      setFilteredBlogs(sortedBlogs)
    } catch (error) {
      toast.error('Failed to fetch blogs')
      console.error('Error fetching blogs:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterBlogs = () => {
    let filtered = blogs

    if (selectedDomain !== 'all') {
      filtered = filtered.filter(blog => blog.category === selectedDomain)
    }

    if (searchTerm) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Sort filtered results by date (latest first)
    filtered.sort((a, b) => {
      const dateA = new Date(a.date)
      const dateB = new Date(b.date)
      return dateB - dateA
    })

    setFilteredBlogs(filtered)
  }

  // Pagination calculations
  const indexOfLastBlog = currentPage * blogsPerPage
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage
  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog)
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-neon-purple" />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-5xl font-bold gradient-text mb-2">Blog Explorer</h1>
        <p className="text-gray-400 text-lg">
          Discover AI-generated technical articles
        </p>
      </motion.div>

      {/* Filters */}
      <div className="glass-card p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-dark-card border border-dark-border rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple transition-colors"
            />
          </div>

          {/* Domain Filter */}
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="bg-dark-card border border-dark-border rounded-xl pl-12 pr-8 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors appearance-none cursor-pointer"
            >
              {domains.map(domain => (
                <option key={domain.value} value={domain.value}>
                  {domain.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-400">
          Showing {filteredBlogs.length} of {blogs.length} articles
        </div>
      </div>

      {/* Blog Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl text-gray-400">No blogs found</h3>
          <p className="text-gray-500 mt-2">Try adjusting your filters</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {currentBlogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <Link to={`/blog/${blog.category}/${blog.id.split('/').pop().replace('.md', '')}`}>
                  <div className="glass-card p-6 h-full hover:border-neon-purple transition-all cursor-pointer group">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-neon-${
                        domains.find(d => d.value === blog.category)?.color || 'purple'
                      }/20 text-neon-${
                        domains.find(d => d.value === blog.category)?.color || 'purple'
                      }`}>
                        {blog.category.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-neon-purple transition-colors line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                      {blog.description}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {blog.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {blog.readTime}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-400">
                  Showing {indexOfFirstBlog + 1} to {Math.min(indexOfLastBlog, filteredBlogs.length)} of {filteredBlogs.length} articles
                </div>

                <div className="flex items-center gap-2">
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-dark-border hover:border-neon-purple transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-dark-border"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {/* Page Numbers */}
                  <div className="flex items-center gap-2">
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNumber = index + 1
                      
                      // Show first page, last page, current page, and pages around current
                      if (
                        pageNumber === 1 ||
                        pageNumber === totalPages ||
                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={pageNumber}
                            onClick={() => handlePageChange(pageNumber)}
                            className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                              currentPage === pageNumber
                                ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white'
                                : 'border border-dark-border hover:border-neon-purple'
                            }`}
                          >
                            {pageNumber}
                          </button>
                        )
                      } else if (
                        pageNumber === currentPage - 2 ||
                        pageNumber === currentPage + 2
                      ) {
                        return <span key={pageNumber} className="text-gray-600">...</span>
                      }
                      return null
                    })}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-dark-border hover:border-neon-purple transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-dark-border"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </>
      )}
    </div>
  )
}

export default BlogList
