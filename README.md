# 🚀 Blogy AI Engine

<div align="center">

![Blogy AI](https://img.shields.io/badge/AI-Powered-blue?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**AI-Powered Blog Generation Platform for SEO-Optimized Content**

Built for BizMark'26 Hackathon

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [API](#-api-documentation) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**Blogy AI Engine** is a full-stack AI-powered content generation platform that helps content creators, marketers, and businesses generate SEO-optimized blog posts in seconds. Leveraging advanced AI models and comprehensive SEO analysis, Blogy AI ensures your content ranks higher and engages better.

### Why Blogy AI?

- ⚡ **10x Faster** - Generate complete blog posts in under 30 seconds
- 📈 **SEO Optimized** - Built-in SEO analysis and optimization
- 🎯 **Keyword Research** - Advanced keyword clustering and research tools
- 🤖 **AI-Powered** - Uses state-of-the-art language models
- 📊 **Analytics** - Track performance and engagement metrics
- 🚀 **Multi-Platform** - Publish to Medium, LinkedIn, Dev.to, and more

---

## ✨ Features

### 🤖 AI Blog Generation
- **Multi-step Generation Process**: Keyword analysis → SERP research → Outline creation → Content generation → SEO optimization → Humanization
- **Customizable Parameters**: Tone, word count, target audience, and more
- **Real-time Progress Tracking**: Visual feedback during generation
- **Multiple Tone Options**: Professional, Casual, Technical, Conversational

### 📊 SEO Analysis
- **Comprehensive SEO Scoring**: Analyze content for SEO best practices
- **Keyword Density Analysis**: Optimal keyword usage tracking
- **Readability Scoring**: Flesch-Kincaid readability metrics
- **Snippet Readiness**: Featured snippet optimization
- **LSI Keywords**: Semantic keyword suggestions
- **Content Metrics**: Word count, sentence analysis, heading structure

### 🔍 Keyword Research
- **Search Volume Data**: Get search volume estimates
- **Keyword Difficulty**: Competition analysis
- **Search Intent Detection**: Informational, Transactional, Navigational
- **LSI Keywords**: Related keyword suggestions
- **Long-Tail Keywords**: Discover long-tail opportunities
- **Related Questions**: People Also Ask insights
- **SERP Gap Analysis**: Identify content opportunities
- **Content Strategy**: Recommended angles and approaches

### 🚀 Multi-Platform Publisher
- **One-Click Publishing**: Publish to multiple platforms simultaneously
- **Platform Support**: Medium, LinkedIn, Dev.to, Hashnode
- **Status Tracking**: Monitor publishing status
- **Blog Management**: Select and manage blogs for publishing

### 📈 Dashboard & Analytics
- **Blog Library**: View all generated blogs
- **Performance Metrics**: Track views, engagement, and conversions
- **Quick Actions**: Generate, analyze, and publish from one place
- **Recent Activity**: Monitor your content pipeline

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16.2.1 (App Router)
- **UI Library**: React 19.2.4
- **Styling**: TailwindCSS 3.4.1
- **Components**: Radix UI
- **State Management**: Zustand + React Query (TanStack)
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form + Zod
- **Language**: TypeScript 5.4.2

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 4.18.3
- **Language**: TypeScript 5.4.2
- **Database**: SQLite (via Prisma ORM)
- **AI Provider**: Bytez API (Google Gemini)
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston
- **Validation**: Zod

### DevOps & Tools
- **Package Manager**: npm
- **Build Tool**: Next.js Turbopack
- **Database ORM**: Prisma 5.10.2
- **Development**: tsx (TypeScript execution)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (Next.js)                      │
│                    http://localhost:3000                    │
├─────────────────────────────────────────────────────────────┤
│  • Landing Page          • Blog Generator                   │
│  • Dashboard             • SEO Analyzer                     │
│  • Keyword Research      • Publisher                        │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ REST API (Axios)
                     │
┌────────────────────▼────────────────────────────────────────┐
│                  Backend API (Express.js)                   │
│                    http://localhost:5000                    │
├─────────────────────────────────────────────────────────────┤
│  • Blog Generation       • SEO Analysis                     │
│  • Keyword Research      • CRUD Operations                  │
│  • Rate Limiting         • Security (Helmet)                │
└────────┬──────────────────────────┬─────────────────────────┘
         │                          │
         │                          │
    ┌────▼────┐              ┌──────▼──────┐
    │ Prisma  │              │  Bytez AI   │
    │ SQLite  │              │     API     │
    │   DB    │              │  (Gemini)   │
    └─────────┘              └─────────────┘
```

---

## 📦 Installation

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**: Latest version

### Clone the Repository

```bash
git clone https://github.com/samba06v/blogyAI.git
cd blogyAI
```

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Edit .env file with your API keys
# BYTEZ_API_KEY=your_api_key_here
# DATABASE_URL="file:./prisma/dev.db"
# PORT=5000
# FRONTEND_URL="http://localhost:3000"

# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Start backend server
npm run dev
```

Backend will run on **http://localhost:5000**

### Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Edit .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start frontend server
npm run dev
```

Frontend will run on **http://localhost:3000**

---

## 🚀 Usage

### 1. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

### 2. Generate Your First Blog

1. Click **"Blog Generator"** in the sidebar
2. Enter your **Primary Keyword** (e.g., "AI Content Marketing")
3. Add **Secondary Keywords** (optional)
4. Select **Tone** (Professional, Casual, Technical, Conversational)
5. Set **Word Count** (500-5000 words)
6. Enable **Include FAQ** (optional)
7. Click **"Generate Blog"**

Watch the AI work through 6 steps:
- 🔍 Analyzing Keywords
- 📊 SERP Analysis
- 📝 Creating Outline
- ✍️ Generating Content
- 🎯 SEO Optimization
- 🤖 Humanizing Content

### 3. Analyze SEO

1. Go to **"SEO Analyzer"**
2. Paste your content
3. Enter primary keyword
4. Click **"Analyze SEO"**
5. Review scores and recommendations

### 4. Research Keywords

1. Navigate to **"Keyword Research"**
2. Enter a keyword
3. Click **"Research"**
4. Get insights on:
   - Search volume
   - Difficulty
   - LSI keywords
   - Long-tail opportunities
   - Related questions

### 5. Publish Content

1. Go to **"Publisher"**
2. Select a blog from your library
3. Choose platforms (Medium, LinkedIn, Dev.to, Hashnode)
4. Click **"Publish"**

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Health Check
```http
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

#### Generate Blog
```http
POST /blogs/generate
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
      "id": "unique-id",
      "title": "Ultimate Guide to AI Content Generation",
      "content": "Full markdown content...",
      "htmlContent": "HTML formatted content...",
      "metaTitle": "SEO-optimized title",
      "metaDescription": "SEO-optimized description",
      "slug": "ultimate-guide-to-ai-content-generation",
      "seoScore": 85,
      "wordCount": 1523,
      "seoMetrics": {
        "score": 85,
        "readability": 75,
        "keywordDensity": 2.5,
        "snippetReadiness": 100
      }
    }
  }
}
```

#### Get All Blogs
```http
GET /blogs
```

#### Get Single Blog
```http
GET /blogs/:id
```

#### Delete Blog
```http
DELETE /blogs/:id
```

#### Analyze SEO
```http
POST /blogs/analyze-seo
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

#### Keyword Research
```http
POST /blogs/keyword-research
Content-Type: application/json
```

**Request Body:**
```json
{
  "keyword": "AI Content Generation"
}
```

For complete API documentation, see [API-GUIDE.md](./API-GUIDE.md)

---

## 📸 Screenshots

### Landing Page
Beautiful gradient landing page with hero section and feature highlights.

### Blog Generator
Multi-step AI blog generation with real-time progress tracking.

### SEO Analyzer
Comprehensive SEO analysis with scores, metrics, and recommendations.

### Keyword Research
Advanced keyword research with LSI keywords, long-tail suggestions, and SERP gaps.

### Publisher
Multi-platform publishing with one-click deployment.

### Dashboard
Centralized dashboard with blog library and analytics.

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Reporting Bugs

1. Check if the bug has already been reported
2. Create a new issue with detailed description
3. Include steps to reproduce
4. Add screenshots if applicable

### Suggesting Features

1. Open an issue with the `enhancement` label
2. Describe the feature and its benefits
3. Provide use cases

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write clean, readable code
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

Built with ❤️ for BizMark'26 Hackathon

---

## 🙏 Acknowledgments

- **Bytez API** for AI capabilities
- **Next.js Team** for the amazing framework
- **Radix UI** for accessible components
- **TailwindCSS** for utility-first styling
- **Prisma** for database management
- **BizMark'26** for the opportunity

---

## 📞 Support

For support, email support@blogyai.com or join our Slack channel.

---

## 🗺️ Roadmap

- [ ] Add more AI models (OpenAI, Anthropic)
- [ ] Implement user authentication
- [ ] Add team collaboration features
- [ ] Support for more publishing platforms
- [ ] Advanced analytics dashboard
- [ ] Content calendar and scheduling
- [ ] A/B testing for content
- [ ] Multi-language support
- [ ] WordPress plugin
- [ ] Chrome extension

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Made with 💜 by the Blogy AI Team

</div>
