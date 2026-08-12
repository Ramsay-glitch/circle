'use client';

import Navbar from '../../../../components/navbar';
import { api } from '../../../../lib/api';
import Link from 'next/link';
import { useState } from 'react';

export default async function CreateComment({ params }: { params: any }) {
  const postId = parseInt(params.id);
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!content.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    try {
      // For demo, we'll use user_id 1 (the demo user)
      const commentData = {
        content,
        post_id: postId,
      };
      await api.createComment(commentData);
      setSuccess(true);
      setContent('');
    } catch (err) {
      console.error('Error creating comment:', err);
      setError('Failed to add comment. Please try again.');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-xl mx-auto py-8 sm:px-6 lg:px-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-green-800 mb-2">
              Comment added successfully!
            </h2>
            <p className="text-green-700">
              Your comment has been posted.
            </p>
            <Link
              href={`/posts/${postId}`}
              className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700"
            >
              View Post
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-xl mx-auto py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Add a Comment
        </h1>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              Comment
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Add your comment..."
            />
          </div>

          <div className="flex items-center justify-between">
            <Link
              href={`/posts/${postId}`}
              className="text-sm text-indigo-600 hover:text-indigo-500"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={!content.trim()}
              className="px-5 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              Post Comment
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
