/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './app/AppLayout';
import { ProjectLayout } from './app/ProjectLayout';
import { Home } from './features/dashboard/Home';
import { Library } from './features/library/Library';
import { NewProject } from './features/projects/NewProject';
import { ChaptersList } from './features/chapters/ChaptersList';
import { Workspace } from './features/chapters/Workspace';
import { Settings } from './features/settings/Settings';
import { Placeholder } from './components/Placeholder';
import { BookOpen, Users, Globe, Library as LibraryIcon, Sparkles, MapPin, Flag, Clock, CheckCircle, FileText, Download } from 'lucide-react';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* App Level Navigation */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="library" element={<Library />} />
          <Route path="new" element={<NewProject />} />
        </Route>

        {/* Project Level Navigation */}
        <Route path="/project/:projectId" element={<ProjectLayout />}>
          <Route index element={<Navigate to="chapters" replace />} />
          <Route path="chapters">
            <Route index element={<ChaptersList />} />
            <Route path=":chapterId" element={<Workspace />} />
          </Route>
          <Route path="story" element={<Placeholder title="Story Bible" description="Central repository for lore, world-building, and foundational rules of your universe." icon={BookOpen} />} />
          <Route path="characters" element={<Placeholder title="Characters" description="Manage profiles, relationships, arcs, and goals for all your characters." icon={Users} />} />
          <Route path="world" element={<Placeholder title="World" description="Map and describe locations, factions, and world mechanics." icon={Globe} />} />
          <Route path="locations" element={<Placeholder title="Locations" description="Specific places and settings within your world." icon={MapPin} />} />
          <Route path="factions" element={<Placeholder title="Factions" description="Groups, organizations, and political entities." icon={Flag} />} />
          <Route path="timeline" element={<Placeholder title="Timeline" description="Track chronological events across your story." icon={Clock} />} />
          <Route path="knowledge" element={<Placeholder title="Knowledge Vault" description="Upload references, PDFs, and external research materials." icon={LibraryIcon} />} />
          <Route path="ai" element={<Placeholder title="AI Studio" description="Configure Planner, Editor, Polisher, and Canon agents." icon={Sparkles} />} />
          <Route path="quality" element={<Placeholder title="Quality" description="Analyze pacing, tone, and readability metrics." icon={CheckCircle} />} />
          <Route path="revisions" element={<Placeholder title="Revisions" description="Track changes and compare drafts over time." icon={FileText} />} />
          <Route path="export" element={<Placeholder title="Export" description="Generate manuscript formats like PDF, EPUB, and DOCX." icon={Download} />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
