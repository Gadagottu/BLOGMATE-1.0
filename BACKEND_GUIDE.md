# Backend Guide - FastAPI + LangGraph System

## Overview

The backend consists of a FastAPI REST API that wraps the existing LangGraph-based blog generation system without modifying any internal logic.

---

## Architecture

```
FastAPI Backend (Port 8000)
    ↓
Services Layer
    ├── BlogService (Read blogs)
    └── GenerationService (Generate blogs)
    ↓
Existing LangGraph System
    ├── Graph Router
    ├── Tutorial Agent
    ├── News Agent
    └── Validator Agent
    ↓
Storage (Local/R2)
```

---

## Quick Start

### 1. Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### 2. Start Server

```bash
# Windows
start_api.bat

# Linux/Mac
./start_api.sh

# Manual
python -m uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Access

- API: http://localhost:8000
- Docs: http://localhost:8000/docs
- Health: http://localhost:8000/health

---

## API Endpoints

### Health & Metadata

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Root health check |
| `/health` | GET | Detailed health status |
| `/domains` | GET | List available domains |
| `/stats` | GET | Platform statistics |

### Blog Operations

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/generate` | POST | Generate new blog article |
| `/blogs` | GET | Get all blogs (with filters) |
| `/blogs/{domain}` | GET | Get blogs by domain |
| `/blog/{domain}/{slug}` | GET | Get single blog with content |

---

## Request/Response Examples

### Generate Blog

**Request:**
```bash
POST /generate
Content-Type: application/json

{
  "topic": "Neural Networks Explained",
  "domain": "ml",
  "subtopics": "backpropagation, activation functions",
  "dry_run": false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Blog article generated successfully",
  "article": {
    "domain": "ml",
    "topic": "Neural Networks Explained",
    "title": "Understanding Neural Networks",
    "slug": "understanding-neural-networks",
    "date": "2026-04-24",
    "read_time": "5 min",
    "description": "A comprehensive guide..."
  }
}
```

### Get All Blogs

**Request:**
```bash
GET /blogs?domain=ml&limit=10&sort=newest
```

**Response:**
```json
{
  "total": 10,
  "blogs": [
    {
      "id": "blogs/ml/neural-networks.md",
      "category": "ml",
      "title": "Neural Networks Explained",
      "description": "...",
      "date": "2026-04-24",
      "tags": ["ml"],
      "readTime": "5 min"
    }
  ]
}
```

### Get Single Blog

**Request:**
```bash
GET /blog/ml/neural-networks-explained
```

**Response:**
```json
{
  "metadata": {
    "id": "blogs/ml/neural-networks-explained.md",
    "title": "Neural Networks Explained",
    "date": "2026-04-24",
    "category": "ml"
  },
  "content": "# Neural Networks\n\n..."
}
```

---

## Backend Components

### 1. Main Application (`backend/main.py`)

**Responsibilities:**
- HTTP request handling
- Input validation (Pydantic)
- CORS middleware
- Error handling
- Response formatting
- API documentation

**Key Features:**
- Async/await for performance
- Type safety with Pydantic
- Comprehensive error handling
- Auto-generated docs (Swagger/ReDoc)

### 2. Blog Service (`backend/services/blog_service.py`)

**Responsibilities:**
- Read articles.json files
- Read markdown files
- Filter and sort blogs
- Get statistics

**Key Methods:**
```python
async def get_all_blogs(domain, limit, sort)
async def get_blogs_by_domain(domain, limit, sort)
async def get_blog_by_slug(domain, slug)
async def get_statistics()
```

### 3. Generation Service (`backend/services/generation_service.py`)

**Responsibilities:**
- Wrap existing run.py logic
- Build initial state
- Call graph.invoke()
- Extract results

**Key Method:**
```python
async def generate_blog(topic, domain, subtopics, dry_run)
```

**Flow:**
1. Validate parameters
2. Build initial_state dict
3. Call `graph.invoke(initial_state, config)`
4. Extract article metadata from final_state
5. Return results

---

## How It Works

### Blog Generation Flow

```
1. User Request (POST /generate)
   ↓
2. FastAPI Endpoint validates input
   ↓
3. GenerationService.generate_blog()
   ↓
4. Build initial_state:
   {
     "date": "2026-04-24",
     "domain": "ml",
     "topic": "Neural Networks",
     "dry_run": false
   }
   ↓
5. Call graph.invoke(initial_state, config)
   ↓
6. LangGraph Workflow Executes:
   - Routes to Tutorial/News Agent
   - Agent generates content
   - Validator reviews & approves
   - Saves to storage
   ↓
7. Extract results from final_state
   ↓
8. Return JSON response
```

### Blog Retrieval Flow

```
1. User Request (GET /blogs)
   ↓
2. FastAPI Endpoint
   ↓
3. BlogService.get_all_blogs()
   ↓
4. Read articles.json files from storage
   ↓
5. Filter by domain (if specified)
   ↓
6. Sort by date
   ↓
7. Apply limit
   ↓
8. Return JSON response
```

---

## Configuration

### Environment Variables

Required in `.env`:
```env
# LLM
GROQ_API_KEY=your_key_here

# Storage (use "placeholder" for local development)
R2__ACCOUNT_ID=placeholder
R2__ACCESS_KEY_ID=placeholder
R2__SECRET_ACCESS_KEY=placeholder
R2__BUCKET_NAME=placeholder

# Optional: For AI News generation
CONTENT__TAVILY_API_KEY=your_key
CONTENT__GUARDIAN_API_KEY=your_key
```

### CORS Configuration

In `backend/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Error Handling

### HTTP Status Codes

- `200` - Success
- `400` - Bad request (invalid parameters)
- `404` - Resource not found
- `500` - Internal server error

### Error Response Format

```json
{
  "success": false,
  "error": "Error message",
  "status_code": 404
}
```

---

## Testing

### Run Test Suite

```bash
python backend/test_api.py
```

### Manual Testing

```bash
# Health check
curl http://localhost:8000/health

# Get blogs
curl http://localhost:8000/blogs

# Generate blog (dry-run)
curl -X POST http://localhost:8000/generate \
  -H "Content-Type: application/json" \
  -d '{"topic":"Test","domain":"ml","dry_run":true}'
```

---

## Production Deployment

### Using Gunicorn

```bash
gunicorn backend.main:app \
  --workers 4 \
  --worker-class uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8000
```

### Using Docker

```dockerfile
FROM python:3.13-slim
WORKDIR /app
COPY . .
RUN pip install -e . && pip install -r backend/requirements.txt
EXPOSE 8000
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## Key Features

✅ **Non-Invasive** - Zero changes to existing agent logic
✅ **Async/Await** - High performance
✅ **Type Safety** - Pydantic validation
✅ **CORS Enabled** - React-ready
✅ **Error Handling** - Comprehensive
✅ **Auto Docs** - Swagger UI + ReDoc
✅ **Production Ready** - Logging, error handling

---

## Troubleshooting

### Server Won't Start

```bash
# Check port
netstat -ano | findstr :8000  # Windows
lsof -i :8000                 # Linux/Mac

# Use different port
uvicorn backend.main:app --port 8001
```

### Import Errors

```bash
# Run from project root
python -m uvicorn backend.main:app --reload
```

### Generation Fails

- Check `.env` has `GROQ_API_KEY`
- Check API key is valid
- Look at server logs for details

---

## File Structure

```
backend/
├── main.py                      # FastAPI app
├── services/
│   ├── __init__.py
│   ├── blog_service.py          # Blog operations
│   └── generation_service.py    # Generation wrapper
├── utils/
│   ├── __init__.py
│   └── exceptions.py            # Custom exceptions
├── requirements.txt             # Dependencies
└── test_api.py                  # Test suite
```

---

## Dependencies

- `fastapi` - Web framework
- `uvicorn` - ASGI server
- `pydantic` - Data validation
- `python-multipart` - File uploads

---

**The backend wraps your existing system perfectly without any code changes!**
