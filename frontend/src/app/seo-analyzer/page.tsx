'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Search, Loader2, BarChart3, FileText, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { api } from '@/lib/api';

export default function SEOAnalyzerPage() {
  const [content, setContent] = useState('');
  const [keyword, setKeyword] = useState('');
  const [result, setResult] = useState<any>(null);

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await api.post('/seo/analyze', { content, keyword });
      return res.data;
    },
    onSuccess: (data) => setResult(data.data),
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2"><Search className="text-blue-500" /> SEO Analyzer</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1"><CardHeader><CardTitle>Content</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Textarea className="min-h-[300px]" value={content} onChange={e => setContent(e.target.value)} />
            <Input placeholder="Keyword" value={keyword} onChange={e => setKeyword(e.target.value)} />
            <Button className="w-full" onClick={() => mutation.mutate()} disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="animate-spin" /> : 'Analyze'}
            </Button>
          </CardContent>
        </Card>
        <div className="lg:col-span-2">
          {result && (
            <div className="grid grid-cols-2 gap-4">
              <ScoreCard title="SEO Score" score={result.score} icon={<BarChart3 />} />
              <ScoreCard title="Readability" score={result.readability} icon={<FileText />} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ScoreCard({ title, score, icon }: any) {
  return (
    <Card><CardContent className="p-4"><div className="flex justify-between mb-2"><span>{icon}</span><span className="text-2xl font-bold">{score}</span></div>
      <Progress value={score} className="h-2" /><p className="text-sm text-gray-500 mt-1">{title}</p></CardContent></Card>
  );
}
