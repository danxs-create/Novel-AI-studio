import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../../core/storage';
import { Project } from '../../types';
import { Library as LibraryIcon, Plus } from 'lucide-react';

export function Home() {
  const [recentProjects, setRecentProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const data = await storage.listProjects();
      data.sort((a, b) => b.updatedAt - a.updatedAt);
      setRecentProjects(data.slice(0, 3)); // Only show top 3 recent
    } catch (error) {
      console.error('Failed to load projects', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-slate-400">Loading home...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      <header className="bg-slate-900 text-white p-8 rounded-2xl shadow-sm relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-semibold tracking-tight mb-2">Welcome to Novel AI Studio</h2>
          <p className="text-slate-300 max-w-lg leading-relaxed">
            Your structured, extensible environment for serious novel writing.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button 
              onClick={() => navigate('/new')}
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Novel
            </button>
            <button 
              onClick={() => navigate('/library')}
              className="inline-flex items-center justify-center gap-2 bg-slate-800 text-white border border-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
            >
              <LibraryIcon className="w-4 h-4" />
              Open Library
            </button>
          </div>
        </div>
        {/* Decorative background pattern could go here */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 opacity-10 hidden md:block">
          <BookPattern />
        </div>
      </header>

      {recentProjects.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Recent Projects</h3>
            <button 
              onClick={() => navigate('/library')}
              className="text-sm font-medium text-slate-500 hover:text-slate-900"
            >
              View all
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentProjects.map(project => (
              <div 
                key={project.id}
                onClick={() => navigate(`/project/${project.id}/chapters`)}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group"
              >
                <h4 className="font-medium text-slate-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">{project.title}</h4>
                <p className="text-xs text-slate-500 mb-3">Updated {new Date(project.updatedAt).toLocaleDateString()}</p>
                <div className="flex gap-1.5 flex-wrap">
                  {(project.genres || []).slice(0, 2).map(genreId => (
                    <span key={genreId} className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-slate-50 border border-slate-200 text-slate-500">
                      {genreId}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function BookPattern() {
  return (
    <svg width="256" height="256" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}
