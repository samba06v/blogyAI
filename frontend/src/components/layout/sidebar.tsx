'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Wand2, Search, Key, Send, FileText } from 'lucide-react';

const nav = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Blog Generator', href: '/blog-generator', icon: Wand2 },
  { name: 'SEO Analyzer', href: '/seo-analyzer', icon: Search },
  { name: 'Keyword Research', href: '/keyword-research', icon: Key },
  { name: 'Publisher', href: '/publisher', icon: Send },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <div className="w-64 bg-white border-r flex flex-col">
      <div className="p-6 font-bold text-2xl text-purple-600">Blogy AI</div>
      <nav className="flex-1 p-4 space-y-2">{nav.map(item => (
        <Link key={item.name} href={item.href} className={`flex items-center gap-3 p-2 rounded ${pathname === item.href ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-50'}`}>
          <item.icon className="w-5 h-5" /> {item.name}
        </Link>
      ))}</nav>
    </div>
  );
}
