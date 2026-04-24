import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './layouts/Layout'
import Dashboard from './pages/Dashboard'
import BlogList from './pages/BlogList'
import BlogViewer from './pages/BlogViewer'
import GraphView from './pages/GraphView'

function App() {
  return (
    <Router>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#fff',
            border: '1px solid #334155',
          },
          success: {
            iconTheme: {
              primary: '#a855f7',
              secondary: '#fff',
            },
          },
        }}
      />
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/blogs" element={<BlogList />} />
          <Route path="/blog/:domain/:slug" element={<BlogViewer />} />
          <Route path="/system" element={<GraphView />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
