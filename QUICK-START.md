# 🚀 Quick Start Guide - Blogy AI Engine

## ✅ Current Status
Your backend is **RUNNING** on http://localhost:5000

## 🎯 How to Use

### Option 1: Visual Test Interface (Recommended)
1. Open `test-frontend.html` in your browser
2. Fill in the form with your blog parameters
3. Click "Generate Blog"
4. See the AI-generated content instantly!

### Option 2: API Testing with PowerShell

```powershell
# Navigate to the project directory
cd blogy-ai-engine

# Test the health endpoint
Invoke-WebRequest -Uri http://localhost:5000/health -UseBasicParsing

# Generate a blog post
$body = @{
    primaryKeyword = "Digital Marketing Trends"
    secondaryKeywords = @("social media", "content strategy", "SEO")
    targetAudience = "Marketing professionals"
    tone = "professional"
    wordCount = 1500
    includeFAQ = $true
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri http://localhost:5000/api/blogs/generate -Method POST -ContentType "application/json" -Body $body -UseBasicParsing
$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

### Option 3: Using curl (if available)
```bash
curl http://localhost:5000/health

curl -X POST http://localhost:5000/api/blogs/generate \
  -H "Content-Type: application/json" \
  -d '{
    "primaryKeyword": "AI Content Generation",
    "secondaryKeywords": ["machine learning", "NLP"],
    "tone": "professional",
    "wordCount": 1500
  }'
```

## 📝 Input Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| primaryKeyword | string | ✅ Yes | Main topic/keyword for the blog |
| secondaryKeywords | array | ❌ No | Related keywords to include |
| targetAudience | string | ❌ No | Who the content is for |
| tone | string | ❌ No | professional, casual, technical, conversational |
| wordCount | number | ❌ No | Target word count (default: 1500) |
| includeFAQ | boolean | ❌ No | Include FAQ section (default: false) |

## 📊 Output Structure

The API returns:
- ✅ **Blog Title**: SEO-optimized title
- ✅ **Content**: Full markdown blog content
- ✅ **HTML Content**: HTML-formatted version
- ✅ **Meta Data**: Title, description, slug
- ✅ **SEO Metrics**: Score, readability, keyword density
- ✅ **Word Count**: Actual word count
- ✅ **Database ID**: Saved blog ID for future reference

## 🛠️ Server Management

### Check if server is running:
```powershell
Invoke-WebRequest -Uri http://localhost:5000/health -UseBasicParsing
```

### View server logs:
The server is running in the terminal. Check the terminal output for logs.

### Restart server (if needed):
1. Stop the current process (Ctrl+C in the terminal)
2. Run: `npm run dev` in the `backend` directory

## 🎨 Frontend Integration

The backend is CORS-enabled and ready to accept requests from:
- http://localhost:3000 (default frontend)
- Any origin (can be configured in `.env`)

## 📚 Additional Endpoints

- `GET /api/blogs` - Get all generated blogs
- `GET /api/blogs/:id` - Get specific blog
- `DELETE /api/blogs/:id` - Delete a blog
- `POST /api/blogs/analyze-seo` - Analyze content SEO
- `POST /api/blogs/keyword-research` - Research keywords

See `API-GUIDE.md` for complete API documentation.

## 🔥 Example Use Cases

1. **Generate a tech blog:**
   - Primary: "Cloud Computing"
   - Secondary: ["AWS", "Azure", "DevOps"]
   - Tone: Technical

2. **Create marketing content:**
   - Primary: "Social Media Marketing"
   - Secondary: ["Instagram", "TikTok", "engagement"]
   - Tone: Conversational

3. **Write educational content:**
   - Primary: "Machine Learning Basics"
   - Secondary: ["neural networks", "algorithms"]
   - Tone: Professional

## ✨ Features

- 🤖 AI-powered content generation
- 📈 SEO optimization and scoring
- 🎯 Keyword density analysis
- 📝 Automatic meta description generation
- 🔍 Readability scoring
- 💾 Database storage (SQLite)
- ⚡ Fast response times
- 🛡️ Rate limiting and security

## 🎉 You're All Set!

Your backend is responsive and ready to generate blogs. Open `test-frontend.html` to start creating content!
