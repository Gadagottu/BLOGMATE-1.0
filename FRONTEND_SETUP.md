# Blogmate Frontend Setup Guide

## 🎨 New React Frontend

The frontend has been completely rebuilt with modern React and a premium AI SaaS dashboard design.

## ✨ Features

- **Modern Dark Theme** - Glassmorphism cards with neon glow effects
- **Smooth Animations** - Framer Motion for buttery transitions
- **Interactive System Graph** - Visualize the AI pipeline with React Flow
- **Blog Explorer** - Advanced filtering and search
- **Markdown Rendering** - Beautiful blog post display
- **Responsive Design** - Works on all devices

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Or use the batch file:
```bash
start_frontend.bat
```

The frontend will be available at: **http://localhost:3000**

### 3. Make Sure Backend is Running

The frontend needs the FastAPI backend running at `http://localhost:8000`

```bash
start_api.bat
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable components
│   ├── pages/            # Main pages
│   │   ├── Dashboard.jsx      # Main dashboard
│   │   ├── BlogList.jsx       # Blog explorer
│   │   ├── BlogViewer.jsx     # Single blog view
│   │   └── GraphView.jsx      # System architecture
│   ├── services/         # API integration
│   │   └── api.js
│   ├── layouts/          # Layout components
│   │   └── Layout.jsx
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── index.html
```

## 🎯 Pages Overview

### Dashboard (`/`)
- System statistics
- Blog generation interface
- Real-time pipeline visualization
- Latest article preview

### Blog List (`/blogs`)
- Grid layout of all blogs
- Domain filtering
- Search functionality
- Smooth hover effects

### Blog Viewer (`/blog/:domain/:slug`)
- Full markdown rendering
- Table of contents
- Metadata display
- Share functionality

### System Graph (`/system`)
- Interactive node graph
- Zoom and pan controls
- Node details panel
- Architecture visualization

## 🎨 Design System

### Colors
- **Background**: `#0f172a` (dark-bg)
- **Cards**: `#1e293b` (dark-card)
- **Borders**: `#334155` (dark-border)
- **Neon Purple**: `#a855f7`
- **Neon Blue**: `#3b82f6`
- **Neon Pink**: `#ec4899`

### Components
- **Glass Cards**: Frosted glass effect with backdrop blur
- **Neon Glow**: Animated shadow effects
- **Gradient Text**: Multi-color gradient text
- **Smooth Transitions**: All interactions are animated

## 🔌 API Integration

The frontend connects to these backend endpoints:

- `GET /blogs` - Fetch all blogs
- `GET /blog/:domain/:slug` - Get single blog
- `POST /generate` - Generate new blog
- `GET /statistics` - Get system stats

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Navigation
- **React Flow** - Graph visualization
- **React Markdown** - Markdown rendering
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## 📦 Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## 🎭 Customization

### Change Theme Colors

Edit `tailwind.config.js`:

```js
colors: {
  neon: {
    purple: '#your-color',
    blue: '#your-color',
    pink: '#your-color',
  }
}
```

### Add New Pages

1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation item in `src/layouts/Layout.jsx`

### Modify API Endpoint

Edit `src/services/api.js`:

```js
const API_BASE_URL = 'your-api-url'
```

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is taken, edit `vite.config.js`:

```js
server: {
  port: 3001, // Change port
}
```

### API Connection Issues

Make sure:
1. Backend is running on port 8000
2. No CORS issues (FastAPI should have CORS enabled)
3. Check browser console for errors

### Build Errors

Clear node_modules and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

## 🎉 You're Ready!

Your premium AI SaaS dashboard is ready to use. Enjoy the smooth animations and modern design!

For backend setup, see `START_HERE.md`
