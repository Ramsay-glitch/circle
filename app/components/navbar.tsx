'use client';

import Link from 'next/link';
import { Bell, Menu, MessageCircle, Plus } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="feed-nav-wrap">
      <nav className="feed-nav mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Campus Circle home">
          <span className="feed-logo-mark"><span /></span>
          <span className="feed-logo-text">circle</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          <Link href="/" className="feed-nav-link feed-nav-current">Home</Link>
          <Link href="/students" className="feed-nav-link">Network</Link>
          <Link href="/projects" className="feed-nav-link">Projects</Link>
          <Link href="/events" className="feed-nav-link">Events</Link>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link href="/messages" className="feed-top-icon" aria-label="Messages"><MessageCircle size={18} /></Link>
          <button className="feed-top-icon hidden sm:grid" aria-label="Notifications"><Bell size={18} /></button>
          <Link href="/posts/create" className="feed-nav-create"><Plus size={16} /><span className="hidden sm:inline">Create</span></Link>
          <button className="feed-top-icon grid md:hidden" aria-label="Menu"><Menu size={19} /></button>
        </div>
      </nav>
    </header>
  );
}
