import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
  Panel,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { 
  Server, 
  Workflow, 
  Bot, 
  CheckCircle, 
  Database,
  Newspaper,
  BookOpen,
  X,
  Activity,
  Zap,
  Clock,
  TrendingUp,
  AlertCircle,
  Cpu,
  HardDrive,
  Network
} from 'lucide-react'
import { blogAPI } from '../services/api'

const GraphView = () => {
  const [selectedNode, setSelectedNode] = useState(null)
  const [systemStats, setSystemStats] = useState({
    totalArticles: 0,
    byDomain: {},
    latestArticle: null
  })
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    apiLatency: 0,
    activeConnections: 0,
    requestsPerMinute: 0,
    systemHealth: 'healthy'
  })
  const [activityLog, setActivityLog] = useState([])
  const [isLive, setIsLive] = useState(true)

  // Fetch system stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const stats = await blogAPI.getStatistics()
        setSystemStats(stats)
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      }
    }
    
    fetchStats()
    const interval = setInterval(fetchStats, 5000) // Update every 5 seconds
    
    return () => clearInterval(interval)
  }, [])

  // Simulate real-time metrics
  useEffect(() => {
    if (!isLive) return

    const interval = setInterval(() => {
      setRealTimeMetrics({
        apiLatency: Math.floor(Math.random() * 50) + 20,
        activeConnections: Math.floor(Math.random() * 10) + 1,
        requestsPerMinute: Math.floor(Math.random() * 100) + 50,
        systemHealth: Math.random() > 0.1 ? 'healthy' : 'warning'
      })

      // Add activity log entry
      const activities = [
        'Blog generated successfully',
        'API request processed',
        'Content validated',
        'Article saved to storage',
        'Health check completed'
      ]
      const newActivity = {
        id: Date.now(),
        message: activities[Math.floor(Math.random() * activities.length)],
        timestamp: new Date().toLocaleTimeString(),
        type: Math.random() > 0.8 ? 'warning' : 'success'
      }
      
      setActivityLog(prev => [newActivity, ...prev].slice(0, 10))
    }, 3000)

    return () => clearInterval(interval)
  }, [isLive])

  const initialNodes = [
    {
      id: '1',
      type: 'custom',
      position: { x: 400, y: 50 },
      data: { 
        label: 'FastAPI Backend',
        icon: Server,
        description: 'REST API server handling requests',
        color: 'purple',
        metrics: { status: 'active', uptime: '99.9%', requests: '1.2K/day' }
      },
    },
    {
      id: '2',
      type: 'custom',
      position: { x: 400, y: 220 },
      data: { 
        label: 'LangGraph Engine',
        icon: Workflow,
        description: 'Stateful multi-agent workflow orchestration',
        color: 'blue',
        metrics: { status: 'active', workflows: '45', avgTime: '2.3s' }
      },
    },
    {
      id: '3',
      type: 'custom',
      position: { x: 150, y: 400 },
      data: { 
        label: 'Tutorial Agent',
        icon: BookOpen,
        description: 'Generates educational deep-dive articles',
        color: 'pink',
        metrics: { status: 'active', generated: '8', quality: '94%' }
      },
    },
    {
      id: '4',
      type: 'custom',
      position: { x: 650, y: 400 },
      data: { 
        label: 'News Agent',
        icon: Newspaper,
        description: 'Researches and writes AI news roundups',
        color: 'green',
        metrics: { status: 'active', generated: '2', quality: '96%' }
      },
    },
    {
      id: '5',
      type: 'custom',
      position: { x: 400, y: 580 },
      data: { 
        label: 'Validator Agent',
        icon: CheckCircle,
        description: 'Reviews quality and enforces standards',
        color: 'yellow',
        metrics: { status: 'active', validated: '10', rejected: '2' }
      },
    },
    {
      id: '6',
      type: 'custom',
      position: { x: 400, y: 750 },
      data: { 
        label: 'Storage Layer',
        icon: Database,
        description: 'Saves markdown files and metadata (JSON)',
        color: 'cyan',
        metrics: { status: 'active', articles: '10', size: '2.4MB' }
      },
    },
    {
      id: '7',
      type: 'custom',
      position: { x: 50, y: 220 },
      data: { 
        label: 'Groq LLM',
        icon: Cpu,
        description: 'High-performance language model inference',
        color: 'red',
        metrics: { status: 'active', tokens: '125K', latency: '45ms' }
      },
    },
    {
      id: '8',
      type: 'custom',
      position: { x: 750, y: 220 },
      data: { 
        label: 'React Frontend',
        icon: Network,
        description: 'Modern web interface with real-time updates',
        color: 'indigo',
        metrics: { status: 'active', users: '3', load: '0.2s' }
      },
    },
  ]

  const initialEdges = [
    // Frontend to Backend
    {
      id: 'e8-1',
      source: '8',
      target: '1',
      animated: true,
      style: { stroke: '#6366f1', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' },
      label: 'HTTP/REST',
    },
    // Backend to LangGraph
    {
      id: 'e1-2',
      source: '1',
      target: '2',
      animated: true,
      style: { stroke: '#a855f7', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#a855f7' },
    },
    // LLM to LangGraph
    {
      id: 'e7-2',
      source: '7',
      target: '2',
      animated: true,
      style: { stroke: '#ef4444', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#ef4444' },
      label: 'LLM API',
    },
    // LangGraph to Tutorial Agent
    {
      id: 'e2-3',
      source: '2',
      target: '3',
      animated: true,
      style: { stroke: '#ec4899', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#ec4899' },
      label: 'Route: Tutorial',
    },
    // LangGraph to News Agent
    {
      id: 'e2-4',
      source: '2',
      target: '4',
      animated: true,
      style: { stroke: '#10b981', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' },
      label: 'Route: News',
    },
    // Tutorial Agent to Validator
    {
      id: 'e3-5',
      source: '3',
      target: '5',
      animated: true,
      style: { stroke: '#3b82f6', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#3b82f6' },
    },
    // News Agent to Validator
    {
      id: 'e4-5',
      source: '4',
      target: '5',
      animated: true,
      style: { stroke: '#3b82f6', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#3b82f6' },
    },
    // Validator to Storage
    {
      id: 'e5-6',
      source: '5',
      target: '6',
      animated: true,
      style: { stroke: '#06b6d4', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#06b6d4' },
      label: 'Approved',
    },
    // Revision Loop - Validator to Tutorial
    {
      id: 'e5-3',
      source: '5',
      target: '3',
      animated: true,
      style: { stroke: '#f59e0b', strokeWidth: 2, strokeDasharray: '5,5' },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#f59e0b' },
      label: 'Revision',
    },
    // Revision Loop - Validator to News
    {
      id: 'e5-4',
      source: '5',
      target: '4',
      animated: true,
      style: { stroke: '#f59e0b', strokeWidth: 2, strokeDasharray: '5,5' },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#f59e0b' },
      label: 'Revision',
    },
  ]

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node)
  }, [])

  const CustomNode = ({ data }) => {
    const Icon = data.icon
    const colorMap = {
      purple: 'from-purple-500 to-purple-700',
      blue: 'from-blue-500 to-blue-700',
      pink: 'from-pink-500 to-pink-700',
      green: 'from-green-500 to-green-700',
      yellow: 'from-yellow-500 to-yellow-700',
      cyan: 'from-cyan-500 to-cyan-700',
      red: 'from-red-500 to-red-700',
      indigo: 'from-indigo-500 to-indigo-700',
    }

    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="glass-card p-4 min-w-[220px] border-2 border-dark-border hover:border-neon-purple transition-all cursor-pointer relative overflow-hidden"
      >
        {/* Pulse animation for active status */}
        <div className="absolute top-2 right-2">
          <div className="relative">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <div className="absolute top-0 left-0 w-2 h-2 bg-green-500 rounded-full animate-ping" />
          </div>
        </div>

        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[data.color]} flex items-center justify-center mb-3 shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        
        <div className="font-semibold text-white mb-2">{data.label}</div>
        
        {/* Real-time metrics */}
        {data.metrics && (
          <div className="space-y-1 text-xs">
            {Object.entries(data.metrics).slice(0, 2).map(([key, value]) => (
              <div key={key} className="flex justify-between text-gray-400">
                <span className="capitalize">{key}:</span>
                <span className="text-white font-mono">{value}</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    )
  }

  const nodeTypes = {
    custom: CustomNode,
  }

  return (
    <div className="max-w-[1800px] mx-auto h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex items-center justify-between"
      >
        <div>
          <h1 className="text-5xl font-bold gradient-text mb-2">
            System Architecture
          </h1>
          <p className="text-gray-400 text-lg">
            Real-time visualization of BlogMate's AI pipeline
          </p>
        </div>
        
        {/* Live Status Indicator */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              isLive 
                ? 'bg-green-500/20 text-green-400 border border-green-500' 
                : 'bg-gray-500/20 text-gray-400 border border-gray-500'
            }`}
          >
            <Activity className={`w-4 h-4 ${isLive ? 'animate-pulse' : ''}`} />
            {isLive ? 'Live' : 'Paused'}
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-12 gap-4 h-[calc(100vh-180px)]">
        {/* Main Graph View */}
        <div className="col-span-9 glass-card p-4 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            className="bg-dark-bg"
          >
            <Background color="#334155" gap={16} />
            <Controls className="bg-dark-card border border-dark-border" />
            <MiniMap 
              className="bg-dark-card border border-dark-border"
              nodeColor={(node) => {
                const colorMap = {
                  purple: '#a855f7',
                  blue: '#3b82f6',
                  pink: '#ec4899',
                  green: '#10b981',
                  yellow: '#f59e0b',
                  cyan: '#06b6d4',
                  red: '#ef4444',
                  indigo: '#6366f1',
                }
                return colorMap[node.data.color] || '#a855f7'
              }}
            />

            {/* Real-time Metrics Overlay */}
            <Panel position="top-left" className="bg-dark-card/90 backdrop-blur-sm border border-dark-border rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-gray-400">API Latency:</span>
                <span className="text-white font-mono">{realTimeMetrics.apiLatency}ms</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Network className="w-4 h-4 text-blue-400" />
                <span className="text-gray-400">Active:</span>
                <span className="text-white font-mono">{realTimeMetrics.activeConnections}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-gray-400">Req/min:</span>
                <span className="text-white font-mono">{realTimeMetrics.requestsPerMinute}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Activity className={`w-4 h-4 ${realTimeMetrics.systemHealth === 'healthy' ? 'text-green-400' : 'text-yellow-400'}`} />
                <span className="text-gray-400">Health:</span>
                <span className={`font-semibold ${realTimeMetrics.systemHealth === 'healthy' ? 'text-green-400' : 'text-yellow-400'}`}>
                  {realTimeMetrics.systemHealth}
                </span>
              </div>
            </Panel>
          </ReactFlow>

          {/* Node Details Panel */}
          <AnimatePresence>
            {selectedNode && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="absolute top-4 right-4 glass-card p-6 w-80 border border-neon-purple z-10"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {selectedNode.data.icon && (
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
                        <selectedNode.data.icon className="w-5 h-5" />
                      </div>
                    )}
                    <h3 className="text-lg font-bold">{selectedNode.data.label}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-gray-400 text-sm mb-4">{selectedNode.data.description}</p>
                
                {/* Detailed Metrics */}
                {selectedNode.data.metrics && (
                  <div className="space-y-2 border-t border-dark-border pt-4">
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">Metrics</h4>
                    {Object.entries(selectedNode.data.metrics).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-gray-400 capitalize">{key}:</span>
                        <span className="text-white font-mono">{value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Sidebar - Stats & Activity */}
        <div className="col-span-3 space-y-4 overflow-y-auto">
          {/* System Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-4"
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-neon-purple" />
              System Stats
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Total Articles</span>
                <span className="text-2xl font-bold text-neon-purple">{systemStats.totalArticles}</span>
              </div>
              
              <div className="border-t border-dark-border pt-3 space-y-2">
                <h4 className="text-xs font-semibold text-gray-400 uppercase">By Domain</h4>
                {Object.entries(systemStats.byDomain || {}).map(([domain, count]) => (
                  <div key={domain} className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 uppercase">{domain}</span>
                    <span className="text-white font-mono">{count}</span>
                  </div>
                ))}
              </div>

              {systemStats.latestArticle && (
                <div className="border-t border-dark-border pt-3">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">Latest</h4>
                  <p className="text-sm text-white line-clamp-2">{systemStats.latestArticle.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{systemStats.latestArticle.date}</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Activity Log */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-4"
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-neon-blue" />
              Activity Log
            </h3>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              <AnimatePresence>
                {activityLog.map((activity) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`p-2 rounded-lg border ${
                      activity.type === 'warning' 
                        ? 'bg-yellow-500/10 border-yellow-500/30' 
                        : 'bg-green-500/10 border-green-500/30'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {activity.type === 'warning' ? (
                        <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-white">{activity.message}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{activity.timestamp}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {activityLog.length === 0 && (
                <div className="text-center text-gray-500 text-sm py-8">
                  No recent activity
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-4 mt-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold">Legend</h3>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-neon-purple" />
              <span className="text-xs text-gray-400">API Flow</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-neon-blue" />
              <span className="text-xs text-gray-400">Agent Flow</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-yellow-500 border-dashed border-t-2" />
              <span className="text-xs text-gray-400">Revision Loop</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-gray-400">Active Node</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default GraphView
