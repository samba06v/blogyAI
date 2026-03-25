'use client';

import { Bell, Search, User, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="h-16 bg-white border-b px-6 flex items-center justify-between">
      <div className="flex-1 max-w-xl"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><Input placeholder="Search..." className="pl-10" /></div></div>
      <div className="flex items-center gap-4"><Button variant="ghost" size="icon"><Bell /></Button>
        <div className="flex items-center gap-2"><div className="w-8 h-8 bg-purple-500 rounded-full" /><span className="font-medium">Hackathon Team</span></div>
      </div>
    </header>
  );
}

function Input(props: any) { return <input className={`border rounded px-3 py-1 ${props.className}`} {...props} />; }
