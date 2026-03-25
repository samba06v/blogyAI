import { BlogGeneratorService } from './services/ai/blog-generator.service';

const aiService = new BlogGeneratorService();

async function generatePart3Blogs() {
  console.log("🚀 Generating Part 3 SEO Blogs...");
  
  const blogs = [
    {
      primaryKeyword: "Blogy – Best AI Blog Automation Tool in India",
      secondaryKeywords: ["blog automation tool India", "AI blog engine", "SEO blog automation"],
    },
    {
      primaryKeyword: "How Blogy is Disrupting Martech – Organic Traffic on Autopilot, Cheapest SEO",
      secondaryKeywords: ["Blogy disruptive Martech", "organic traffic autopilot", "cheapest SEO India"],
    }
  ];

  for (const blogInput of blogs) {
    try {
      const result = await aiService.generateBlog(blogInput);
      console.log(`✅ Generated: ${result.title}`);
      // In a real app, this would save to DB. For now, we'll log summary.
    } catch (error) {
      console.error(`❌ Failed to generate blog for ${blogInput.primaryKeyword}`, error);
    }
  }
}

// generatePart3Blogs();
