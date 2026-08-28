import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '../../app/ProjectLayout';
import { storyEngine } from '../../core/story-engine';
import { Chapter } from '../../types';
import { Plus, GripVertical, FileText, Sparkles, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { CreateChapterModal } from './components/CreateChapterModal';

export function ChaptersList() {
  const { project } = useProject();
  const navigate = useNavigate();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const loadChapters = async () => {
    if (!project) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await storyEngine.getChapters(project.id);
      setChapters(data);
    } catch (e: any) {
      setError(e.message || 'Failed to load chapters');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadChapters();
  }, [project?.id]);

  const handleReorder = async (index: number, direction: 'up' | 'down') => {
    if (!project) return;
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= chapters.length) return;
    
    const newChapters = [...chapters];
    const temp = newChapters[index];
    newChapters[index] = newChapters[newIndex];
    newChapters[newIndex] = temp;
    
    // Optimistic update
    setChapters(newChapters);
    
    try {
      await storyEngine.reorderChapters(project.id, newChapters.map(c => c.id));
      await loadChapters();
    } catch (e: any) {
      alert(e.message || 'Failed to reorder chapters');
      await loadChapters();
    }
  };

  const handleDelete = async (chapterId: string) => {
    if (!project) return;
    if (!confirm('Are you sure you want to delete this chapter?')) return;
    
    try {
      await storyEngine.deleteChapter(project.id, chapterId);
      await loadChapters();
    } catch (e: any) {
      alert(e.message || 'Failed to delete chapter');
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 p-6 flex items-center justify-center">
        <div className="text-slate-500">Loading chapters...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 p-6 flex items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-2rem-3.5rem)] md:h-[calc(100vh-4rem)] bg-slate-50 overflow-y-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto w-full">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Chapters</h1>
            <p className="text-slate-500 mt-1">Manage the structure and flow of your novel.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              className="px-4 py-2 bg-slate-100 text-slate-400 rounded-lg text-sm font-medium flex items-center gap-2 cursor-not-allowed opacity-60"
              disabled
              title="AI Generation coming soon"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate with AI</span>
            </button>
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium flex items-center gap-2 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Create Chapter</span>
            </button>
          </div>
        </header>

        {chapters.length === 0 ? (
          <div className="bg-white border border-slate-200 border-dashed rounded-xl p-12 text-center flex flex-col items-center">
            <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">No chapters yet</h3>
            <p className="text-slate-500 mb-6 max-w-md">
              Start building your story's structure by adding your first chapter. Chapters represent structural units for management and AI generation.
            </p>
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium flex items-center gap-2 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Create Chapter</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {chapters.map((chapter) => (
              <div 
                key={chapter.id} 
                className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 hover:border-indigo-300 transition-colors shadow-sm group"
              >
                                <div className="flex flex-col gap-1 items-center justify-center mr-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReorder(chapters.indexOf(chapter), 'up'); }}
                    disabled={chapters.indexOf(chapter) === 0}
                    className="p-1 text-slate-300 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReorder(chapters.indexOf(chapter), 'down'); }}
                    disabled={chapters.indexOf(chapter) === chapters.length - 1}
                    className="p-1 text-slate-300 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
                <div 
                  className="flex-1 cursor-pointer"
                  onClick={() => navigate(`/project/${project?.id}/chapters/${chapter.id}`)}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                      Chapter {chapter.number}
                    </span>
                    <h3 className="text-base font-medium text-slate-900 line-clamp-1">{chapter.title}</h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="capitalize text-slate-600 font-medium px-2 py-0.5 bg-slate-100 rounded-md">
                      {chapter.status}
                    </span>
                    {chapter.targetWordCount && (
                      <span>Target: {chapter.targetWordCount} words</span>
                    )}
                    {chapter.wordCount && (
                      <span>Actual: {chapter.wordCount} words</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleDelete(chapter.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete chapter"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CreateChapterModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onCreated={loadChapters} 
      />
    </div>
  );
}
