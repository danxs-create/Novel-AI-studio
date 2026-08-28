import { useState, useEffect } from 'react';
import { useProject } from '../../../app/ProjectLayout';
import { storyEngine } from '../../../core/story-engine';
import { Scene } from '../../../types';
import { Plus, GripVertical, FileText, Trash2, LayoutList, ArrowUp, ArrowDown } from 'lucide-react';
import { CreateSceneModal } from './CreateSceneModal';

interface SceneListProps {
  chapterId: string;
}

export function SceneList({ chapterId }: SceneListProps) {
  const { project } = useProject();
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const loadScenes = async () => {
    if (!project) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await storyEngine.getScenes(project.id, chapterId);
      setScenes(data);
    } catch (e: any) {
      setError(e.message || 'Failed to load scenes');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadScenes();
  }, [project?.id, chapterId]);

  const handleReorder = async (index: number, direction: 'up' | 'down') => {
    if (!project) return;
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= scenes.length) return;
    
    const newScenes = [...scenes];
    const temp = newScenes[index];
    newScenes[index] = newScenes[newIndex];
    newScenes[newIndex] = temp;
    
    setScenes(newScenes);
    
    try {
      await storyEngine.reorderScenes(project.id, chapterId, newScenes.map(s => s.id));
      await loadScenes();
    } catch (e: any) {
      alert(e.message || 'Failed to reorder scenes');
      await loadScenes();
    }
  };

  const handleDelete = async (sceneId: string) => {
    if (!project) return;
    if (!confirm('Are you sure you want to delete this scene?')) return;
    
    try {
      await storyEngine.deleteScene(project.id, sceneId);
      await loadScenes();
    } catch (e: any) {
      alert(e.message || 'Failed to delete scene');
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-[500px]">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-xl shrink-0">
        <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
          <LayoutList className="w-4 h-4 text-slate-400" />
          Scenes
        </h3>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
          title="Add Scene"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {isLoading ? (
          <div className="p-4 text-center text-sm text-slate-500">Loading scenes...</div>
        ) : error ? (
          <div className="p-4 text-center text-sm text-red-500">{error}</div>
        ) : scenes.length === 0 ? (
          <div className="p-8 text-center flex flex-col items-center">
            <div className="w-10 h-10 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-3">
              <FileText className="w-5 h-5" />
            </div>
            <p className="text-sm text-slate-500 mb-4">No scenes defined yet.</p>
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-md hover:bg-indigo-100 transition-colors"
            >
              Add first scene
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {scenes.map((scene) => (
              <div 
                key={scene.id} 
                className="bg-white border border-slate-200 rounded-lg p-3 hover:border-indigo-300 transition-colors group flex gap-2"
              >
                                <div className="flex flex-col gap-1 items-center justify-center mr-1">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReorder(scenes.indexOf(scene), 'up'); }}
                    disabled={scenes.indexOf(scene) === 0}
                    className="p-1 text-slate-300 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReorder(scenes.indexOf(scene), 'down'); }}
                    disabled={scenes.indexOf(scene) === scenes.length - 1}
                    className="p-1 text-slate-300 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm font-medium text-slate-900 line-clamp-1">{scene.title || `Scene ${scene.order + 1}`}</h4>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded shrink-0">
                      {scene.status}
                    </span>
                  </div>
                  {scene.purpose && (
                    <p className="text-xs text-slate-500 line-clamp-2">{scene.purpose}</p>
                  )}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col">
                  <button 
                    onClick={() => handleDelete(scene.id)}
                    className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors"
                    title="Delete scene"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <CreateSceneModal 
        chapterId={chapterId}
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onCreated={loadScenes} 
      />
    </div>
  );
}
