import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { NavLink, Outlet, useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  Menu,
  BookOpen, 
  Users, 
  Globe, 
  LayoutList, 
  Library, 
  Sparkles,
  Settings,
  X,
  MapPin,
  Flag,
  Clock,
  CheckCircle,
  FileText,
  Download
} from 'lucide-react';
import { storage } from '../core/storage';
import { Project } from '../types';

interface ProjectContextType {
  project: Project | null;
  refreshProject: () => Promise<void>;
}

const ProjectContext = createContext<ProjectContextType>({ project: null, refreshProject: async () => {} });

export function useProject() {
  return useContext(ProjectContext);
}

const projectNavItems = [
  { name: 'Chapters', path: 'chapters', icon: LayoutList },
  { name: 'Story Bible', path: 'story', icon: BookOpen },
  { name: 'Characters', path: 'characters', icon: Users },
  { name: 'World', path: 'world', icon: Globe },
  { name: 'Locations', path: 'locations', icon: MapPin },
  { name: 'Factions', path: 'factions', icon: Flag },
  { name: 'Timeline', path: 'timeline', icon: Clock },
  { name: 'Knowledge Vault', path: 'knowledge', icon: Library },
  { name: 'AI Studio', path: 'ai', icon: Sparkles },
  { name: 'Quality', path: 'quality', icon: CheckCircle },
  { name: 'Revisions', path: 'revisions', icon: FileText },
  { name: 'Export', path: 'export', icon: Download },
  { name: 'Project Settings', path: 'settings', icon: Settings },
];

export function ProjectLayout() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const loadProject = async () => {
    if (!projectId) return;
    try {
      const data = await storage.loadProject(projectId);
      if (data) {
        setProject(data);
      } else {
        navigate('/library'); // Not found
      }
    } catch (error) {
      console.error('Failed to load project', error);
      navigate('/library');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProject();
  }, [projectId]);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen bg-slate-50 text-slate-500">Loading project...</div>;
  }

  if (!project) {
    return null; // Will redirect
  }

  return (
    <ProjectContext.Provider value={{ project, refreshProject: loadProject }}>
      <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
        
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 bg-white">
          <div className="p-4 border-b border-slate-200">
            <button 
              onClick={() => navigate('/library')}
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Library
            </button>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 line-clamp-2">{project.title}</h1>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {projectNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 relative flex flex-col min-w-0 overflow-hidden">
          {/* Mobile Header */}
          <header className="md:hidden h-14 border-b border-slate-200 bg-white flex items-center justify-between px-4 shrink-0">
            <button 
              onClick={() => navigate('/library')}
              className="p-2 -ml-2 text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-base font-semibold tracking-tight text-slate-900 truncate mx-2 flex-1 text-center">
              {project.title}
            </h1>
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 -mr-2 text-slate-500 hover:text-slate-900"
            >
              <Menu className="w-5 h-5" />
            </button>
          </header>

          {/* Page Content */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="max-w-4xl mx-auto w-full h-full">
              <Outlet />
            </div>
          </div>
        </main>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <div className="fixed inset-0 bg-slate-900/20" onClick={() => setIsMobileMenuOpen(false)} />
            <div className="relative w-4/5 max-w-sm bg-white h-full flex flex-col shadow-xl">
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold truncate pr-4">{project.title}</h2>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 -mr-2 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                {projectNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-slate-100 text-slate-900'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`
                      }
                    >
                      <Icon className="w-5 h-5" />
                      {item.name}
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

      </div>
    </ProjectContext.Provider>
  );
}
