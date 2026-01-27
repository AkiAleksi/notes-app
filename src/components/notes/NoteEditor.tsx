import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Note } from '../../types';
import { useNotes } from '../../contexts/NotesContext';
import { useFolders } from '../../contexts/FoldersContext';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { MarkdownPreview } from './MarkdownPreview';
import { AIToolbar } from '../ui/AIToolbar';

interface NoteEditorProps {
  note: Note;
}

export function NoteEditor({ note }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [folderId, setFolderId] = useState(note.folderId);
  const [tags, setTags] = useState(note.tags);
  const [tagInput, setTagInput] = useState('');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'idle' | 'error'>('idle');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  const { updateNote, deleteNote } = useNotes();
  const { folders } = useFolders();
  const navigate = useNavigate();

  // Refs
  const hasLocalChanges = useRef(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const statusTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const isNewNote = useRef(note.title === 'Uusi muistiinpano' && note.content === '');

  // Auto-save with debounce
  const debouncedSave = useCallback(
    (updates: Partial<Omit<Note, 'id' | 'createdAt'>>) => {
      // Clear existing save timeout
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(async () => {
        setSaveStatus('saving');
        try {
          await updateNote(note.id, updates);
          hasLocalChanges.current = false;
          setSaveStatus('saved');

          // Clear existing status timeout
          if (statusTimeoutRef.current) {
            clearTimeout(statusTimeoutRef.current);
          }
          statusTimeoutRef.current = setTimeout(() => setSaveStatus('idle'), 2000);
        } catch (error) {
          console.error('Tallennus epäonnistui:', error);
          setSaveStatus('error');
        }
      }, 800);
    },
    [note.id, updateNote]
  );

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      if (statusTimeoutRef.current) {
        clearTimeout(statusTimeoutRef.current);
      }
    };
  }, []);

  // Focus title input for new notes
  useEffect(() => {
    if (isNewNote.current && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, []);

  const handleTitleChange = useCallback(
    (newTitle: string) => {
      hasLocalChanges.current = true;
      setTitle(newTitle);
      debouncedSave({ title: newTitle, content, folderId, tags });
    },
    [content, folderId, tags, debouncedSave]
  );

  const handleContentChange = useCallback(
    (newContent: string) => {
      hasLocalChanges.current = true;
      setContent(newContent);
      debouncedSave({ title, content: newContent, folderId, tags });
    },
    [title, folderId, tags, debouncedSave]
  );

  const handleFolderChange = useCallback(
    (newFolderId: string | null) => {
      hasLocalChanges.current = true;
      setFolderId(newFolderId);
      debouncedSave({ title, content, folderId: newFolderId, tags });
    },
    [title, content, tags, debouncedSave]
  );

  const handleAddTag = useCallback(() => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag)) {
      hasLocalChanges.current = true;
      const newTags = [...tags, tag];
      setTags(newTags);
      setTagInput('');
      debouncedSave({ title, content, folderId, tags: newTags });
    }
  }, [tagInput, tags, title, content, folderId, debouncedSave]);

  const handleRemoveTag = useCallback(
    (tagToRemove: string) => {
      hasLocalChanges.current = true;
      const newTags = tags.filter((t) => t !== tagToRemove);
      setTags(newTags);
      debouncedSave({ title, content, folderId, tags: newTags });
    },
    [tags, title, content, folderId, debouncedSave]
  );

  const handleDelete = async () => {
    await deleteNote(note.id);
    navigate('/dashboard');
  };

  const handleInsertText = useCallback(
    (text: string) => {
      hasLocalChanges.current = true;
      const newContent = content + text;
      setContent(newContent);
      debouncedSave({ title, content: newContent, folderId, tags });
    },
    [content, title, folderId, tags, debouncedSave]
  );

  const handleReplaceText = useCallback(
    (text: string) => {
      hasLocalChanges.current = true;
      setContent(text);
      debouncedSave({ title, content: text, folderId, tags });
    },
    [title, folderId, tags, debouncedSave]
  );

  const handleAddTags = useCallback(
    (newTags: string[]) => {
      hasLocalChanges.current = true;
      const updatedTags = [...tags, ...newTags.filter(t => !tags.includes(t))];
      setTags(updatedTags);
      debouncedSave({ title, content, folderId, tags: updatedTags });
    },
    [tags, title, content, folderId, debouncedSave]
  );

  // Only sync from Firebase when user hasn't made local changes
  useEffect(() => {
    if (!hasLocalChanges.current) {
      setTitle(note.title);
      setContent(note.content);
      setFolderId(note.folderId);
      setTags(note.tags);
    }
  }, [note.id, note.title, note.content, note.folderId, note.tags]);

  // Reset state when switching notes
  useEffect(() => {
    hasLocalChanges.current = false;
    isNewNote.current = note.title === 'Uusi muistiinpano' && note.content === '';
    setTitle(note.title);
    setContent(note.content);
    setFolderId(note.folderId);
    setTags(note.tags);
    setSaveStatus('idle');

    // Focus title for new notes
    if (isNewNote.current && titleInputRef.current) {
      setTimeout(() => {
        titleInputRef.current?.focus();
        titleInputRef.current?.select();
      }, 100);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note.id]);

  return (
    <motion.div
      className="glass-strong rounded-2xl h-full flex flex-col overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="border-b border-gray-100 p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')}>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Takaisin
          </Button>
          <div className="flex items-center gap-3">
            {saveStatus === 'saving' && (
              <span className="text-sm text-gray-400 flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Tallennetaan...
              </span>
            )}
            {saveStatus === 'saved' && (
              <span className="text-sm text-green-500 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Tallennettu
              </span>
            )}
            {saveStatus === 'error' && (
              <span className="text-sm text-red-500 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Virhe!
              </span>
            )}
            <Button variant="danger" size="sm" onClick={() => setShowDeleteModal(true)}>
              <svg className="w-4 h-4 md:mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span className="hidden md:inline">Poista</span>
            </Button>
          </div>
        </div>

        <input
          ref={titleInputRef}
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full text-2xl md:text-3xl font-bold text-gray-800 border-none outline-none mb-4 placeholder-gray-300 bg-transparent"
          placeholder="Kirjoita otsikko..."
        />

        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <select
              value={folderId || ''}
              onChange={(e) => handleFolderChange(e.target.value || null)}
              className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-indigo-500"
            >
              <option value="">Ei kansiota</option>
              {folders.map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>
          </div>

          <AIToolbar
            content={content}
            existingTags={tags}
            onInsertText={handleInsertText}
            onReplaceText={handleReplaceText}
            onAddTags={handleAddTags}
          />

          <div className="flex items-center gap-2 flex-wrap flex-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-gradient-to-r from-violet-50 to-indigo-50 text-violet-600 text-sm font-medium rounded-full flex items-center gap-1.5"
              >
                #{tag}
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="hover:text-violet-800 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddTag();
                }
              }}
              placeholder="+ Lisää tagi"
              className="bg-transparent border-none outline-none text-sm w-24 placeholder-gray-400"
            />
          </div>
        </div>
      </div>

      {/* Mobile tabs */}
      <div className="md:hidden flex border-b border-gray-100">
        <button
          onClick={() => setActiveTab('edit')}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            activeTab === 'edit'
              ? 'text-indigo-600 border-b-2 border-indigo-600'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Muokkaa
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            activeTab === 'preview'
              ? 'text-indigo-600 border-b-2 border-indigo-600'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Esikatselu
        </button>
      </div>

      {/* Editor and Preview */}
      <div className="flex-1 flex min-h-0">
        {/* Editor */}
        <div
          className={`flex-1 ${
            activeTab === 'edit' ? 'block' : 'hidden'
          } md:block md:border-r border-gray-100`}
        >
          <textarea
            value={content}
            onChange={(e) => handleContentChange(e.target.value)}
            className="w-full h-full p-4 md:p-6 resize-none outline-none font-mono text-sm text-gray-700 leading-relaxed bg-transparent"
            placeholder="Kirjoita muistiinpanosi tähän...&#10;&#10;Voit käyttää Markdownia:&#10;# Otsikko&#10;**lihavoitu**&#10;*kursiivi*&#10;- lista"
          />
        </div>

        {/* Preview */}
        <div
          className={`flex-1 ${
            activeTab === 'preview' ? 'block' : 'hidden'
          } md:block overflow-auto p-4 md:p-6 bg-gray-50/50`}
        >
          {content ? (
            <MarkdownPreview content={content} />
          ) : (
            <div className="text-center py-12 text-gray-400">
              <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <p>Esikatselu näkyy tässä</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Poista muistiinpano"
      >
        <p className="text-gray-600 mb-6">
          Haluatko varmasti poistaa muistiinpanon <span className="font-semibold">"{title}"</span>? Tätä toimintoa ei voi perua.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Peruuta
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Poista
          </Button>
        </div>
      </Modal>
    </motion.div>
  );
}
