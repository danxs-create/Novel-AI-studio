import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../../core/storage';
import { Project } from '../../types';
import { Book, Plus, Clock, Trash2, MoreVertical, FolderOpen } from 'lucide-react';
import { genreRegistry } from '../../core/genres/GenreRegistry';

export function Library() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  
  // Delete dialog state
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    loadProjects();
    
    const handleGlobalClick = () => setOpenMenuId(null);
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  async function loadProjects() {
    try {
      const data = await storage.listProjects();
      // Sort by recently updated
      data.sort((a, b) => b.updatedAt - a.updatedAt);
      setProjects(data);
    } catch (error) {
      console.error('Failed to load projects', error);
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteConfirm = async () => {
    if (!projectToDelete) return;
    setIsDeleting(true);
    try {
      await storage.deleteProject(projectToDelete.id);
      setProjects(prev => prev.filter(p => p.id !== projectToDelete.id));
      setProjectToDelete(null);
    } catch (error) {
      console.error('Failed to delete project', error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-slate-400">Loading library...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Delete Confirmation Dialog */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Delete "{projectToDelete.title}"?</h3>
            <p className="text-sm text-slate-500 mb-6">
              This will permanently delete the project and its project-owned data. This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button 
                onClick={() => setProjectToDelete(null)}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Library</h2>
          <p className="text-slate-500 mt-1">All your writing projects in one place.</p>
        </div>
        <button 
          onClick={() => navigate('/new')}
          className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Novel</span>
        </button>
      </header>

      {projects.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
          <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Book className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">Your library is empty</h3>
          <p className="text-slate-500 mb-6 max-w-sm mx-auto">
            Start your next great story. Create a project to begin writing, world-building, and planning.
          </p>
          <button 
            onClick={() => navigate('/new')}
            className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <div 
              key={project.id}
              onClick={() => navigate(`/project/${project.id}/chapters`)}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex flex-col group relative"
            >
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 capitalize">
                    {project.status || 'Drafting'}
                  </span>
                  
                  <div className="relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenuId(openMenuId === project.id ? null : project.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                      title="Project Options"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    
                    {openMenuId === project.id && (
                      <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-10 py-1 overflow-hidden">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/project/${project.id}/chapters`);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <FolderOpen className="w-4 h-4" /> Open Project
                        </button>
                        <div className="h-px bg-slate-100 my-1"></div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(null);
                            setProjectToDelete(project);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" /> Delete Permanently
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">{project.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4">{project.description}</p>
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {(project.genres || []).slice(0, 3).map(genreId => {
                    const genre = genreRegistry.getGenreById(genreId);
                    if (!genre) return null;
                    return (
                      <span key={genreId} className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-slate-50 border border-slate-200 text-slate-500">
                        {genre.name}
                      </span>
                    );
                  })}
                  {(project.genres || []).length > 3 && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-slate-50 border border-slate-200 text-slate-500">
                      +{(project.genres || []).length - 3}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center text-xs text-slate-400 gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
                  </div>
                  {project.languageSettings?.storyLanguage && (
                    <div className="flex items-center text-[10px] font-medium text-slate-500 uppercase">
                      {project.languageSettings.storyLanguage}
                      {project.languageSettings.translationLanguages && project.languageSettings.translationLanguages.length > 0 && (
                        <span className="ml-1 opacity-70">
                          +{project.languageSettings.translationLanguages.length}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
