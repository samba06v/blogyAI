import axios from 'axios';
import { prisma } from '../../index';
import { Platform } from '@prisma/client';

interface PublishResult {
  success: boolean;
  platform: Platform;
  url?: string;
  platformPostId?: string;
  error?: string;
}

interface PlatformCredentials {
  medium?: { accessToken: string; authorId: string };
  linkedin?: { accessToken: string };
  wordpress?: { url: string; username: string; password: string };
  blogger?: { blogId: string; accessToken: string };
  devto?: { apiKey: string };
  hashnode?: { apiKey: string; publicationId: string };
}

export class PublisherService {
  private credentials: PlatformCredentials;

  constructor(credentials: PlatformCredentials) {
    this.credentials = credentials;
  }

  async publishToAll(
    blogId: string,
    platforms: Platform[]
  ): Promise<PublishResult[]> {
    const blog = await prisma.blog.findUnique({
      where: { id: blogId },
      include: { project: true },
    });

    if (!blog) {
      throw new Error('Blog not found');
    }

    const results: PublishResult[] = [];

    for (const platform of platforms) {
      try {
        const result = await this.publishToPlatform(blog, platform);
        results.push(result);

        await prisma.publication.create({
          data: {
            platform,
            platformPostId: result.platformPostId,
            url: result.url,
            status: result.success ? 'PUBLISHED' : 'FAILED',
            publishedAt: result.success ? new Date() : null,
            blogId: blog.id,
          },
        });
      } catch (error: any) {
        results.push({
          success: false,
          platform,
          error: error.message,
        });
      }
    }

    return results;
  }

  private async publishToPlatform(blog: any, platform: Platform): Promise<PublishResult> {
    switch (platform) {
      case 'MEDIUM': return this.publishToMedium(blog);
      case 'LINKEDIN': return this.publishToLinkedIn(blog);
      case 'DEVTO': return this.publishToDevTo(blog);
      case 'HASHNODE': return this.publishToHashnode(blog);
      case 'WORDPRESS': return this.publishToWordPress(blog);
      case 'BLOGGER': return this.publishToBlogger(blog);
      default: throw new Error(`Platform ${platform} not supported`);
    }
  }

  private async publishToMedium(blog: any): Promise<PublishResult> {
    const { accessToken, authorId } = this.credentials.medium || {};
    if (!accessToken || !authorId) throw new Error('Medium credentials not configured');
    try {
      const response = await axios.post(`https://api.medium.com/v1/users/${authorId}/posts`, {
        title: blog.title,
        contentFormat: 'html',
        content: this.formatForMedium(blog),
        tags: blog.targetKeywords?.slice(0, 5) || [],
        publishStatus: 'public',
      }, { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } });
      return { success: true, platform: 'MEDIUM', url: response.data.data.url, platformPostId: response.data.data.id };
    } catch (error: any) { throw error; }
  }

  private async publishToLinkedIn(blog: any): Promise<PublishResult> {
    const { accessToken } = this.credentials.linkedin || {};
    if (!accessToken) throw new Error('LinkedIn credentials not configured');
    try {
      const userResponse = await axios.get('https://api.linkedin.com/v2/me', { headers: { Authorization: `Bearer ${accessToken}` } });
      const authorUrn = `urn:li:person:${userResponse.data.id}`;
      const response = await axios.post('https://api.linkedin.com/v2/ugcPosts', {
        author: authorUrn,
        lifecycleState: 'PUBLISHED',
        specificContent: { 'com.linkedin.ugc.ShareContent': { shareCommentary: { text: `${blog.title}\n\n${blog.excerpt || blog.metaDescription}` }, shareMediaCategory: 'ARTICLE', media: [{ status: 'READY', description: { text: blog.metaDescription }, originalUrl: blog.featuredImage || 'https://www.blogy.in', title: { text: blog.title } }] } },
        visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' },
      }, { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json', 'X-Restli-Protocol-Version': '2.0.0' } });
      return { success: true, platform: 'LINKEDIN', platformPostId: response.data.id };
    } catch (error: any) { throw error; }
  }

  private async publishToDevTo(blog: any): Promise<PublishResult> {
    const { apiKey } = this.credentials.devto || {};
    if (!apiKey) throw new Error('Dev.to credentials not configured');
    try {
      const response = await axios.post('https://dev.to/api/articles', {
        article: { title: blog.title, body_markdown: this.formatForDevTo(blog), published: true, tags: blog.targetKeywords?.slice(0, 4) || [], canonical_url: blog.canonicalUrl }
      }, { headers: { 'api-key': apiKey, 'Content-Type': 'application/json' } });
      return { success: true, platform: 'DEVTO', url: response.data.url, platformPostId: response.data.id.toString() };
    } catch (error: any) { throw error; }
  }

  private async publishToHashnode(blog: any): Promise<PublishResult> {
    const { apiKey, publicationId } = this.credentials.hashnode || {};
    if (!apiKey || !publicationId) throw new Error('Hashnode credentials not configured');
    try {
      const response = await axios.post('https://gql.hashnode.com', {
        query: `mutation CreatePublicationStory($input: CreateStoryInput!) { createPublicationStory(input: $input) { code success message post { _id slug title } } }`,
        variables: { input: { title: blog.title, contentMarkdown: blog.content, tags: blog.targetKeywords?.map((t: string) => ({ _id: t, name: t, slug: t })) || [], publicationId, coverImageURL: blog.featuredImage } },
      }, { headers: { Authorization: apiKey, 'Content-Type': 'application/json' } });
      const data = response.data.data.createPublicationStory;
      if (!data.success) throw new Error(data.message);
      return { success: true, platform: 'HASHNODE', url: `https://hashnode.com/post/${data.post.slug}`, platformPostId: data.post._id };
    } catch (error: any) { throw error; }
  }

  private async publishToWordPress(blog: any): Promise<PublishResult> {
    const { url, username, password } = this.credentials.wordpress || {};
    if (!url || !username || !password) throw new Error('WordPress credentials not configured');
    try {
      const auth = Buffer.from(`${username}:${password}`).toString('base64');
      const response = await axios.post(`${url}/wp-json/wp/v2/posts`, {
        title: blog.title, content: blog.htmlContent || blog.content, status: 'publish', excerpt: blog.excerpt || blog.metaDescription,
        meta: { _yoast_wpseo_title: blog.metaTitle, _yoast_wpseo_metadesc: blog.metaDescription }
      }, { headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' } });
      return { success: true, platform: 'WORDPRESS', url: response.data.link, platformPostId: response.data.id.toString() };
    } catch (error: any) { throw error; }
  }

  private async publishToBlogger(blog: any): Promise<PublishResult> {
    const { blogId, accessToken } = this.credentials.blogger || {};
    if (!blogId || !accessToken) throw new Error('Blogger credentials not configured');
    try {
      const response = await axios.post(`https://www.googleapis.com/blogger/v3/blogs/${blogId}/posts`, {
        kind: 'blogger#post', title: blog.title, content: blog.htmlContent || this.markdownToHtml(blog.content), labels: blog.targetKeywords?.slice(0, 5) || [],
      }, { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } });
      return { success: true, platform: 'BLOGGER', url: response.data.url, platformPostId: response.data.id };
    } catch (error: any) { throw error; }
  }

  private formatForMedium(blog: any): string {
    let content = `<h1>${blog.title}</h1>`;
    content += blog.htmlContent || this.markdownToHtml(blog.content);
    if (blog.canonicalUrl) content += `<p><em>Originally published at <a href="${blog.canonicalUrl}">${blog.canonicalUrl}</a></em></p>`;
    return content;
  }

  private formatForDevTo(blog: any): string {
    return `---
title: ${blog.title}
published: true
description: ${blog.metaDescription || ''}
tags: ${blog.targetKeywords?.slice(0, 4).join(', ') || ''}
canonical_url: ${blog.canonicalUrl || ''}
cover_image: ${blog.featuredImage || ''}
---

${blog.content}`;
  }

  private markdownToHtml(markdown: string): string {
    return markdown
      .replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/^\- (.+)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
      .replace(/\n\n/g, '</p><p>').replace(/^(.+)$/gm, '<p>$1</p>').replace(/<p><h/g, '<h').replace(/<\/h(\d)><\/p>/g, '</h$1>')
      .replace(/<p><ul>/g, '<ul>').replace(/<\/ul><\/p>/g, '</ul>').replace(/<p><\/p>/g, '');
  }
}
