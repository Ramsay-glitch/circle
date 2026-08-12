'use client';

import Navbar from '../../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { useState } from 'react';
import { Trophy, Users, Calendar, Heart, Share2, MessageCirclePlus, CheckCircle, Users as UsersIcon } from 'lucide-react';

export default async function CompetitionPage({ params }: { params: any }) {
  const competitionId = parseInt(params.id);
  const [joined, setJoined] = useState(false);
  const [updates, setUpdates] = useState<any[]>([]);
  const [newUpdate, setNewUpdate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch competition
  const competition = await api.getCompetition(competitionId);

  // Fetch updates
  const fetchUpdates = async () => {
    try {
      const updatesData = await api.getCompetitionUpdates(competitionId);
      setUpdates(updatesData);
    } catch (err) {
      console.error('Error fetching updates:', err);
    } finally {
      setLoading(false);
    }
  };

  // Join competition
  const joinCompetition = async () => {
    try {
      // In a real app, this would be an API call to join the competition
      // For now, we'll just toggle the state
      setJoined(!joined);
    } catch (err) {
      setError('Failed to join competition');
      console.error(err);
    }
  };

  // Post update
  const postUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUpdate.trim()) return;

    setLoading(true);
    try {
      await api.createCompetitionUpdate({
        competition_id: competitionId,
        content: newUpdate.trim(),
      });
      setNewUpdate('');
      await fetchUpdates();
    } catch (err: any) {
      setError(err.message || 'Failed to post update');
    } finally {
      setLoading(false);
    }
  };

  // Fetch updates on load
  // Note: Using useEffect would require useEffect hook, but we're already in an async component
  // For simplicity, we'll call it directly
  fetchUpdates().catch(console.error);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Trophy className="w-5 h-5 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Loading competition...</h2>
          </div>
        </main>
      </div>
    );
  }

  if (!competition) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Competition not found</h2>
            <p className="body-text text-gray-500 dark:text-gray-400">
              The competition you're looking for doesn't exist.
            </p>
            <Link
              href="/competitions"
              className="mt-6 inline-flex items-center px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
            >
              Back to Competitions
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-4xl mx-auto py-12 sm:py-16 lg:py-20 lg:px-8">
        <div className="space-y-8">
          {/* Competition Header */}
          <div className="card-elevated">
            <div className="relative">
              {/* Background Image */}
              {competition.image_url ? (
                <img
                  src={competition.image_url}
                  alt={`${competition.title} banner`}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-600 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold">
                    {competition.title.charAt(0)}
                  </div>
                </div>
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-black/10 to-black/30"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <h1 className="h1-display text-white">{competition.title}</h1>
                </div>

                {competition.organizer && (
                  <p className="text-white/90 mb-2">
                    Organized by {competition.organizer}
                  </p>
                )}

                <p className="body-text text-white/90 mb-4 leading-relaxed">
                  {competition.description}
                </p>

                {/* Dates & Status */}
                <div className="flex items-center space-x-6 text-white/80">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      {new Date(competition.start_date).toLocaleDateString()} - {competition.end_date ? new Date(competition.end_date).toLocaleDateString() : 'Ongoing'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">0 Participants</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">0 Likes</span>
                  </div>
                  {!joined && (
                    <button
                      onClick={joinCompetition}
                      className="px-4 py-2 bg-white/20 border border-white/20 rounded-md text-sm font-medium text-white hover:bg-white/30 transition-all duration-200"
                    >
                      Join Competition
                    </button>
                  )}
                  {joined && (
                    <button
                      className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-md hover:shadow-lg transform hover:-scale-105 transition-all duration-300"
                    >
                      Joined
                      <CheckCircle className="ml-2 w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Updates Section */}
          <div className="space-y-6">
            <h2 className="h2-heading flex items-center space-x-3">
              <MessageCirclePlus className="w-5 h-5 text-indigo-500" />
              Updates
            </h2>

            {/* Post Update Form */}
            <div className="card-glass p-5">
              <form onSubmit={postUpdate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    Share an update
                  </label>
                  <div className="relative">
                    <MessageCirclePlus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <textarea
                      value={newUpdate}
                      onChange={(e) => setNewUpdate(e.target.value)}
                      placeholder="What's happening with the competition?"
                      className="block w-full pl-10 pr-4 py-3 bg-white/20 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 h-24 resize-none"
                      disabled={loading}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || !newUpdate.trim()}
                  className="w-full flex items-center justify-center px-5 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Posting...' : 'Post Update'}
                  <Share2 className="ml-2 w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Updates List */}
            <div className="space-y-4">
              {updates.length > 0 ? (
                updates.map((update: any) => (
                  <div key={update.id} className="card-glass p-4">
                    <div className="flex items-start space-x-3">
                      {/* Avatar */}
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium">U</span>
                        </div>
                      </div>

                      {/* Update Content */}
                      <div className="ml-4 w-0 flex-1 space-y-2">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            Competition Update
                          </h3>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(update.created_at).toLocaleString()}
                          </span>
                        </div>
                        <p className="body-text text-gray-600 dark:text-gray-300">
                          {update.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="body-text text-gray-500 dark:text-gray-400">
                    No updates yet. Be the first to share something!
                  </p>
                </div>
              )}
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-50/50 border border-red-500/50 text-red-600 rounded-xl dark:bg-red-900/50 dark:border-red-900/50 dark:text-red-400">
                {error}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
