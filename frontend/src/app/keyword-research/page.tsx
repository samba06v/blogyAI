'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Search, Loader2, Target, Layers, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';

export default function KeywordResearchPage() {
  const [keyword, setKeyword] = useState('');
  const [data, setData] = useState<any>(null);

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await api.post('/blogs/keyword-research', { keyword });
      return res.data;
    },
    onSuccess: (data) => setData(data),
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2 text-gray-900"><Target className="text-green-500" /> Keyword Research</h1>
      <Card>
        <CardContent className="p-4 flex gap-4">
          <Input 
            placeholder="Enter keyword to research..." 
            value={keyword} 
            onChange={e => setKeyword(e.target.value)} 
          />
          <Button onClick={() => mutation.mutate()} disabled={mutation.isPending}>
            {mutation.isPending ? <Loader2 className="animate-spin" /> : 'Research'}
          </Button>
        </CardContent>
      </Card>
      
      {data && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Search Volume</p>
                <p className="text-2xl font-bold">{data.searchVolume || 'N/A'}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Difficulty</p>
                <p className="text-2xl font-bold">{data.difficulty || 'N/A'}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Search Intent</p>
                <p className="text-2xl font-bold">{data.searchIntent || 'N/A'}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-gray-500">Word Count</p>
                <p className="text-2xl font-bold">{data.recommendedWordCount || 'N/A'}</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader><CardTitle>LSI Keywords</CardTitle></CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {data.lsiKeywords?.map((kw: string, i: number) => (
                    <Badge key={i} variant="secondary">{kw}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Long-Tail Keywords</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {data.longTailKeywords?.map((kw: string, i: number) => (
                    <div key={i} className="text-sm p-2 bg-gray-50 rounded text-gray-900">{kw}</div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Related Questions</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {data.relatedQuestions?.map((q: string, i: number) => (
                    <div key={i} className="text-sm p-2 bg-blue-50 rounded text-gray-900">{q}</div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Content Strategy</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm mb-2 text-gray-900"><strong>Angle:</strong> {data.contentAngle}</p>
                <div className="space-y-1">
                  <p className="text-xs text-gray-600">SERP Gaps:</p>
                  {data.serpGaps?.map((gap: string, i: number) => (
                    <div key={i} className="text-xs p-2 bg-yellow-50 rounded text-gray-900">{gap}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
