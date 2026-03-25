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
      const res = await api.post('/keywords/analyze', { keyword });
      return res.data;
    },
    onSuccess: (data) => setData(data.data),
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2"><Target className="text-green-500" /> Keyword Research</h1>
      <Card><CardContent className="p-4 flex gap-4"><Input value={keyword} onChange={e => setKeyword(e.target.value)} /><Button onClick={() => mutation.mutate()} disabled={mutation.isPending}>Research</Button></CardContent></Card>
      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Volume</p><p className="text-2xl font-bold">{data.volume}</p></CardContent></Card>
          <Card><CardContent className="p-4"><p className="text-sm text-gray-500">Difficulty</p><p className="text-2xl font-bold">{data.difficulty}</p></CardContent></Card>
        </div>
      )}
    </div>
  );
}
