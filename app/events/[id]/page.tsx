'use client';

import Navbar from '../../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { useState } from 'react';
import { Calendar, Users, MapPin, Heart, Share2, MessageCirclePlus, CheckCircle } from 'lucide-react';

export default async function EventPage({ params }: { params: any }) {
  const eventId = parseInt(params.id);
  const [rsvpStatus, setRsvpStatus] = useState<'none' | 'going' | 'maybe'>('none');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch event
  const event = await api.getEvent(eventId);

  // RSVP to event
  const updateRsvp = async (status: 'going' | 'maybe') => {
    try {
      // In a real app, this would be an API call to update RSVP
      // For now, we'll just update the state
      setRsvpStatus(status);
    } catch (err) {
      setError('Failed to update RSVP');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Loading event...</h2>
          </div>
        </main>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Event not found</h2>
            <p className="body-text text-gray-500 dark:text-gray-400">
              The event you're looking for doesn't exist.
            </p>
            <Link
              href="/events"
              className="mt-6 inline-flex items-center px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
            >
              Back to Events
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
          {/* Event Header */}
          <div className="card-elevated">
            <div className="relative">
              {/* Background Image */}
              {event.image_url ? (
                <img
                  src={event.image_url}
                  alt={`${event.title} banner`}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-600 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold">
                    {event.title.charAt(0)}
                  </div>
                </div>
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-black/10 to-black/30"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <h1 className="h1-display text-white">{event.title}</h1>
                </div>

                <p className="body-text text-white/90 mb-4 leading-relaxed">
                  {event.description}
                </p>

                {/* Event Details */}
                <div className="flex items-center space-x-6 text-white/80">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      {new Date(event.start_time).toLocaleDateString()} {new Date(event.start_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {event.end_time ? new Date(event.end_time).toLocaleDateString() + ' ' + new Date(event.end_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'TBD'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{event.location || 'Location TBD'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">0 Attendees</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">0 Likes</span>
                  </div>
                </div>

                {/* RSVP Section */}
                <div className="mt-6 space-x-4">
                  <button
                    onClick={() => updateRsvp('going')}
                    disabled={rsvpStatus === 'going'}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${rsvpStatus === 'going' ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white' : 'bg-white/20 border border-white/20 text-gray-900 hover:bg-white/30 dark:border-gray-800/20 dark:hover:text-white dark:hover:bg-white/10'}`}
                  >
                    {rsvpStatus === 'going' ? 'Going' : 'I\'m Going'}
                    <CheckCircle className="ml-2 w-4 h-4" />
                  </button>
                  <button
                    onClick={() => updateRsvp('maybe')}
                    disabled={rsvpStatus === 'maybe'}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${rsvpStatus === 'maybe' ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white' : 'bg-white/20 border border-white/20 text-gray-900 hover:bg-white/30 dark:border-gray-800/20 dark:hover:text-white dark:hover:bg-white/10'}`}
                  >
                    {rsvpStatus === 'maybe' ? 'Maybe' : 'Maybe'}
                    <MessageCirclePlus className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Event Actions */}
          <div className="space-y-6">
            <h2 className="h2-heading flex items-center space-x-3">
              <Share2 className="w-5 h-5 text-indigo-500" />
              Share Event
            </h2>
            <p className="body-text text-gray-600 dark:text-gray-300 max-w-xl">
              Let others know about this event
            </p>
            <div className="flex space-x-4">
              <button
                className="flex-1 px-4 py-2 bg-white/20 border border-white/20 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-white/30 transition-all duration-200 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
              >
                Copy Link
              </button>
              <button
                className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-md hover:shadow-lg transform hover:-scale-105 transition-all duration-300"
              >
                Share on Social
                <Share2 className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>

          {error && (
            <div className="px-4 py-3 bg-red-50/50 border border-red-500/50 text-red-600 rounded-xl dark:bg-red-900/50 dark:border-red-900/50 dark:text-red-400">
              {error}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
