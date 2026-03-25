import { Request, Response } from 'express';
import { BlogGeneratorService } from '../services/ai/blog-generator.service.js';
import { SEOAnalyzer } from '../services/seo/seo-analyzer.service.js';
import { KeywordResearchService } from '../services/seo/keyword-research.service.js';
import { prisma } from '../index.js';

const blogGenerator     = new BlogGeneratorService();
const seoAnalyzer       = new SEOAnalyzer();
const keywordResearcher = new KeywordResearchService();

export async function generateBlog(req: Request, res: Response) {
  try {
    const {
      primaryKeyword,
      secondaryKeywords = [],
      targetAudience,
      tone,
      wordCount,
      includeFAQ,
    } = req.body;

    if (!primaryKeyword) {
      return res.status(400).json({ error: 'primaryKeyword is required' });
    }

    const result = await blogGenerator.generateBlog({
      primaryKeyword,
      secondaryKeywords,
      targetAudience,
      tone,
      wordCount,
      includeFAQ,
    });

    const blog = await prisma.blog.create({
      data: {
        title:           result.title,
        content:         result.content,
        htmlContent:     result.htmlContent,
        metaTitle:       result.metaTitle,
        metaDescription: result.metaDescription,
        slug:            result.slug,
        primaryKeyword,
        secondaryKeywords: JSON.stringify(secondaryKeywords),
        seoScore:        result.seoMetrics.score,
        wordCount:       result.wordCount,
        status:          'draft',
      },
    });

    return res.status(201).json({
      success: true,
      data: {
        blog: { ...blog, seoMetrics: result.seoMetrics },
      },
    });
  } catch (error: any) {
    console.error('generateBlog error:', error);
    return res.status(500).json({ error: error.message || 'Blog generation failed' });
  }
}

export async function getBlogs(req: Request, res: Response) {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    return res.json({ success: true, blogs });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function getBlog(req: Request, res: Response) {
  try {
    const blog = await prisma.blog.findUnique({ where: { id: req.params.id } });
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    return res.json({ success: true, blog });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function analyzeSEO(req: Request, res: Response) {
  try {
    const { content, primaryKeyword, lsiKeywords } = req.body;
    if (!content || !primaryKeyword) {
      return res.status(400).json({ error: 'content and primaryKeyword are required' });
    }
    const result = await seoAnalyzer.analyzeContent({ content, primaryKeyword, lsiKeywords });
    return res.json({ success: true, ...result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function researchKeyword(req: Request, res: Response) {
  try {
    const { keyword, keywords } = req.body;
    if (!keyword && !keywords) {
      return res.status(400).json({ error: 'keyword or keywords array is required' });
    }

    if (keywords && Array.isArray(keywords)) {
      const result = await keywordResearcher.clusterKeywords(keywords);
      return res.json({ success: true, ...result });
    }

    const result = await keywordResearcher.researchKeyword(keyword);
    return res.json({ success: true, ...result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function deleteBlog(req: Request, res: Response) {
  try {
    await prisma.blog.delete({ where: { id: req.params.id } });
    return res.json({ success: true, message: 'Blog deleted' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}