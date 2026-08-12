import Navbar from '../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';

export default async function CollegesPage() {
  const colleges = await api.getColleges();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-7xl mx-auto py-16 sm:py-20 lg:py-24 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center">
            <h1 className="h1-display bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              Colleges
            </h1>
            <p className="body-text mt-4 max-w-xl mx-auto text-gray-600 dark:text-gray-300">
              Explore colleges and discover students from different institutions
            </p>
          </div>

          {/* Colleges Grid */}
          <div className="grid-premium">
            {colleges.map((college) => (
              <Link
                key={college.id}
                href={`/colleges/${college.id}`}
                className="card-elevated hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  {/* Image */}
                  {college.image_url ? (
                    <img
                      src={college.image_url}
                      alt={`${college.name} campus`}
                      className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-600 flex items-center justify-center">
                      <div className="text-white text-5xl font-bold">
                        {college.name.charAt(0)}
                      </div>
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-black/10 to-black/30"></div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h2 className="h2-heading text-white mb-2">
                      {college.name}
                    </h2>
                    <p className="body-text text-white/90 line-clamp-3">
                      {college.description || 'No description available'}
                    </p>
                    {college.location && (
                      <div className="mt-3 flex items-center space-x-2 text-white/80">
                        <span className="w-3 h-3 bg-white/20 rounded-full" />
                        <span className="text-sm">{college.location}</span>
                      </div>
                    )}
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