import { Router } from 'express';
import {
  generateBlog,
  getBlogs,
  getBlog,
  analyzeSEO,
  researchKeyword,
  deleteBlog,
} from '../controllers/blog.controller.js';

export const blogRoutes = Router();

// Blog CRUD
blogRoutes.post('/generate',         generateBlog);
blogRoutes.get('/',                  getBlogs);
blogRoutes.get('/:id',               getBlog);
blogRoutes.delete('/:id',            deleteBlog);

// SEO tools
blogRoutes.post('/analyze-seo',      analyzeSEO);
blogRoutes.post('/keyword-research', researchKeyword);