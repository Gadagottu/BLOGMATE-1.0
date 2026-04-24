# Agents Guide - LangGraph Blog Generation System

## Overview

The blog generation system uses LangGraph to orchestrate three specialized AI agents that work together to create, validate, and publish high-quality blog articles.

---

## Architecture

```
User Input
    ↓
LangGraph Router
    ↓
    ├─→ Tutorial Agent (ML/DL/NLP/CV/GenAI/Stats)
    │
    └─→ News Agent (AI News)
    ↓
Validator Agent
    ↓
    ├─→ Approve → Storage
    │
    └─→ Reject → Loop back (max 3 times)
```

---

## The Three Agents

### 1. Tutorial Agent
**Purpose:** Generate deep-dive technical tutorials

**Domains:** ml, dl, nlp, cv, genai, statistics

**File:** `BlogMate/agents/tutorial_agent/agent.py`

### 2. News Agent
**Purpose:** Generate AI news roundup articles

**Domain:** ainews

**File:** `BlogMate/agents/news_agent/agent.py`

### 3. Validator Agent
**Purpose:** Quality control and metadata generation

**Domains:** All

**File:** `BlogMate/agents/validator_agent/agent.py`

---

## LangGraph Workflow

### Graph Structure

**File:** `BlogMate/graph/graph.py`

```python
def build_graph():
    builder = StateGraph(BlogState)
    
    # Add agents as nodes
    builder.add_node("tutorial_agent", tutorial_node)
    builder.add_node("news_agent", news_node)
    builder.add_node("validator", validator_node)
    
    # Route from START
    builder.add_conditional_edges(START, _route_start, {...})
    
    # Both agents go to validator
    builder.add_edge("tutorial_agent", "validator")
    builder.add_edge("news_agent", "validator")
    
    # Validator can loop back or end
    builder.add_conditional_edges("validator", _route_after_validator, {...})
    
    return builder.compile(checkpointer=InMemorySaver())
```

### State Management

**File:** `BlogMate/graph/state.py`

```python
class BlogState(TypedDict, total=False):
    # Core Metadata
    domain: str
    topic: str
    subtopics: str
    date: str
    dry_run: bool
    
    # News Context
    news_data: str
    
    # Generation State
    title: str
    description: str
    slug: str
    content: str
    read_time: str
    
    # Validation Loop
    validator_feedback: str
    revision_count: int
    revision_needed: bool
    
    # Final Output
    md_path: str
```

---

## Agent 1: Tutorial Agent

### Responsibilities

1. **Domain Selection** (if not specified)
   - Checks which domain was updated least recently
   - Filters out "ainews" domain
   - Selects oldest domain

2. **Topic Generation** (if not specified)
   - Checks recent article history (last 3)
   - Uses LLM to generate unique topic
   - Avoids repetition

3. **Content Generation**
   - Uses Groq LLM (temperature=0.6)
   - Generates comprehensive tutorial
   - Calculates read time (200 words/min)

### Workflow

```
1. Check if topic provided
   ↓
   NO → Select domain autonomously
   ↓
   Load recent history
   ↓
   Generate unique topic via LLM
   ↓
   YES → Use provided topic
   ↓
2. Generate content via Groq LLM
   ↓
3. Calculate read time
   ↓
4. Return state with content
```

### Key Features

- **History Awareness:** Checks last 3 articles to avoid repetition
- **Autonomous Selection:** Picks least-recently-updated domain
- **Custom Topics:** Accepts user-specified topics
- **Revision Support:** Can regenerate based on validator feedback

### Code Example

```python
def tutorial_node(state: BlogState) -> BlogState:
    # Use local storage if R2 credentials are placeholders
    use_local = app_settings.r2.ACCOUNT_ID == "placeholder"
    storage = LocalStorageService() if use_local else R2StorageService()
    
    topic = state.get("topic")
    
    if not topic:
        # Autonomous topic selection
        domain_dates = storage.get_all_domains_last_updated()
        valid_domains = {k: v for k, v in domain_dates.items() if k != "ainews"}
        sorted_domains = sorted(valid_domains.items(), key=lambda item: item[1])
        target_domain = sorted_domains[0][0]
        
        # Generate topic via LLM
        llm_service = LLMAgentService(temperature=0.8)
        res = llm_service.llm.invoke(topic_prompt)
        topic_data = json.loads(res.content)
        topic = topic_data.get("topic")
    
    # Generate content
    llm_service_gen = LLMAgentService(temperature=0.6)
    res_gen = llm_service_gen.llm.invoke(generation_prompt)
    content = res_gen.content.strip()
    
    return {
        **state,
        "domain": target_domain,
        "topic": topic,
        "content": content,
        "read_time": _read_time(content)
    }
```

---

## Agent 2: News Agent

### Responsibilities

1. **Web Research**
   - Uses Tavily Search API
   - Uses Guardian News API
   - Finds top 3 articles from past week

2. **Content Synthesis**
   - Uses Groq LLM (temperature=0.4 for accuracy)
   - Synthesizes findings into blog post
   - Includes URL citations

3. **Fact-Based Writing**
   - Lower temperature for factual accuracy
   - Comprehensive coverage
   - Source attribution

### Workflow

```
1. Check if news_data already exists
   ↓
   NO → Research web using tools
   ↓
   Call Tavily & Guardian APIs
   ↓
   Summarize findings with citations
   ↓
   YES → Use existing news_data
   ↓
2. Generate news article via LLM
   ↓
3. Calculate read time
   ↓
4. Return state with content
```

### Key Features

- **Web Research:** Uses ReAct agent with search tools
- **Fact-Based:** Lower temperature (0.4) for accuracy
- **Citations:** Includes source URLs
- **Comprehensive:** Searches multiple sources

### Search Tools

**Tavily Search:**
- General web search
- Recent news (7 days)
- Top 3 results

**Guardian Search:**
- Premium journalism
- Date-range filtering
- Full article excerpts

### Code Example

```python
def news_node(state: BlogState) -> BlogState:
    domain = "ainews"
    topic = state.get("topic", "Latest AI News")
    
    news_summary = state.get("news_data", "")
    if not news_summary:
        # Research using ReAct agent with tools
        llm_service = LLMAgentService()
        system_prompt = "You are a seasoned AI news researcher..."
        
        research_agent = llm_service.get_news_agent(system_prompt)
        response = research_agent.invoke({
            "messages": [("user", f"Find the latest news for {topic}")]
        })
        news_summary = response["messages"][-1].content
    
    # Generate article
    llm_service_gen = LLMAgentService(temperature=0.4)
    res_gen = llm_service_gen.llm.invoke(prompt)
    content = res_gen.content.strip()
    
    return {
        **state,
        "domain": domain,
        "topic": topic,
        "news_data": news_summary,
        "content": content,
        "read_time": _read_time(content)
    }
```

---

## Agent 3: Validator Agent

### Responsibilities

1. **Quality Review**
   - Reviews generated content
   - Checks quality standards
   - Provides specific feedback

2. **Metadata Generation**
   - Creates title
   - Generates description
   - Creates URL-friendly slug

3. **Revision Loop**
   - Can reject and request improvements
   - Maximum 3 revision attempts
   - Forces approval after 3 rejections

4. **Storage Management**
   - Saves markdown file
   - Updates articles.json
   - Handles local/R2 storage

### Workflow

```
1. Receive content from agent
   ↓
2. Review quality via LLM (temp=0.1)
   ↓
3. LLM returns JSON:
   {
     "approved": true/false,
     "feedback": "...",
     "title": "...",
     "description": "...",
     "slug": "..."
   }
   ↓
4. If approved:
   - Generate metadata
   - Save to storage
   - Update articles.json
   - Return success
   ↓
5. If rejected (and < 3 revisions):
   - Provide feedback
   - Loop back to generator
   ↓
6. If rejected (and >= 3 revisions):
   - Force approval
   - Save anyway
```

### Key Features

- **Quality Control:** Reviews content before publishing
- **Smart Metadata:** Generates SEO-friendly metadata
- **Revision Loop:** Up to 3 improvement attempts
- **Dual Storage:** Supports local and R2 storage
- **JSON Management:** Updates article registry

### Validation Criteria

The validator checks for:
- Content quality and depth
- Proper structure
- Technical accuracy
- Readability
- Completeness

### Code Example

```python
def validator_node(state: BlogState) -> BlogState:
    current_revision = state.get("revision_count", 0)
    topic = state.get("topic")
    content = state.get("content", "")
    domain = state.get("domain")
    
    # Review content
    llm_service = LLMAgentService(temperature=0.1)
    res = llm_service.llm.invoke(prompt)
    data = json.loads(res.content)
    
    approved = data.get("approved", True)
    feedback = data.get("feedback", "")
    title = data.get("title", topic)
    slug = data.get("slug", title.lower().replace(" ", "-"))
    
    # Force approval after 3 revisions
    if not approved and current_revision >= 3:
        approved = True
    
    if not approved:
        # Reject and loop back
        return {
            **state,
            "revision_needed": True,
            "validator_feedback": feedback,
            "revision_count": current_revision + 1
        }
    
    # Approve and save
    storage = LocalStorageService() if use_local else R2StorageService()
    storage.put_object(f"blogs/{domain}/{slug}.md", content)
    
    # Update articles.json
    articles = storage.get_articles_json(domain)
    articles.append({
        "id": f"blogs/{domain}/{slug}.md",
        "title": title,
        "date": date,
        ...
    })
    storage.save_articles_json(domain, articles)
    
    return {
        **state,
        "revision_needed": False,
        "title": title,
        "slug": slug,
        "md_path": f"local://blogs/{domain}/{slug}.md"
    }
```

---

## LLM Service

### Purpose

Manages LLM connections and creates specialized agents.

**File:** `BlogMate/services/llm.py`

### Features

- **Groq Integration:** Uses llama-3.3-70b-versatile
- **Temperature Control:** Adjustable creativity (0.1-1.0)
- **Tool Binding:** Creates ReAct agents with tools
- **News Agent Builder:** Pre-configured with search tools

### Code Example

```python
class LLMAgentService:
    def __init__(self, model_name=None, temperature=None):
        self.model_name = model_name or "llama-3.3-70b-versatile"
        self.temperature = temperature or 1.0
        self.llm = ChatGroq(
            model=self.model_name,
            temperature=self.temperature,
            api_key=app_settings.llm.API_KEY
        )
    
    def get_news_agent(self, system_prompt=None):
        news_tools = [
            TavilySearchTool(),
            GuardianSearchTool()
        ]
        return create_react_agent(
            model=self.llm,
            tools=news_tools,
            state_modifier=system_prompt
        )
```

---

## Storage Services

### Local Storage (Development)

**File:** `BlogMate/services/local_storage.py`

- Saves to `BlogMate/web/blogs/`
- No cloud credentials needed
- Automatic fallback

### R2 Storage (Production)

**File:** `BlogMate/services/storage.py`

- Cloudflare R2 cloud storage
- S3-compatible API
- Production-ready

### Key Methods

```python
get_object(key)                    # Read file
put_object(key, data)              # Write file
get_articles_json(domain)          # Load article registry
save_articles_json(domain, articles) # Save article registry
get_recent_history(domain, limit)  # Get last N articles
get_all_domains_last_updated()     # Check domain freshness
```

---

## Complete Flow Example

### Scenario: Generate ML Article

```
1. User Request:
   {
     "topic": "Neural Networks",
     "domain": "ml",
     "dry_run": false
   }

2. LangGraph Router:
   - Checks domain = "ml"
   - Routes to Tutorial Agent

3. Tutorial Agent:
   - Uses provided topic
   - Generates content via Groq
   - Temperature = 0.6
   - Returns state with content

4. Validator Agent:
   - Reviews content (temp=0.1)
   - Generates metadata
   - Approves (or rejects)
   
   If approved:
   - Saves to BlogMate/web/blogs/ml/neural-networks.md
   - Updates BlogMate/web/blogs/ml/articles.json
   
   If rejected:
   - Provides feedback
   - Loops back to Tutorial Agent
   - Max 3 attempts

5. Final Output:
   {
     "title": "Understanding Neural Networks",
     "slug": "understanding-neural-networks",
     "domain": "ml",
     "date": "2026-04-24",
     "read_time": "5 min"
   }
```

---

## Configuration

### LLM Settings

In `.env`:
```env
GROQ_API_KEY=your_key_here
```

In `BlogMate/config/settings.py`:
```python
class LLMSettings(BaseModel):
    API_KEY: str
    MODEL_NAME: str = "llama-3.3-70b-versatile"
    TEMPERATURE: float = 1.0
```

### Domain Tags

```python
class TagSettings(BaseModel):
    ml: Dict = {"label": "Machine Learning", "shortLabel": "ML"}
    dl: Dict = {"label": "Deep Learning", "shortLabel": "DL"}
    nlp: Dict = {"label": "Natural Language Processing", "shortLabel": "NLP"}
    cv: Dict = {"label": "Computer Vision", "shortLabel": "CV"}
    genai: Dict = {"label": "Generative AI", "shortLabel": "Gen AI"}
    statistics: Dict = {"label": "Statistics for AI", "shortLabel": "Stats"}
    ainews: Dict = {"label": "AI News", "shortLabel": "AI News"}
```

---

## Key Features

### Tutorial Agent
✅ Autonomous domain selection
✅ History-aware topic generation
✅ Custom topic support
✅ Revision capability

### News Agent
✅ Web research with tools
✅ Fact-based writing
✅ Source citations
✅ Comprehensive coverage

### Validator Agent
✅ Quality control
✅ Metadata generation
✅ Revision loop (max 3)
✅ Dual storage support

---

## Troubleshooting

### Generation Fails

- Check `GROQ_API_KEY` in `.env`
- Check API key is valid
- Check internet connection
- Look at logs for specific errors

### Agent Loops Forever

- Validator has max 3 revisions
- After 3 rejections, forces approval
- Check validator feedback in logs

### Storage Errors

- Check R2 credentials (or use "placeholder")
- Check directory permissions
- Check disk space

---

**The three agents work together seamlessly to create high-quality blog content!**
