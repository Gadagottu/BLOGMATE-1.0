import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { blogAPI } from '../services/api'
import toast from 'react-hot-toast'
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  Tag,
  Loader2,
  Share2
} from 'lucide-react'

const BlogViewer = () => {
  const { domain, slug } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [headings, setHeadings] = useState([])

  useEffect(() => {
    fetchBlog()
  }, [domain, slug])

  const fetchBlog = async () => {
    try {
      const data = await blogAPI.getBlog(domain, slug)
      setBlog(data)
      extractHeadings(data.content)
    } catch (error) {
      toast.error('Failed to load blog')
    } finally {
      setLoading(false)
    }
  }

  const extractHeadings = (content) => {
    const headingRegex = /^#{1,3}\s+(.+)$/gm
    const matches = [...content.matchAll(headingRegex)]
    const extracted = matches.map((match, index) => ({
      id: `heading-${index}`,
      text: match[1],
      level: match[0].split('#').length - 1
    }))
    setHeadings(extracted)
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied to clipboard!')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-neon-purple" />
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h2 className="text-2xl text-gray-400">Blog not found</h2>
        <Link to="/blogs" className="text-neon-purple hover:underline mt-4 inline-block">
          ← Back to blogs
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link 
          to="/blogs" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-neon-purple transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to blogs
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3"
        >
          <div className="glass-card p-8 lg:p-12">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neon-purple/20 text-neon-purple">
                  {blog.metadata.category.toUpperCase()}
                </span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold gradient-text mb-4">
                {blog.metadata.title}
              </h1>

              <p className="text-xl text-gray-400 mb-6">
                {blog.metadata.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {blog.metadata.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {blog.metadata.readTime}
                </div>
                {blog.metadata.tags && (
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    {blog.metadata.tags.join(', ')}
                  </div>
                )}
                <button
                  onClick={handleShare}
                  className="ml-auto flex items-center gap-2 text-neon-purple hover:text-neon-blue transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            <div className="border-t border-dark-border pt-8">
              <div className="markdown-content">
                <ReactMarkdown>{blog.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sidebar - Table of Contents */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="glass-card p-6 sticky top-8">
            <h3 className="text-lg font-bold mb-4 text-neon-purple">
              Table of Contents
            </h3>
            {headings.length > 0 ? (
              <nav className="space-y-2">
                {headings.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className={`block text-sm hover:text-neon-purple transition-colors ${
                      heading.level === 1 ? 'font-semibold' : 
                      heading.level === 2 ? 'pl-4 text-gray-400' : 
                      'pl-8 text-gray-500'
                    }`}
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
            ) : (
              <p className="text-sm text-gray-500">No headings found</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default BlogViewer
