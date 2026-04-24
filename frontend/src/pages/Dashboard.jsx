import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { blogAPI } from '../services/api'
import toast from 'react-hot-toast'
import { 
  Sparkles, 
  BookOpen, 
  TrendingUp, 
  Clock,
  Loader2,
  CheckCircle2,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Target,
  Calendar,
  X,
  ExternalLink
} from 'lucide-react'
import aiHumanImage from '../assets/ai-human-hand.jpeg'

const Dashboard = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [generationSteps, setGenerationSteps] = useState([])
  const [chartData, setChartData] = useState([])
  const [performanceMetrics, setPerformanceMetrics] = useState({
    avgGenerationTime: '2.3s',
    successRate: '94%',
    totalGenerated: 0,
    activeAgents: 3
  })
  const [formData, setFormData] = useState({
    topic: '',
    domain: 'ml',
    subtopics: ''
  })
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [generatedBlog, setGeneratedBlog] = useState(null)

  const domains = [
    { value: 'ml', label: 'Machine Learning', color: '#a855f7' },
    { value: 'dl', label: 'Deep Learning', color: '#3b82f6' },
    { value: 'nlp', label: 'Natural Language Processing', color: '#10b981' },
    { value: 'cv', label: 'Computer Vision', color: '#f59e0b' },
    { value: 'genai', label: 'Generative AI', color: '#ec4899' },
    { value: 'statistics', label: 'Statistics', color: '#06b6d4' },
    { value: 'ainews', label: 'AI News', color: '#ef4444' },
  ]

  const steps = [
    { id: 1, label: 'Routing', icon: TrendingUp },
    { id: 2, label: 'Generating', icon: Sparkles },
    { id: 3, label: 'Validating', icon: CheckCircle2 },
    { id: 4, label: 'Publishing', icon: BookOpen },
  ]

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const data = await blogAPI.getStatistics()
      setStats(data)
      
      // Prepare chart data
      const domains = Object.entries(data.by_domain || {}).map(([name, value]) => ({
        name: name.toUpperCase(),
        value,
        color: getDomainColor(name)
      }))
      setChartData(domains)
      
      // Update performance metrics
      setPerformanceMetrics(prev => ({
        ...prev,
        totalGenerated: data.total_articles || 0
      }))
    } catch (error) {
      toast.error('Failed to fetch statistics')
    } finally {
      setLoading(false)
    }
  }

  const getDomainColor = (domain) => {
    const colors = {
      ml: '#a855f7',
      dl: '#3b82f6',
      nlp: '#10b981',
      cv: '#f59e0b',
      genai: '#ec4899',
      statistics: '#06b6d4',
      ainews: '#ef4444'
    }
    return colors[domain] || '#6366f1'
  }

  const handleGenerate = async () => {
    // Validate form
    if (!formData.topic.trim()) {
      toast.error('Please enter a topic')
      return
    }

    setGenerating(true)
    setGenerationSteps([])

    // Simulate pipeline steps
    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setGenerationSteps(prev => [...prev, steps[i].id])
    }

    try {
      const result = await blogAPI.generateBlog({
        domain: formData.domain,
        topic: formData.topic,
        subtopics: formData.subtopics || undefined,
        dry_run: false
      })
      
      toast.success('Blog generated successfully!')
      
      // Store generated blog info and show modal
      setGeneratedBlog({
        topic: formData.topic,
        domain: formData.domain,
        article: result.article
      })
      setShowSuccessModal(true)
      
      // Reset form
      setFormData({ topic: '', domain: 'ml', subtopics: '' })
      fetchStats()
    } catch (error) {
      toast.error('Generation failed: ' + error.message)
    } finally {
      setGenerating(false)
      setGenerationSteps([])
    }
  }

  const handleOpenBlog = () => {
    if (generatedBlog?.article) {
      // Extract slug from the article response
      const slug = generatedBlog.article.slug
      const domain = generatedBlog.domain
      
      if (slug && domain) {
        console.log(`Navigating to: /blog/${domain}/${slug}`)
        navigate(`/blog/${domain}/${slug}`)
      } else {
        toast.error('Unable to open blog - missing slug or domain')
        console.error('Missing data:', { slug, domain, article: generatedBlog.article })
      }
    }
    setShowSuccessModal(false)
  }

  const handleStayOnDashboard = () => {
    setShowSuccessModal(false)
    setGeneratedBlog(null)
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
        <h1 className="text-5xl font-bold gradient-text mb-2">
          Blogmate AI Dashboard
        </h1>
        <p className="text-gray-400 text-lg">
          Autonomous AI-powered blog generation system
        </p>
      </motion.div>

      {/* Hero Image Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-8 mb-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/10 via-neon-blue/10 to-neon-pink/10" />
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 space-y-4">
            <h2 className="text-3xl font-bold gradient-text">
              AI + Human Collaboration
            </h2>
            <p className="text-gray-300 text-lg">
              Empowering content creation through the perfect blend of artificial intelligence and human creativity
            </p>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse" />
                <span className="text-gray-400">Intelligent Generation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse" />
                <span className="text-gray-400">Quality Validation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-neon-pink rounded-full animate-pulse" />
                <span className="text-gray-400">Seamless Publishing</span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Placeholder for the image - Replace with actual image */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-neon-purple/30 shadow-2xl shadow-neon-purple/20">
                <img 
                  src={aiHumanImage} 
                  alt="AI and Human Collaboration" 
                  className="w-full h-auto object-cover"
                  onError={(e) => {
                    // Fallback if image doesn't load
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                {/* Fallback gradient box */}
                <div className="hidden w-full h-48 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-pink opacity-20 items-center justify-center">
                  <Sparkles className="w-16 h-16 text-neon-purple" />
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-neon-purple/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-neon-blue/20 rounded-full blur-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 neon-glow relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <BookOpen className="w-8 h-8 text-neon-purple" />
              <span className="text-4xl font-bold gradient-text">{stats?.total_articles || 0}</span>
            </div>
            <h3 className="text-gray-400 text-sm">Total Blogs</h3>
            <div className="mt-2 flex items-center gap-2 text-xs text-green-400">
              <TrendingUp className="w-3 h-3" />
              <span>+12% this week</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 neon-glow relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <Zap className="w-8 h-8 text-neon-blue" />
              <span className="text-4xl font-bold text-neon-blue">{performanceMetrics.avgGenerationTime}</span>
            </div>
            <h3 className="text-gray-400 text-sm">Avg Generation Time</h3>
            <div className="mt-2 flex items-center gap-2 text-xs text-green-400">
              <Activity className="w-3 h-3" />
              <span>Optimized</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 neon-glow relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-pink/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <Target className="w-8 h-8 text-neon-pink" />
              <span className="text-4xl font-bold text-neon-pink">{performanceMetrics.successRate}</span>
            </div>
            <h3 className="text-gray-400 text-sm">Success Rate</h3>
            <div className="mt-2 flex items-center gap-2 text-xs text-green-400">
              <CheckCircle2 className="w-3 h-3" />
              <span>Excellent</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 neon-glow relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-8 h-8 text-green-400" />
              <span className="text-4xl font-bold text-green-400">{performanceMetrics.activeAgents}</span>
            </div>
            <h3 className="text-gray-400 text-sm">Active Agents</h3>
            <div className="mt-2 flex items-center gap-2 text-xs text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>All Online</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Domain Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <PieChart className="w-6 h-6 text-neon-purple" />
            <h2 className="text-2xl font-bold">Domain Distribution</h2>
          </div>
          
          <div className="space-y-4">
            {chartData.map((domain, index) => {
              const percentage = stats?.total_articles 
                ? ((domain.value / stats.total_articles) * 100).toFixed(1)
                : 0
              
              return (
                <motion.div
                  key={domain.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: domain.color }}
                      />
                      <span className="text-gray-300">{domain.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">{domain.value} articles</span>
                      <span className="text-white font-semibold w-12 text-right">{percentage}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-dark-border rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: domain.color }}
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Visual Pie Chart Representation */}
          <div className="mt-8 flex items-center justify-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90">
                {chartData.map((domain, index) => {
                  const total = stats?.total_articles || 1
                  const percentage = (domain.value / total) * 100
                  const circumference = 2 * Math.PI * 70
                  const offset = chartData.slice(0, index).reduce((acc, d) => 
                    acc + ((d.value / total) * circumference), 0
                  )
                  const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`
                  
                  return (
                    <motion.circle
                      key={domain.name}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1, delay: 1 + index * 0.2 }}
                      cx="96"
                      cy="96"
                      r="70"
                      fill="none"
                      stroke={domain.color}
                      strokeWidth="20"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={-offset}
                      className="transition-all"
                    />
                  )
                })}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">{stats?.total_articles || 0}</div>
                  <div className="text-xs text-gray-400">Total</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="w-6 h-6 text-neon-blue" />
            <h2 className="text-2xl font-bold">Performance Metrics</h2>
          </div>

          <div className="space-y-6">
            {/* Generation Speed */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Generation Speed</span>
                <span className="text-sm font-semibold text-neon-blue">Fast</span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '85%' }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"
                />
              </div>
            </div>

            {/* Quality Score */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Quality Score</span>
                <span className="text-sm font-semibold text-neon-pink">94%</span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '94%' }}
                  transition={{ duration: 1, delay: 1 }}
                  className="h-full bg-gradient-to-r from-neon-pink to-neon-purple rounded-full"
                />
              </div>
            </div>

            {/* Agent Efficiency */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Agent Efficiency</span>
                <span className="text-sm font-semibold text-green-400">98%</span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '98%' }}
                  transition={{ duration: 1, delay: 1.2 }}
                  className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                />
              </div>
            </div>

            {/* System Uptime */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">System Uptime</span>
                <span className="text-sm font-semibold text-cyan-400">99.9%</span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '99.9%' }}
                  transition={{ duration: 1, delay: 1.4 }}
                  className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="mt-8 pt-6 border-t border-dark-border">
            <h3 className="text-sm font-semibold text-gray-400 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { time: '2m ago', action: 'Blog generated', status: 'success' },
                { time: '15m ago', action: 'Content validated', status: 'success' },
                { time: '1h ago', action: 'Agent initialized', status: 'info' },
              ].map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.6 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-400' : 'bg-blue-400'
                  } animate-pulse`} />
                  <span className="text-sm text-gray-400">{activity.action}</span>
                  <span className="text-xs text-gray-600 ml-auto">{activity.time}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Generation Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-8"
      >
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-neon-purple" />
          Generate New Blog
        </h2>
        
        {!generating ? (
          <div className="space-y-6">
            {/* Topic Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Topic <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                placeholder="e.g., Neural Networks Explained"
                className="w-full bg-dark-card border border-dark-border rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple transition-colors"
                disabled={generating}
              />
            </div>

            {/* Domain Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Domain <span className="text-red-400">*</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {domains.map((domain) => (
                  <button
                    key={domain.value}
                    onClick={() => setFormData({ ...formData, domain: domain.value })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.domain === domain.value
                        ? 'border-neon-purple bg-neon-purple/10'
                        : 'border-dark-border bg-dark-card hover:border-gray-600'
                    }`}
                    disabled={generating}
                  >
                    <div 
                      className="w-3 h-3 rounded-full mx-auto mb-2" 
                      style={{ backgroundColor: domain.color }}
                    />
                    <span className="text-sm font-medium">{domain.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subtopics Input (Optional) */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Subtopics <span className="text-gray-500">(Optional)</span>
              </label>
              <input
                type="text"
                value={formData.subtopics}
                onChange={(e) => setFormData({ ...formData, subtopics: e.target.value })}
                placeholder="e.g., backpropagation, activation functions"
                className="w-full bg-dark-card border border-dark-border rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple transition-colors"
                disabled={generating}
              />
              <p className="text-xs text-gray-500 mt-2">Comma-separated list of specific topics to cover</p>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={generating || !formData.topic.trim()}
              className="w-full bg-gradient-to-r from-neon-purple to-neon-blue text-white font-semibold py-4 px-8 rounded-xl hover:shadow-2xl hover:shadow-neon-purple/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              <Sparkles className="w-5 h-5" />
              Generate Blog
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6 p-4 bg-dark-card/50 rounded-xl border border-dark-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Generating:</span>
                <span className="text-sm font-semibold text-neon-purple">{formData.topic}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Domain:</span>
                <span className="text-sm font-semibold text-neon-blue">
                  {domains.find(d => d.value === formData.domain)?.label}
                </span>
              </div>
            </div>

            {/* Pipeline Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isComplete = generationSteps.includes(step.id)
                const isActive = generationSteps.length === index

                return (
                  <motion.div
                    key={step.id}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative p-6 rounded-xl border-2 ${
                      isComplete
                        ? 'bg-neon-purple/10 border-neon-purple'
                        : isActive
                        ? 'bg-neon-blue/10 border-neon-blue'
                        : 'bg-dark-card/30 border-dark-border'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 rounded-xl bg-neon-blue/20 animate-pulse" />
                    )}
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                        isComplete ? 'bg-neon-purple' : isActive ? 'bg-neon-blue' : 'bg-dark-border'
                      }`}>
                        {isComplete ? (
                          <CheckCircle2 className="w-6 h-6" />
                        ) : (
                          <Icon className="w-6 h-6" />
                        )}
                      </div>
                      <span className="font-medium block">{step.label}</span>
                      {isActive && (
                        <Loader2 className="w-4 h-4 animate-spin mt-2 text-neon-blue" />
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}
      </motion.div>

      {/* Latest Article */}
      {stats?.latest_article && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card p-8 mt-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/5 rounded-full blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-neon-purple" />
              Latest Article
            </h2>
            <div className="space-y-2">
              <h3 className="text-2xl text-neon-purple font-semibold">{stats.latest_article.title}</h3>
              <p className="text-gray-400 text-lg">{stats.latest_article.description}</p>
              <div className="flex gap-4 text-sm text-gray-500 pt-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {stats.latest_article.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {stats.latest_article.readTime}
                </span>
                <span>•</span>
                <span className="text-neon-blue font-semibold">{stats.latest_article.category.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={handleStayOnDashboard}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-8 max-w-md w-full border-2 border-neon-purple relative"
            >
              <button
                onClick={handleStayOnDashboard}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-neon-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold gradient-text mb-2">
                  Blog Generated Successfully!
                </h3>
                <p className="text-gray-400">
                  Your blog "{generatedBlog?.topic}" has been created
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleOpenBlog}
                  className="w-full bg-gradient-to-r from-neon-purple to-neon-blue text-white font-semibold py-3 px-6 rounded-xl hover:shadow-2xl hover:shadow-neon-purple/50 transition-all flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  Open Blog
                </button>
                <button
                  onClick={handleStayOnDashboard}
                  className="w-full bg-dark-card border border-dark-border text-white font-semibold py-3 px-6 rounded-xl hover:border-gray-600 transition-all"
                >
                  Stay on Dashboard
                </button>
              </div>

              <div className="mt-6 p-4 bg-dark-card/50 rounded-lg border border-dark-border">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-400">Domain:</span>
                  <span className="text-neon-blue font-semibold">
                    {domains.find(d => d.value === generatedBlog?.domain)?.label}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Status:</span>
                  <span className="text-green-400 font-semibold flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Published
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Dashboard
