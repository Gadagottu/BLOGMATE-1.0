# Frontend Guide - Beautiful Blog Platform

## Overview

A modern, responsive frontend that displays AI-generated blogs beautifully and connects to the FastAPI backend.

---

## Quick Start

### 1. Start Backend First

```bash
start_api.bat  # Windows
./start_api.sh  # Linux/Mac
```

### 2. Start Frontend

```bash
# Windows
start_frontend.bat

# Linux/Mac
./start_frontend.sh

# Manual
python -m http.server 8080 --directory frontend
```

### 3. Open Browser

```
http://localhost:8080
```

---

## Features

### 🎨 Design
- Modern, clean interface
- Smooth animations & transitions
- Dark/Light theme toggle
- Fully responsive (mobile-friendly)
- Beautiful color scheme
- Professional typography

### 📚 Blog Display
- Grid layout with cards
- Category badges with colors
- Read time indicators
- Filter by domain
- Sort by date
- Full article modal
- Markdown rendering

### 🚀 Blog Generation
- Interactive form
- Domain selection
- Topic input
- Optional subtopics
- Dry-run mode
- Real-time feedback
- Loading states
- Success/Error notifications

### 📊 Statistics
- Total articles count
- Articles by domain
- Animated counters
- Beautiful stat cards

---

## File Structure

```
frontend/
├── index.html          # Main HTML structure
├── styles.css          # All styling
└── app.js              # JavaScript logic
```

---

## Sections

### 1. Home Section

**Features:**
- Hero with animated statistics
- Quick navigation buttons
- Platform overview
- Call-to-action buttons

**Elements:**
- Badge with pulse animation
- Gradient text effects
- Hero statistics (animated counters)
- Action buttons

### 2. Categories Section

**Features:**
- 7 domain categories
- Click to filter blogs
- Shows article count per category
- Hover effects

**Domains:**
- 🧠 Machine Learning
- 🔬 Deep Learning
- 📝 Natural Language Processing
- 👁️ Computer Vision
- ✨ Generative AI
- 📊 Statistics for AI
- 📡 AI News

### 3. Blogs Section

**Features:**
- Grid of blog cards
- Filter by domain dropdown
- Sort by date (newest/oldest)
- Click card to view full article
- Empty state handling

**Blog Card Contains:**
- Domain badge (colored)
- Read time
- Title
- Description
- Date
- Hover effects

### 4. Generate Section

**Features:**
- Form to create new articles
- Domain selection dropdown
- Topic input field
- Optional subtopics field
- Dry-run mode toggle
- Submit button with loading state
- Success/Error result display

**Form Fields:**
- Domain (required)
- Topic (required, min 3 chars)
- Subtopics (optional)
- Mode (Real/Dry-run)

### 5. Statistics Section

**Features:**
- Total articles count
- Breakdown by domain
- Animated counters
- Grid layout

### 6. Blog Modal

**Features:**
- Full-screen overlay
- Article metadata display
- Markdown rendering
- Syntax highlighting
- Close button
- Smooth animations

---

## Theme System

### Light Mode (Default)
- White background (#ffffff)
- Dark text (#1a1a1a)
- Subtle shadows
- Clean & professional

### Dark Mode
- Dark background (#1a1a1a)
- Light text (#ffffff)
- Reduced eye strain
- Modern aesthetic

**Toggle:** Click sun/moon icon in navbar
**Persistence:** Saved in localStorage

---

## Color Palette

### Primary Colors
- Accent Primary: #667eea (Purple)
- Accent Secondary: #764ba2 (Deep Purple)
- Gradient: Linear gradient of above

### Domain Colors
- ML: #7c6af7 (Purple)
- DL: #4fc8b8 (Teal)
- NLP: #e879a0 (Pink)
- CV: #f59e0b (Orange)
- Gen AI: #a78bfa (Lavender)
- AI News: #34d399 (Green)
- Stats: #fb923c (Orange)

---

## Typography

- **Headings:** Playfair Display (serif)
- **Body:** Inter (sans-serif)
- **Code:** Courier New (monospace)

---

## API Integration

### Configuration

In `frontend/app.js`:
```javascript
const API_BASE = 'http://localhost:8000';
```

### API Calls

```javascript
// Get all blogs
const blogs = await apiCall('/blogs?domain=ml&sort=newest');

// Get single blog
const blog = await apiCall('/blog/ml/neural-networks');

// Generate blog
const result = await apiCall('/generate', {
  method: 'POST',
  body: JSON.stringify({
    topic: 'Neural Networks',
    domain: 'ml'
  })
});

// Get statistics
const stats = await apiCall('/stats');

// Get domains
const domains = await apiCall('/domains');
```

---

## Key Functions

### Navigation

```javascript
scrollToSection(sectionId)  // Smooth scroll to section
updateActiveNav(link)       // Update active nav link
```

### Data Loading

```javascript
loadStats()                 // Load platform statistics
loadBlogs()                 // Load blog articles
loadCategories()            // Load domain categories
```

### Blog Operations

```javascript
filterByDomain(domain)      // Filter blogs by domain
handleFilterChange()        // Handle filter dropdown changes
openBlog(domain, slug)      // Open blog in modal
closeBlogModal()            // Close blog modal
```

### Generation

```javascript
handleGenerate(event)       // Handle form submission
showGenerateSuccess(article) // Show success message
showGenerateError(error)    // Show error message
```

### UI Utilities

```javascript
showToast(message, type)    // Show notification toast
formatDate(dateStr)         // Format date string
animateNumber(el, start, end, duration) // Animate counter
```

---

## Responsive Design

### Desktop (> 768px)
- Multi-column grid (3 columns for blogs)
- Side-by-side layouts
- Full navigation menu
- Larger text sizes

### Mobile (< 768px)
- Single column layout
- Stacked elements
- Touch-friendly buttons
- Optimized spacing
- Hidden navigation (can be added)

---

## Animations

### Hover Effects
- Card lift on hover
- Button scale on hover
- Color transitions

### Loading States
- Spinning loader
- Skeleton screens
- Progress indicators

### Transitions
- Smooth page scrolling
- Modal fade in/out
- Toast slide in
- Theme transitions

### Counters
- Animated number counting
- Smooth increments
- Easing functions

---

## User Experience

### Loading States
- Spinner with message
- Loading text
- Disabled buttons during operations

### Empty States
- "No articles found" message
- Helpful suggestions
- Call-to-action buttons

### Error Handling
- Toast notifications
- Error messages in forms
- Fallback content

### Success Feedback
- Toast notifications
- Success messages
- Auto-refresh data

---

## Customization

### Change Colors

Edit `frontend/styles.css`:
```css
:root {
    --accent-primary: #667eea;  /* Your color */
    --accent-secondary: #764ba2; /* Your color */
    --color-ml: #7c6af7;        /* ML color */
    /* ... etc */
}
```

### Change API URL

Edit `frontend/app.js`:
```javascript
const API_BASE = 'http://your-api-url:8000';
```

### Add New Section

1. Add HTML in `index.html`
2. Add styles in `styles.css`
3. Add logic in `app.js`

---

## Performance

- **Initial Load:** < 1s
- **API Calls:** Async/await
- **Animations:** GPU-accelerated
- **Bundle Size:** < 100KB
- **Dependencies:** 1 (marked.js)

---

## Browser Support

✅ Chrome/Edge (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Mobile browsers
✅ Tablets

---

## Accessibility

- Semantic HTML5
- ARIA labels
- Keyboard navigation
- Focus indicators
- Color contrast (WCAG AA)
- Screen reader friendly

---

## Code Quality

### HTML
- Semantic markup
- Proper nesting
- Accessibility attributes
- Clean structure

### CSS
- CSS Variables for theming
- Mobile-first approach
- Organized sections
- Reusable classes

### JavaScript
- Modern ES6+
- Async/await
- Error handling
- Well-commented
- Modular functions

---

## Troubleshooting

### Frontend Won't Load

```bash
# Check if server is running
# Should see: "Serving HTTP on 0.0.0.0 port 8080"
```

### API Connection Failed

```bash
# Make sure API is running
curl http://localhost:8000/health
```

### Styles Not Loading

- Clear browser cache (Ctrl+F5)
- Check browser console for errors
- Verify styles.css is in same directory

### No Blogs Showing

```bash
# Generate a test blog
python blogmate/run.py --domain ml --topic "Test"
```

---

## Deployment

### Static Hosting

The frontend can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static host

### Steps

1. Update `API_BASE` in `app.js` to production URL
2. Upload `frontend/` folder
3. Configure custom domain (optional)
4. Done!

---

## Tips

1. **Use Dry-Run** when testing generation (faster)
2. **Toggle Theme** for comfortable reading
3. **Filter Blogs** to find specific topics
4. **Mobile Works** great on phones
5. **Keyboard Nav** use Tab to navigate

---

**Your beautiful frontend is ready to showcase your AI-generated blogs!**
