import Link from 'next/link';
import { ArrowUpRight, Bookmark, Heart, MessageCircle, Plus, Send, Sparkles } from 'lucide-react';
import Navbar from './components/navbar';
import { api } from './lib/api';

export const metadata = {
  title: 'Home — Campus Circle',
  description: 'A shared feed for ambitious students.',
};

const accents = [
  'from-cyan-400 via-blue-500 to-violet-500',
  'from-fuchsia-400 via-violet-500 to-indigo-500',
  'from-amber-300 via-orange-400 to-rose-500',
  'from-emerald-300 via-teal-500 to-cyan-600',
  'from-pink-400 via-rose-500 to-orange-400',
];

function relativeDate(date: string) {
  const delta = Date.now() - new Date(date).getTime();
  const hours = Math.max(1, Math.round(delta / 3_600_000));
  return hours < 24 ? `${hours}h ago` : `${Math.round(hours / 24)}d ago`;
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default async function Home() {
  const [posts, users] = await Promise.all([api.getPosts(), api.getUsers()]);
  const usersById = new Map(users.map((user) => [user.id, user]));
  const demoUser = users.find((user) => user.is_demo) ?? null;
  const greetingName = demoUser?.name.split(' ')[0] || 'Student';

  return (
    <div className="feed-shell min-h-screen overflow-hidden">
      <div className="feed-orb feed-orb-one" />
      <div className="feed-orb feed-orb-two" />
      <div className="feed-noise" />
      <Navbar />

      <main className="feed-layout relative mx-auto px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <aside className="feed-left-rail">
          <div className="feed-side-card sticky top-28">
            <p className="feed-eyebrow">Your space</p>
            <nav className="mt-4 space-y-1" aria-label="Home feed options">
              <Link href="/" className="feed-side-link feed-side-link-active"><Sparkles size={16} /> For you</Link>
              <Link href="/students" className="feed-side-link"><span className="feed-dot bg-violet-500" /> Campus network</Link>
              <Link href="/projects" className="feed-side-link"><span className="feed-dot bg-sky-500" /> Project board</Link>
              <Link href="/events" className="feed-side-link"><span className="feed-dot bg-amber-400" /> This week</Link>
            </nav>
          </div>
        </aside>

        <section className="feed-main-column">
          <header className="mb-5 px-1 sm:mb-6">
            <div>
              <p className="feed-eyebrow">The campus network</p>
              <h1 className="feed-title mt-2">Good morning, <span>{greetingName}.</span></h1>
            </div>
            <p className="feed-subtitle mt-2">Fresh ideas, collaborators, and opportunities from your student community.</p>
          </header>

          <Link href="/posts/create" className="feed-composer mb-5 flex items-center gap-3 sm:mb-6">
            <span className="feed-avatar feed-avatar-self">{demoUser ? initials(demoUser.name) : 'S'}</span>
            <span className="feed-composer-prompt">Share an idea with your community…</span>
            <span className="feed-composer-action"><Plus size={17} /> <span className="hidden sm:inline">Create</span></span>
          </Link>

          <div className="mb-5 flex items-center justify-between px-1">
            <h2 className="text-sm font-semibold tracking-tight text-slate-700">Latest from your network</h2>
            <span className="text-xs font-medium text-slate-400">{posts.length} conversations</span>
          </div>

          <div className="space-y-4">
            {posts.length ? posts.map((post, index) => {
              const accent = accents[(post.author_id - 1) % accents.length];
              const author = usersById.get(post.author_id);
              const authorName = author?.name ?? `Student ${post.author_id}`;
              return (
                <article key={post.id} className="feed-post">
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <Link href={`/students/${post.author_id}`} className={`feed-avatar bg-gradient-to-br ${accent}`} aria-label={`View ${authorName}'s profile`}>
                      {initials(authorName)}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link href={`/students/${post.author_id}`} className="feed-author">{authorName}</Link>
                          <p className="feed-meta">{author?.college ?? 'Campus community'} <span>·</span> {relativeDate(post.created_at)}</p>
                        </div>
                        <button className="feed-icon-button" aria-label="Save post"><Bookmark size={17} /></button>
                      </div>
                      <Link href={`/posts/${post.id}`} className="block">
                        <h3 className="feed-post-title">{post.title}</h3>
                        <p className="feed-post-copy">{post.content}</p>
                      </Link>
                      <div className="feed-post-footer flex items-center gap-1">
                        <button className="feed-action"><Heart size={17} /> <span>{12 + index * 3}</span></button>
                        <Link href={`/posts/${post.id}`} className="feed-action"><MessageCircle size={17} /> <span>{5 + index}</span></Link>
                        <button className="feed-action ml-auto" aria-label="Share post"><Send size={16} /></button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }) : (
              <div className="feed-empty">
                <Sparkles size={24} />
                <h2>No conversations yet</h2>
                <p>Start the first thread in your community.</p>
                <Link href="/posts/create">Create a post <ArrowUpRight size={16} /></Link>
              </div>
            )}
          </div>
        </section>

        <aside className="feed-right-rail">
          <div className="sticky top-28 space-y-5">
            <section className="feed-side-card">
              <div className="flex items-center justify-between"><p className="feed-eyebrow">On campus</p><span className="feed-live"><i /> LIVE</span></div>
              <p className="mt-3 text-[15px] font-semibold tracking-tight text-slate-700">Make the most of this week.</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">Discover events, teams, and conversations that move your ideas forward.</p>
              <Link href="/events" className="feed-discover">Explore events <ArrowUpRight size={14} /></Link>
            </section>
            <section className="feed-side-card">
              <p className="feed-eyebrow">Trending now</p>
              <div className="mt-3 space-y-3">
                <Link href="/projects" className="feed-trend"><span>01</span><p>AI study tools <small>32 discussions</small></p></Link>
                <Link href="/competitions" className="feed-trend"><span>02</span><p>Hackathon season <small>18 discussions</small></p></Link>
                <Link href="/events" className="feed-trend"><span>03</span><p>Design meetups <small>14 discussions</small></p></Link>
              </div>
            </section>
          </div>
        </aside>
      </main>
    </div>
  );
}
