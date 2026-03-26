'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Search, Loader2, BarChart3, FileText, CheckCircle2, Target } from 'lucide-react';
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
      const res = await api.post('/blogs/analyze-seo', { 
        content, 
        primaryKeyword: keyword,
        lsiKeywords: []
      });
      return res.data;
    },
    onSuccess: (data) => setResult(data),
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2 text-gray-900">
        <Search className="text-blue-500" /> SEO Analyzer
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle>Content Input</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Primary Keyword</label>
              <Input 
                placeholder="e.g., AI Content Marketing" 
                value={keyword} 
                onChange={e => setKeyword(e.target.value)} 
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Content to Analyze</label>
              <Textarea 
                className="min-h-[300px]" 
                placeholder="Paste your blog content here..."
                value={content} 
                onChange={e => setContent(e.target.value)} 
              />
            </div>
            <Button 
              className="w-full" 
              onClick={() => mutation.mutate()} 
              disabled={mutation.isPending || !content || !keyword}
            >
              {mutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <Search className="mr-2" />}
              Analyze SEO
            </Button>
          </CardContent>
        </Card>
        
        <div className="lg:col-span-2">
          {result && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <ScoreCard title="SEO Score" score={result.score} icon={<BarChart3 className="w-5 h-5" />} color="blue" />
                <ScoreCard title="Readability" score={result.readability} icon={<FileText className="w-5 h-5" />} color="green" />
                <ScoreCard title="Keyword Density" score={result.keywordDensity} icon={<Target className="w-5 h-5" />} color="purple" suffix="%" />
                <ScoreCard title="Snippet Ready" score={result.snippetReadiness} icon={<CheckCircle2 className="w-5 h-5" />} color="orange" />
              </div>

              <Card>
                <CardHeader><CardTitle>Content Metrics</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <MetricItem label="Word Count" value={result.metrics?.wordCount} />
                    <MetricItem label="Sentences" value={result.metrics?.sentenceCount} />
                    <MetricItem label="Avg Sentence Length" value={result.metrics?.avgSentenceLength} />
                    <MetricItem label="Keyword Count" value={result.metrics?.primaryKeywordCount} />
                    <MetricItem label="H1 Tags" value={result.metrics?.headingsCount?.h1} />
                    <MetricItem label="H2 Tags" value={result.metrics?.headingsCount?.h2} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>SEO Checks</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <CheckItem 
                      label="Keyword in Title" 
                      checked={result.metrics?.primaryKeywordInTitle} 
                    />
                    <CheckItem 
                      label="Keyword in First 100 Words" 
                      checked={result.metrics?.primaryKeywordInFirst100} 
                    />
                    <CheckItem 
                      label="Has FAQ Section" 
                      checked={result.metrics?.hasFAQ} 
                    />
                    <CheckItem 
                      label="Has Call-to-Action" 
                      checked={result.metrics?.hasCTA} 
                    />
                    <CheckItem 
                      label="Has Bullet Lists" 
                      checked={result.metrics?.hasBulletLists} 
                    />
                  </div>
                </CardContent>
              </Card>

              {result.metrics?.lsiKeywordsFound?.length > 0 && (
                <Card>
                  <CardHeader><CardTitle>LSI Keywords Found</CardTitle></CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {result.metrics.lsiKeywordsFound.map((kw: string, i: number) => (
                        <Badge key={i} variant="secondary">{kw}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
          
          {!result && !mutation.isPending && (
            <Card>
              <CardContent className="p-12 text-center text-gray-500">
                <Search className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Enter your content and keyword, then click "Analyze SEO" to get detailed insights.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function ScoreCard({ title, score, icon, color = 'blue', suffix = '' }: any) {
  const colorClasses: any = {
    blue: 'text-blue-500 bg-blue-50',
    green: 'text-green-500 bg-green-50',
    purple: 'text-purple-500 bg-purple-50',
    orange: 'text-orange-500 bg-orange-50',
  };
  
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={colorClasses[color]}>{icon}</span>
          <span className="text-2xl font-bold">{score}{suffix}</span>
        </div>
        <Progress value={suffix ? score : Math.min(score, 100)} className="h-2 mb-2" />
        <p className="text-sm text-gray-600">{title}</p>
      </CardContent>
    </Card>
  );
}

function MetricItem({ label, value }: any) {
  return (
    <div className="p-3 bg-gray-50 rounded">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-lg font-semibold">{value || 0}</p>
    </div>
  );
}

function CheckItem({ label, checked }: any) {
  return (
    <div className="flex items-center gap-2 p-2 rounded hover:bg-gray-50">
      {checked ? (
        <CheckCircle2 className="w-5 h-5 text-green-500" />
      ) : (
        <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
      )}
      <span className={checked ? 'text-gray-900' : 'text-gray-500'}>{label}</span>
    </div>
  );
}
