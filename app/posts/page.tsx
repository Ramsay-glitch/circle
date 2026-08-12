import Navbar from '../components/navbar';
import { api } from '../lib/api';
import Link from 'next/link';

export const metadata = {
  title: 'Posts',
  description: 'Browse posts from college students',
};

export default async function Posts() {
  const posts = await api.getPosts();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Posts
          </h1>
          <Link
            href="/posts/create"
            className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700"
          >
            Create a Post
          </Link>
        </div>

        <div className="space-y-6">
          {posts.length > 0 ? (
            posts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow">
                <div className="flex items-start px-4 py-4">
                  <div className="flex-shrink-0 h-10 w-10">
                    {/* Placeholder avatar */}
                    <img
                      src="https://via.placeholder.com/150"
                      alt="User avatar"
                      className="h-10 w-10 rounded-full"
                    />
                  </div>
                  <div className="ml-3 w-0 flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      {/* We don't have the author name in the post object, but we could fetch it */}
                      <Link
                        href={`/students/${post.author_id}`}
                        className="hover:underline"
                      >
                        User {post.author_id}
                      </Link>
                    </div>
                    <div className="mt-2">
                      <h2 className="text-lg font-medium text-gray-900 line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="mt-2 text-gray-600 line-clamp-3">
                        {post.content}
                      </p>
                    </div>
                    <div className="mt-4 text-sm text-gray-500">
                      <span className="mr-3">
                        {/* Format date */}
                        {new Date(post.created_at).toLocaleDateString()}
                      </span>
                      <Link
                        href={`/posts/${post.id}`}
                        className="hover:text-indigo-600"
                      >
                        View Post
                      </Link>
                    </div>
                  </div>
                </div>
                {/* Comments section */}
                <div className="border-t pt-4">
                  <Link
                    href={`/posts/${post.id}/comments`}
                    className="block px-4 py-2 text-sm text-indigo-600 hover:bg-gray-50"
                  >
                    View Comments
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-12 text-gray-500">
              No posts yet. Be the first to share something!
            </p>
          )}
        </div>
      </main>
    </div>
  );
}