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
  const { data: blogs } = useQuery({ queryKey: ['blogs-to-publish'], queryFn: () => api.get('/blogs') });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2"><Send className="text-purple-500" /> Multi-Platform Publisher</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card><CardHeader><CardTitle>Select Blog</CardTitle></CardHeader>
          <CardContent><div className="space-y-2">{blogs?.data?.data?.map((b: any) => (
            <div key={b.id} onClick={() => setSelectedBlog(b.id)} className={`p-3 rounded cursor-pointer ${selectedBlog === b.id ? 'bg-purple-100 border-purple-500 border' : 'bg-gray-50'}`}>{b.title}</div>
          ))}</div></CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Platforms</CardTitle></CardHeader>
          <CardContent><div className="grid grid-cols-2 gap-4">{PLATFORMS.map(p => (
            <div key={p.id} className="p-4 border rounded flex items-center justify-between"><span>{p.icon} {p.name}</span><Button size="sm">Publish</Button></div>
          ))}</div></CardContent></Card>
      </div>
    </div>
  );
}
