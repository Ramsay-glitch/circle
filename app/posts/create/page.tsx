'use client';

import Navbar from '../../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeft, Share2, Users } from 'lucide-react';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [collegeId, setCollegeId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    setLoading(true);
    try {
      // For demo, we'll use author_id 1 (the demo user)
      // In a real app, we would get the current user from auth
      const postData = {
        title,
        content,
        college_id: collegeId,
      };
      await api.createPost(postData);
      setSuccess(true);
      setTitle('');
      setContent('');
      setCollegeId(null);
    } catch (err) {
      console.error('Error creating post:', err);
      setError('Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="max-w-xl mx-auto py-16 lg:py-20 lg:px-8">
          <div className="card-elevated text-center py-12">
            <div className="w-16 h-16 mb-6 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center">
              <Share2 className="w-8 h-8 text-white" />
            </div>
            <h2 className="h2-heading mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              Post Created Successfully!
            </h2>
            <p className="body-text mb-6 max-w-lg mx-auto text-gray-600 dark:text-gray-300">
              Your post has been shared with the community. Others can now see and comment on it.
            </p>
            <Link
              href="/posts"
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
            >
              View Posts
              <ChevronLeft className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-xl mx-auto py-12 sm:py-16 lg:py-20 lg:px-8">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="h2-heading flex items-center space-x-3">
              <Share2 className="w-5 h-5 text-indigo-500" />
              Create a Post
            </h1>
            <p className="body-text mt-2 text-gray-500 dark:text-gray-400">
              Share what's happening at your college with the community
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <p className="text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}

          {/* Form */}
          <div className="card-glass p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Title */}
              <div>
                <label htmlFor="title" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input-glass w-full"
                  placeholder="Enter a catchy title for your post"
                />
              </div>

              {/* Content */}
              <div>
                <label htmlFor="content" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Content
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="textarea-glass w-full min-h-[120px] resize-none"
                  placeholder="What's happening at your college?"
                  rows={4}
                />
              </div>

              {/* College Selector */}
              <div>
                <label htmlFor="college" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  College (Optional)
                </label>
                <select
                  id="college"
                  value={collegeId ?? ''}
                  onChange={(e) => setCollegeId(e.target.value ? parseInt(e.target.value) : null)}
                  className="input-glass w-full"
                >
                  <option value="">Select a college...</option>
                  {/* These would ideally come from an API call */}
                  <option value="1">Stanford University</option>
                  <option value="2">MIT</option>
                  <option value="3">UC Berkeley</option>
                  <option value="4">Harvard University</option>
                  <option value="5">University of Texas at Austin</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading || !(title.trim() && content.trim())}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sharing...' : 'Share Post'}
                  {!loading && <Share2 className="ml-2 w-4 h-4" />}
                </button>
              </div>
            </form>
          </div>

          {/* Tips */}
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p className="mb-2"><strong>Tip:</strong> Mention your college to help students from your school find your post more easily.</p>
            <p><strong>Tip:</strong> Include specific details to get better responses and engagement.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
