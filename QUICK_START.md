# 🚀 Blogmate - Quick Start Guide

## Overview

Blogmate is a production-grade AI blogging platform with:
- **Modern React Dashboard** - Premium UI with glassmorphism design
- **FastAPI Backend** - RESTful API for blog management
- **LangGraph AI Engine** - Multi-agent blog generation system

## Prerequisites

- Python 3.13+
- Node.js 18+ and npm
- Groq API key (get from https://console.groq.com)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/KalyanM45/BlogMate-AI-Blog-Generator.git
cd BlogMate-AI-Blog-Generator
```

### 2. Install Backend Dependencies

```bash
# Using uv (recommended)
uv pip install -r backend/requirements.txt

# Or using pip
pip install -r backend/requirements.txt
```

### 3. Install Frontend Dependencies

```bash
# Run the setup script
setup_frontend.bat

# Or manually
cd frontend
npm install
cd ..
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
# Required
GROQ_API_KEY=your_groq_api_key_here

# Optional (for AI News generation)
TAVILY_API_KEY=your_tavily_key_here
GUARDIAN_API_KEY=your_guardian_key_here

# Optional (for cloud storage)
R2_ACCOUNT_ID=placeholder
R2_ACCESS_KEY_ID=placeholder
R2_SECRET_ACCESS_KEY=placeholder
R2_BUCKET_NAME=placeholder
```

## Running the Application

### Start Backend (Terminal 1)

```bash
start_api.bat
```

✅ Backend running at: http://localhost:8000
📚 API docs at: http://localhost:8000/docs

### Start Frontend (Terminal 2)

```bash
start_frontend.bat
```

✅ Frontend running at: http://localhost:3000

## Using the Dashboard

### 1. Open the Dashboard

Navigate to http://localhost:3000

You'll see:
- **Dashboard** - System stats and blog generation
- **Blog Explorer** - Browse all generated blogs
- **System Graph** - Interactive AI pipeline visualization

### 2. Generate Your First Blog

**Method 1: Using the Dashboard**
1. Click the "Generate Blog" button
2. Watch the AI pipeline steps:
   - Routing → Generating → Validating → Publishing
3. View your new blog in the Blog Explorer

**Method 2: Using CLI**
```bash
python blogmate/run.py --domain ml --topic "Advanced Neural Networks"
```

**Method 3: Using API**
```bash
curl -X POST http://localhost:8000/generate \
  -H "Content-Type: application/json" \
  -d '{
    "domain": "ml",
    "topic": "Machine Learning Fundamentals",
    "dry_run": false
  }'
```

## Features Overview

### Dashboard Page
- Real-time statistics
- One-click blog generation
- Animated pipeline visualization
- Latest article preview

### Blog Explorer
- Grid layout with smooth animations
- Domain filtering (ML, DL, NLP, CV, GenAI, etc.)
- Search functionality
- Hover effects and transitions

### Blog Viewer
- Beautiful markdown rendering
- Table of contents
- Metadata display
- Share functionality

### System Graph
- Interactive node visualization
- Zoom and pan controls
- Click nodes for details
- Shows complete AI pipeline

## Available Domains

- `ml` - Machine Learning
- `dl` - Deep Learning
- `nlp` - Natural Language Processing
- `cv` - Computer Vision
- `genai` - Generative AI
- `statistics` - Statistics
- `ainews` - AI News (requires Tavily/Guardian API keys)

## CLI Options

```bash
# Generate for specific domain
python blogmate/run.py --domain ml

# Specify topic
python blogmate/run.py --domain dl --topic "Transformers Architecture"

# Dry run (preview without generating)
python blogmate/run.py --dry-run

# Generate AI news
python blogmate/run.py --ainews

# Specific date
python blogmate/run.py --date 2026-04-24
```

## API Endpoints

### GET /blogs
Fetch all blogs
```bash
curl http://localhost:8000/blogs
```

### GET /blog/{domain}/{slug}
Get single blog with content
```bash
curl http://localhost:8000/blog/ml/neural-networks-explained
```

### POST /generate
Generate new blog
```bash
curl -X POST http://localhost:8000/generate \
  -H "Content-Type: application/json" \
  -d '{"domain": "ml", "topic": "Your Topic"}'
```

### GET /statistics
Get system statistics
```bash
curl http://localhost:8000/statistics
```

## File Structure

```
blogmate/
├── backend/              # FastAPI server
│   ├── main.py          # API endpoints
│   └── services/        # Business logic
├── blogmate/            # LangGraph AI engine
│   ├── agents/          # AI agents
│   ├── graph/           # Workflow orchestration
│   ├── services/        # Core services
│   └── web/             # Generated blogs
├── frontend/            # React dashboard
│   ├── src/
│   │   ├── pages/       # Main pages
│   │   ├── components/  # Reusable components
│   │   └── services/    # API integration
│   └── package.json
└── .env                 # Environment variables
```

## Troubleshooting

### Backend Issues

**Port 8000 already in use:**
```bash
# Find and kill the process
netstat -ano | findstr :8000
taskkill /PID <process_id> /F
```

**Import errors:**
```bash
# Reinstall dependencies
pip install -r backend/requirements.txt --force-reinstall
```

### Frontend Issues

**Port 3000 already in use:**
Edit `frontend/vite.config.js` and change the port:
```js
server: { port: 3001 }
```

**npm install fails:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**API connection errors:**
- Make sure backend is running on port 8000
- Check browser console for CORS errors
- Verify API_BASE_URL in `frontend/src/services/api.js`

### Generation Issues

**"No API key" error:**
- Check `.env` file exists in project root
- Verify GROQ_API_KEY is set correctly
- Restart the backend after adding keys

**Blogs not appearing:**
- Check `blogmate/web/blogs/` directory
- Run diagnostic: `python diagnose_404.py`
- Verify storage settings in `.env`

## Next Steps

1. **Customize the UI** - Edit `frontend/tailwind.config.js` for colors
2. **Add Custom Domains** - Modify `blogmate/config/settings.py`
3. **Deploy to Production** - See deployment guides
4. **Enable Cloud Storage** - Configure R2 credentials in `.env`

## Support

- 📖 Full docs: See `DOCUMENTATION_SUMMARY.md`
- 🎨 Frontend guide: See `FRONTEND_SETUP.md`
- 🔧 Backend guide: See `BACKEND_GUIDE.md`
- 🤖 Agents guide: See `AGENTS_GUIDE.md`

## License

MIT License - See LICENSE file

---

**Enjoy your AI-powered blogging platform! 🎉**
