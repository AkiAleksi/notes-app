import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotes } from '../contexts/NotesContext';
import { Layout } from '../components/layout/Layout';
import { Sidebar } from '../components/layout/Sidebar';
import { MobileSidebar } from '../components/layout/MobileSidebar';
import { NoteList } from '../components/notes/NoteList';
import { SearchBar } from '../components/ui/SearchBar';
import { Button } from '../components/ui/Button';

export function DashboardPage() {
  const { notes, loading, createNote } = useNotes();
  const navigate = useNavigate();
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    notes.forEach((note) => note.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  }, [notes]);

  const filteredNotes = useMemo(() => {
    let filtered = notes;

    if (selectedFolderId) {
      filtered = filtered.filter((note) => note.folderId === selectedFolderId);
    }

    if (selectedTag) {
      filtered = filtered.filter((note) => note.tags.includes(selectedTag));
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (note) =>
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [notes, selectedFolderId, selectedTag, searchQuery]);

  const handleCreateNote = async () => {
    const noteId = await createNote();
    navigate(`/note/${noteId}`);
  };

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      sidebar={
        <Sidebar
          selectedFolderId={selectedFolderId}
          onSelectFolder={setSelectedFolderId}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
          allTags={allTags}
        />
      }
      mobileSidebar={
        <MobileSidebar
          selectedFolderId={selectedFolderId}
          onSelectFolder={setSelectedFolderId}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
          allTags={allTags}
        />
      }
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="w-full sm:w-80">
            <SearchBar onSearch={handleSearch} />
          </div>
          <Button onClick={handleCreateNote} size="lg">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Uusi muistiinpano
          </Button>
        </div>

        {/* Empty state */}
        {notes.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Ei vielä muistiinpanoja</h3>
            <p className="text-gray-500 mb-6">Aloita luomalla ensimmäinen muistiinpanosi</p>
            <Button onClick={handleCreateNote}>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Luo ensimmäinen muistiinpano
            </Button>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {searchQuery ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                ) : selectedFolderId ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                )}
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {searchQuery
                ? 'Ei hakutuloksia'
                : selectedFolderId
                ? 'Tyhjä kansio'
                : selectedTag
                ? 'Ei muistiinpanoja tällä tagilla'
                : 'Ei muistiinpanoja'}
            </h3>
            <p className="text-gray-500">
              {searchQuery
                ? `Hakusanalla "${searchQuery}" ei löytynyt muistiinpanoja`
                : selectedFolderId
                ? 'Tässä kansiossa ei ole vielä muistiinpanoja'
                : selectedTag
                ? `Tagilla #${selectedTag} ei löytynyt muistiinpanoja`
                : 'Luo ensimmäinen muistiinpano aloittaaksesi'}
            </p>
          </div>
        ) : (
          <NoteList
            notes={filteredNotes}
            emptyMessage="Ei muistiinpanoja"
          />
        )}
      </div>
    </Layout>
  );
}
