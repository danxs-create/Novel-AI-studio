import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ChevronLeft, MoreVertical, AlignLeft, Target, Type, Sparkles, Plus } from 'lucide-react';
import { useProject } from '../../app/ProjectLayout';
import { storyEngine } from '../../core/story-engine';
import { Chapter } from '../../types';
import { SceneList } from './components/SceneList';

export function Workspace() {
  const { project } = useProject();
  const { chapterId } = useParams();
  const navigate = useNavigate();
  
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Note: we won't fully implement saving content to chapter yet, just placeholder for phase 4B.1.1
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    const loadChapter = async () => {
      if (!project || !chapterId) return;
      setIsLoading(true);
      setError(null);
      try {
        const data = await storyEngine.getChapter(project.id, chapterId);
        if (!data) {
          throw new Error('Chapter not found');
        }
        setChapter(data);
      } catch (e: any) {
        setError(e.message || 'Failed to load chapter');
      } finally {
        setIsLoading(false);
      }
    };

    loadChapter();
  }, [project?.id, chapterId]);

  // Auto-save simulation (mocking the content save for now since AI editor is not real yet)
  useEffect(() => {
    if (!content) return;
        
    setIsSaving(true);
    const timer = setTimeout(() => {
      setIsSaving(false);
      setLastSaved(new Date());
    }, 1000);
    return () => clearTimeout(timer);
  }, [content]);

  if (isLoading) {
    return (
      <div className="flex-1 p-6 flex items-center justify-center">
        <div className="text-slate-500">Loading chapter...</div>
      </div>
    );
  }

  if (error || !chapter) {
    return (
      <div className="flex-1 p-6 flex flex-col items-center justify-center">
        <div className="text-red-500 mb-4">Error: {error || 'Chapter not found'}</div>
        <button 
          onClick={() => navigate(`/project/${project?.id}/chapters`)}
          className="text-indigo-600 hover:underline"
        >
          Return to Chapters
        </button>
      </div>
    );
  }

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="flex flex-col h-[calc(100vh-2rem-3.5rem)] md:h-[calc(100vh-4rem)]">
      {/* Workspace Header */}
      <header className="flex items-center justify-between py-3 mb-4 shrink-0 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(`/project/${project?.id}/chapters`)}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                Chapter {chapter.number}
              </span>
              <h2 className="text-lg font-medium text-slate-900">{chapter.title}</h2>
            </div>
            <div className="text-xs text-slate-500 flex items-center gap-2 mt-1">
              <span className="capitalize">{chapter.status}</span>
              <span>•</span>
              {chapter.targetWordCount && (
                <>
                  <span>Target: {chapter.targetWordCount} words</span>
                  <span>•</span>
                </>
              )}
              <span className="flex items-center gap-1">
                {isSaving ? (
                  <span className="text-slate-400">Saving...</span>
                ) : lastSaved ? (
                  <span className="text-slate-400 flex items-center gap-1">
                    <Save className="w-3 h-3" /> Saved
                  </span>
                ) : null}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            className="px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-md text-sm font-medium flex items-center gap-2 cursor-not-allowed opacity-60"
            disabled
            title="AI Generation coming soon"
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden md:inline">Write Chapter</span>
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row gap-6 overflow-hidden">
        {/* Editor Area */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col relative">
          <div className="p-4 border-b border-slate-100 bg-slate-50 text-sm text-slate-500 font-medium flex items-center gap-2">
            <Type className="w-4 h-4 text-slate-400" />
            Draft editor — full AI writing integration coming later
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Begin writing..."
            className="flex-1 w-full p-6 md:p-8 lg:px-12 resize-none outline-none text-slate-700 leading-relaxed font-serif text-lg bg-transparent"
          />
          <div className="h-10 border-t border-slate-100 bg-white px-4 flex items-center justify-end shrink-0">
            <div className="text-xs text-slate-400 font-medium">
              {wordCount} words
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full md:w-80 flex flex-col gap-4 overflow-y-auto pb-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-slate-400" />
              Chapter Goals
            </h3>
            {chapter.purpose ? (
              <p className="text-sm text-slate-600 mb-4">{chapter.purpose}</p>
            ) : (
              <p className="text-sm text-slate-400 italic mb-4">No purpose defined.</p>
            )}
            
            <h4 className="text-xs font-semibold text-slate-900 mb-2 uppercase tracking-wider text-slate-500">Summary</h4>
            {chapter.summary ? (
              <p className="text-sm text-slate-600">{chapter.summary}</p>
            ) : (
              <p className="text-sm text-slate-400 italic">No summary defined.</p>
            )}
          </div>
          
          <SceneList chapterId={chapter.id} />
        </div>
      </div>
    </div>
  );
}
