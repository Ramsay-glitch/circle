'use client';

import Navbar from '../../components/navbar';
import Link from 'next/link';
import { useState } from 'react';
import { api } from '@/lib/api';
import { ChevronLeft, Calendar, MapPin, Users, Briefcase } from 'lucide-react';

export default function CreateEventPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    college_id: 1, // Default to first college
    start_time: '',
    end_time: '',
    location: '',
    image_url: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await api.createEvent({
        ...formData,
      });

      setSuccess('Event created successfully!');
      // Reset form
      setFormData({
        title: '',
        description: '',
        college_id: 1,
        start_time: '',
        end_time: '',
        location: '',
        image_url: '',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-2xl mx-auto py-16 sm:py-20 lg:py-24 lg:px-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <Link
              href="/events"
              className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              <ChevronLeft className="mr-2 w-3 h-3" />
              Back to Events
            </Link>
            <h1 className="h1-display bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              Create Event
            </h1>
            <p className="body-text text-gray-600 dark:text-gray-300 max-w-xl">
              Create a new event for students to attend
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="px-4 py-3 bg-red-50/50 border border-red-500/50 text-red-600 rounded-xl dark:bg-red-900/50 dark:border-red-900/50 dark:text-red-400">
                {error}
              </div>
            )}
            {/* Success Message */}
            {success && (
              <div className="px-4 py-3 bg-green-50/50 border border-green-500/50 text-green-600 rounded-xl dark:bg-green-900/50 dark:border-green-900/50 dark:text-green-400">
                {success}
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                Event Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="block w-full pl-3 pr-1 py-2 bg-white/20 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                placeholder="Enter event title"
                required
                disabled={loading}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="block w-full pl-3 pr-1 py-2 bg-white/20 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                rows={4}
                placeholder="Describe the event..."
                required
                disabled={loading}
              />
            </div>

            {/* College Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                College
              </label>
              <select
                value={formData.college_id}
                onChange={(e) => setFormData({ ...formData, college_id: parseInt(e.target.value) })}
                className="block w-full pl-3 pr-1 py-2 bg-white/20 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                disabled={loading}
              >
                <option value="1">Demo College</option>
                {/* In a real app, these would come from API */}
              </select>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                  Start Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={formData.start_time}
                  onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                  className="block w-full pl-3 pr-1 py-2 bg-white/20 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white"
                  required
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                  End Date & Time (optional)
                </label>
                <input
                  type="datetime-local"
                  value={formData.end_time}
                  onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                  className="block w-full pl-3 pr-1 py-2 bg-white/20 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="block w-full pl-3 pr-1 py-2 bg-white/20 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                placeholder="Enter event location"
                required
                disabled={loading}
              />
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                Image URL (optional)
              </label>
              <input
                type="text"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                className="block w-full pl-3 pr-1 py-2 bg-white/20 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                placeholder="Enter image URL..."
                disabled={loading}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center px-5 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Event'}
              <Calendar className="ml-2 w-4 h-4" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
