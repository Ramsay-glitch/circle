import Navbar from '../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { Trophy, Users, Calendar, Heart } from 'lucide-react';

export default async function CompetitionsPage() {
  const competitions = await api.getCompetitions();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-7xl mx-auto py-16 sm:py-20 lg:py-24 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="h1-display bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                Competitions
              </h1>
              <p className="body-text mt-2 text-gray-600 dark:text-gray-300 max-w-xl">
                Discover competitions and challenges to showcase your skills
              </p>
            </div>
            <Link
              href="/competitions/create"
              className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Create Competition
              <Trophy className="ml-2 w-4 h-4" />
            </Link>
          </div>

          {/* Competitions Grid */}
          <div className="grid-premium">
            {competitions.map((competition) => (
              <Link
                key={competition.id}
                href={`/competitions/${competition.id}`}
                className="card-elevated hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="p-6">
                  <div className="space-y-5">
                    {/* Competition Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center">
                          <Trophy className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h2 className="h2-heading mb-1">{competition.title}</h2>
                          <p className="body-text text-gray-500 dark:text-gray-400">
                            Competition by {/* In real app: get organizer info */}
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-white/20 border border-white/20 rounded-md text-sm font-medium text-gray-600 hover:bg-white/30 transition-all duration-200 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10">
                        {/* Status badge */}
                        {competition.end_date ? (
                          <span className="px-2 py-0.5 bg-indigo-600/20 text-indigo-600 rounded text-xs">Upcoming</span>
                        ) : (
                          <span className="px-2 py-0.5 bg-gray-500/20 text-gray-500 rounded text-xs">Ongoing</span>
                        )}
                      </span>
                    </div>

                    {/* Competition Description */}
                    <p className="body-text line-clamp-3">
                      {competition.description}
                    </p>

                    {/* Competition Stats */}
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10 dark:border-gray-800/10">
                      <div className="flex items-center space-x-2">
                        <Users className="w-3 h-3" />
                        <span className="text-sm">Participants: 0</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-3 h-3" />
                        <span className="text-sm">
                          {competition.start_date} - {competition.end_date || 'Ongoing'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Heart className="w-3 h-3" />
                        <span className="text-sm">0 Likes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}