'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, Loader2, CheckCircle, Settings, Sparkles, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { api } from '@/lib/api';

const formSchema = z.object({
  primaryKeyword: z.string().min(2, 'Keyword must be at least 2 characters'),
  tone: z.enum(['professional', 'casual', 'technical', 'conversational']),
  wordCount: z.number().min(500).max(5000),
});

const generationSteps = [
  { id: 'keyword', label: 'Analyzing Keywords', icon: '🔍' },
  { id: 'serp', label: 'SERP Analysis', icon: '📊' },
  { id: 'outline', label: 'Creating Outline', icon: '📝' },
  { id: 'content', label: 'Generating Content', icon: '✍️' },
  { id: 'seo', label: 'SEO Optimization', icon: '🎯' },
  { id: 'humanize', label: 'Humanizing Content', icon: '🤖' },
];

export default function BlogGeneratorPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedBlog, setGeneratedBlog] = useState<any>(null);

  const form = useForm<any>({
    resolver: zodResolver(formSchema),
    defaultValues: { primaryKeyword: '', tone: 'professional', wordCount: 1500 },
  });

  const generateMutation = useMutation({
    mutationFn: async (data: any) => {
      setIsGenerating(true);
      for (let i = 0; i < generationSteps.length; i++) {
        setCurrentStep(i);
        await new Promise(r => setTimeout(r, 1000));
      }
      const res = await api.post('/blog/generate', data);
      return res.data;
    },
    onSuccess: (data) => { setGeneratedBlog(data.data); setIsGenerating(false); },
    onError: () => setIsGenerating(false),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-yellow-500" /> AI Blog Generator
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle>Settings</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit((d: any) => generateMutation.mutate(d))} className="space-y-4">
              <div><Label>Primary Keyword</Label><Input {...form.register('primaryKeyword')} /></div>
              <div><Label>Tone</Label>
                <select className="w-full p-2 border rounded" {...form.register('tone')}>
                  <option value="professional">Professional</option><option value="casual">Casual</option>
                </select></div>
              <Button type="submit" className="w-full" disabled={isGenerating}>
                {isGenerating ? <Loader2 className="animate-spin" /> : 'Generate Blog'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          {isGenerating && (
            <Card><CardContent className="p-6 text-center">
              <Progress value={((currentStep + 1) / generationSteps.length) * 100} className="mb-4" />
              <p className="text-lg font-medium">{generationSteps[currentStep].label}...</p>
            </CardContent></Card>
          )}
          {generatedBlog && !isGenerating && (
            <Card><CardHeader><CardTitle>{generatedBlog.blog.title}</CardTitle></CardHeader>
              <CardContent><div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: generatedBlog.blog.htmlContent }} /></CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
