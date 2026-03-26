'use client';

import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Send, CheckCircle, Clock, ExternalLink, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';

const PLATFORMS = [
  { id: 'MEDIUM', name: 'Medium', icon: '📝' }, { id: 'LINKEDIN', name: 'LinkedIn', icon: '💼' },
  { id: 'DEVTO', name: 'Dev.to', icon: '👩💻' }, { id: 'HASHNODE', name: 'Hashnode', icon: '📘' },
];

export default function PublisherPage() {
  const [selectedBlog, setSelectedBlog] = useState<string | null>(null);
  const [selectedBlogData, setSelectedBlogData] = useState<any>(null);
  
  const { data: blogs, isLoading } = useQuery({ 
    queryKey: ['blogs-to-publish'], 
    queryFn: async () => {
      const res = await api.get('/blogs');
      return res.data;
    }
  });

  const handleSelectBlog = (blog: any) => {
    setSelectedBlog(blog.id);
    setSelectedBlogData(blog);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2 text-gray-900">
          <Send className="text-purple-500" /> Multi-Platform Publisher
        </h1>
        <p className="text-gray-600 mt-2">Publish your blogs to multiple platforms with one click</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Select Blog to Publish</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="animate-spin" />
              </div>
            ) : blogs?.blogs?.length > 0 ? (
              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {blogs.blogs.map((b: any) => (
                  <div 
                    key={b.id} 
                    onClick={() => handleSelectBlog(b)} 
                    className={`p-3 rounded cursor-pointer transition-all ${
                      selectedBlog === b.id 
                        ? 'bg-purple-100 border-purple-500 border-2' 
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <p className="font-medium text-sm line-clamp-2 text-gray-900">{b.title}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {b.wordCount} words • {new Date(b.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-8 text-gray-500">
                <p>No blogs available</p>
                <p className="text-sm mt-2">Generate a blog first to publish</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Publishing Platforms</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedBlogData ? (
              <div className="space-y-4">
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="text-sm font-medium text-purple-900 mb-1">Selected Blog:</p>
                  <p className="font-semibold">{selectedBlogData.title}</p>
                  <p className="text-sm text-gray-600 mt-2">
                    {selectedBlogData.wordCount} words • SEO Score: {selectedBlogData.seoScore || 'N/A'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PLATFORMS.map(p => (
                    <PlatformCard 
                      key={p.id} 
                      platform={p} 
                      blogId={selectedBlog} 
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center p-12 text-gray-500">
                <Send className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Select a blog from the left to start publishing</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PlatformCard({ platform, blogId }: any) {
  const [status, setStatus] = useState<'idle' | 'publishing' | 'success' | 'error'>('idle');

  const handlePublish = async () => {
    setStatus('publishing');
    // Simulate publishing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStatus('success');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div className="p-4 border-2 rounded-lg hover:border-purple-300 transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{platform.icon}</span>
          <span className="font-semibold">{platform.name}</span>
        </div>
        {status === 'success' && <CheckCircle className="text-green-500 w-5 h-5" />}
      </div>
      
      <Button 
        size="sm" 
        className="w-full"
        onClick={handlePublish}
        disabled={status === 'publishing' || status === 'success'}
        variant={status === 'success' ? 'outline' : 'default'}
      >
        {status === 'publishing' && <Loader2 className="animate-spin mr-2 w-4 h-4" />}
        {status === 'success' && <CheckCircle className="mr-2 w-4 h-4" />}
        {status === 'idle' && 'Publish'}
        {status === 'publishing' && 'Publishing...'}
        {status === 'success' && 'Published'}
        {status === 'error' && 'Retry'}
      </Button>
      
      {status === 'success' && (
        <a 
          href="#" 
          className="text-xs text-purple-600 hover:underline flex items-center gap-1 mt-2 justify-center"
        >
          View on {platform.name} <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </div>
  );
}
