# Blogy AI Engine - API Guide

## 🚀 Backend Server Status
**Running on:** http://localhost:5000

## 📋 Available Endpoints

### 1. Health Check
```bash
GET /health
```
**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-03-26T15:07:26.427Z",
  "ai": "Bytez API (google/gemini-1.5-flash)",
  "db": "connected"
}
```

### 2. Generate Blog
```bash
POST /api/blogs/generate
Content-Type: application/json
```

**Request Body:**
```json
{
  "primaryKeyword": "AI Content Generation",
  "secondaryKeywords": ["machine learning", "NLP", "SEO"],
  "targetAudience": "Digital marketers",
  "tone": "professional",
  "wordCount": 1500,
  "includeFAQ": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "blog": {
      "id": "...",
      "title": "Ultimate Guide to AI Content Generation: Strategies for 2026",
      "slug": "ultimate-guide-to-ai-content-generation-strategies-for-2026",
      "content": "# Full blog content...",
      "htmlContent": "HTML formatted content...",
      "metaTitle": "...",
      "metaDescription": "...",
      "seoScore": 36,
      "wordCount": 274,
      "seoMetrics": {
        "score": 36,
        "readability": 75,
        "keywordDensity": 2.92,
        "snippetReadiness": 100
      }
    }
  }
}
```

### 3. Get All Blogs
```bash
GET /api/blogs
```

**Response:**
```json
{
  "success": true,
  "blogs": [...]
}
```

### 4. Get Single Blog
```bash
GET /api/blogs/:id
```

### 5. Delete Blog
```bash
DELETE /api/blogs/:id
```

### 6. Analyze SEO
```bash
POST /api/blogs/analyze-seo
Content-Type: application/json
```

**Request Body:**
```json
{
  "content": "Your blog content here...",
  "primaryKeyword": "AI Content",
  "lsiKeywords": ["machine learning", "NLP"]
}
```

### 7. Keyword Research
```bash
POST /api/blogs/keyword-research
Content-Type: application/json
```

**Request Body:**
```json
{
  "keyword": "AI Content Generation"
}
```

OR for clustering:
```json
{
  "keywords": ["keyword1", "keyword2", "keyword3"]
}
```

## 🧪 Testing

### Using PowerShell:
```powershell
# Test health endpoint
Invoke-WebRequest -Uri http://localhost:5000/health -UseBasicParsing

# Generate a blog
$body = @{
    primaryKeyword = "AI Content Generation"
    secondaryKeywords = @("machine learning", "NLP")
    tone = "professional"
    wordCount = 1500
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:5000/api/blogs/generate -Method POST -ContentType "application/json" -Body $body -UseBasicParsing
```

### Using the Test Interface:
Open `test-frontend.html` in your browser to use the visual interface.

## 🔧 Configuration

Environment variables in `backend/.env`:
- `PORT`: Server port (default: 5000)
- `FRONTEND_URL`: CORS allowed origin (default: http://localhost:3000)
- `BYTEZ_API_KEY`: API key for Bytez AI service
- `BYTEZ_MODEL`: AI model to use (default: google/gemini-1.5-flash)
- `DATABASE_URL`: SQLite database path

## 📊 Features

✅ RESTful API with Express.js
✅ AI-powered blog generation using Bytez API
✅ SEO analysis and optimization
✅ Keyword research and clustering
✅ SQLite database with Prisma ORM
✅ Rate limiting and security headers
✅ CORS enabled for frontend integration
✅ Comprehensive error handling
✅ Health check endpoint
