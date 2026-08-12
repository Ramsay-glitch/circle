import Navbar from '../../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { Users, MapPin, BookOpen, GraduationCap, ChevronRight } from 'lucide-react';

export default async function CollegePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const collegeId = parseInt(id);
  const [college, users] = await Promise.all([api.getCollege(collegeId), api.getUsers()]);
  const students = users.filter((user) => user.college === college.name);

  if (!college) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Users className="w-8 h-8 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">College not found</h2>
            <p className="body-text text-gray-500 dark:text-gray-400">
              The college you're looking for doesn't exist.
            </p>
            <Link href="/colleges" className="mt-6 inline-flex items-center px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10">
              Back to Colleges
              <ChevronRight className="ml-2 w-3 h-3" />
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-7xl mx-auto py-16 sm:py-20 lg:py-24 lg:px-8">
        <div className="space-y-12">
          {/* College Header */}
          <div className="card-elevated">
            <div className="relative">
              {/* Background Image */}
              {college.image_url ? (
                <img
                  src={college.image_url}
                  alt={`${college.name} campus`}
                  className="w-full h-64 object-cover"
                />
              ) : (
                <div className="w-full h-64 bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-600 flex items-center justify-center">
                  <div className="text-white text-8xl font-bold">
                    {college.name.charAt(0)}
                  </div>
                </div>
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-black/20 to-black/40"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h1 className="h1-display text-white mb-0">{college.name}</h1>
                </div>

                {college.location && (
                  <p className="text-white/90 mb-4">
                    <MapPin className="w-4 h-4 mr-2" />
                    {college.location}
                  </p>
                )}

                <p className="body-text text-white/90 mb-6 leading-relaxed max-w-2xl">
                  {college.description || 'No description available'}
                </p>

                {/* Stats */}
                <div className="flex items-center space-x-6 text-white/80">
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="w-4 h-4" />
                    <span>Academic Programs</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{students.length} Students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Research Opportunities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Students Section */}
          <div className="space-y-6">
            <h2 className="h2-heading flex items-center space-x-3">
              <Users className="w-5 h-5 text-indigo-500" />
              Students at {college.name}
            </h2>
            <p className="body-text text-gray-600 dark:text-gray-300 max-w-xl">
              Connect with fellow students from {college.name} who share your interests and goals.
            </p>

            {students.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {students.map((student) => (
                  <Link
                    key={student.id}
                    href={`/students/${student.id}`}
                    className="card-glass hover:card-elevated transition-all duration-400 transform hover:-translate-y-1"
                  >
                    <div className="p-6">
                      <div className="flex items-start">
                        {/* Avatar */}
                        <div className="flex-shrink-0 h-12 w-12">
                          <div className="h-12 w-12 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-medium">{student.name.charAt(0).toUpperCase()}</span>
                          </div>
                        </div>

                        {/* Student Info */}
                        <div className="ml-4 w-0 flex-1">
                          <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                            {student.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                            {student.major || 'Undeclared'}
                          </p>
                          {student.bio && (
                            <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                              {student.bio}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="body-text text-gray-500 dark:text-gray-400">
                  No students found for this college yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
