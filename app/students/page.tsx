import Navbar from '../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export default async function StudentsPage() {
  const students = await api.getUsers();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-7xl mx-auto py-16 sm:py-20 lg:py-24 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center">
            <h1 className="h1-display bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              Students
            </h1>
            <p className="body-text mt-4 max-w-xl mx-auto text-gray-600 dark:text-gray-300">
              Connect with talented students from various colleges
            </p>
          </div>

          {/* Students Grid */}
          <div className="grid-premium">
            {students.map((student) => (
              <Link
                key={student.id}
                href={`/students/${student.id}`}
                className="card-elevated hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="p-6">
                  <div className="space-y-4">
                    {/* Student Header */}
                    <div className="flex items-center space-x-4">
                      {/* Avatar */}
                      <div className="h-12 w-12">
                        <div className="h-12 w-12 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium">{student.name.charAt(0).toUpperCase()}</span>
                        </div>
                      </div>

                      {/* Student Info */}
                      <div>
                        <h2 className="h2-heading mb-1">{student.name}</h2>
                        <p className="body-text text-gray-500 dark:text-gray-400">
                          {student.major || 'Undeclared'} • {student.college}
                        </p>
                      </div>
                    </div>

                    {/* Student Bio */}
                    {student.bio && (
                      <p className="body-text line-clamp-4 text-gray-600 dark:text-gray-300">
                        {student.bio}
                      </p>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-3 mt-4">
                      <Link
                        href={`/students/${student.id}`}
                        className="px-3 py-1 bg-white/20 border border-white/20 rounded-md text-sm font-medium text-gray-600 hover:bg-white/30 transition-all duration-200 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
                      >
                        View Profile
                      </Link>
                      <button
                        className="px-3 py-1 bg-white/20 border border-white/20 rounded-md text-sm font-medium text-gray-600 hover:bg-white/30 transition-all duration-200 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
                      >
                        Message
                        <MessageCircle className="w-3 h-3 ml-1" />
                      </button>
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