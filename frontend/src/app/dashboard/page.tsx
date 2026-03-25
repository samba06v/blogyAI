'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { FileText, TrendingUp, Eye, Target, Zap, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function DashboardPage() {
  const { data: stats } = useQuery({ queryKey: ['dashboard-stats'], queryFn: () => api.get('/analytics/dashboard'), enabled: false });
  const trafficData = [
    { month: 'Jan', organic: 4000, direct: 2400 }, { month: 'Feb', organic: 5000, direct: 2800 },
    { month: 'Mar', organic: 6200, direct: 3100 }, { month: 'Apr', organic: 7800, direct: 3500 },
    { month: 'May', organic: 9100, direct: 3800 }, { month: 'Jun', organic: 11000, direct: 4200 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's your content performance overview.</p>
        </div>
        <Button className="gap-2"><RefreshCw className="w-4 h-4" /> Refresh Data</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Blogs" value="48" trend="+12%" icon={<FileText className="text-blue-600" />} bgColor="bg-blue-100" />
        <StatCard title="Organic Traffic" value="24.5K" trend="+28%" icon={<TrendingUp className="text-green-600" />} bgColor="bg-green-100" />
        <StatCard title="Avg. SEO Score" value="82.4" trend="+5.2" icon={<Target className="text-purple-600" />} bgColor="bg-purple-100" />
        <StatCard title="Keywords Ranking" value="156" trend="+23" icon={<Zap className="text-orange-600" />} bgColor="bg-orange-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card><CardHeader><CardTitle>Traffic Overview</CardTitle></CardHeader>
          <CardContent><ResponsiveContainer width="100%" height={300}>
            <LineChart data={trafficData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip />
              <Line type="monotone" dataKey="organic" stroke="#0088FE" strokeWidth={2} name="Organic" />
              <Line type="monotone" dataKey="direct" stroke="#00C49F" strokeWidth={2} name="Direct" />
            </LineChart></ResponsiveContainer></CardContent>
        </Card>
        <RecentBlogsCard />
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon, bgColor }: any) {
  return (
    <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div>
      <p className="text-sm text-gray-500">{title}</p><p className="text-3xl font-bold mt-1">{value}</p>
      <p className="text-sm text-green-600 flex items-center mt-1"><ArrowUpRight className="w-4 h-4" /> {trend} this month</p>
    </div><div className={`w-12 h-12 ${bgColor} rounded-full flex items-center justify-center`}>{icon}</div></div></CardContent></Card>
  );
}

function RecentBlogsCard() {
  return (
    <Card><CardHeader><CardTitle>Recent Blogs</CardTitle></CardHeader>
      <CardContent><div className="space-y-4">
        {[1, 2, 3].map((_, i) => (
          <div key={i} className="flex items-center justify-between p-3 border-b last:border-0">
            <div><p className="font-medium">How AI is Transforming Content Marketing</p><p className="text-sm text-gray-500">Published 2 days ago</p></div>
            <div className="flex items-center gap-2"><span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Score: 89</span></div>
          </div>
        ))}
      </div></CardContent></Card>
  );
}
