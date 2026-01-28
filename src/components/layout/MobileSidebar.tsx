import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFolders } from '../../contexts/FoldersContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface MobileSidebarProps {
  selectedFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  allTags: string[];
}

export function MobileSidebar({
  selectedFolderId,
  onSelectFolder,
  selectedTag,
  onSelectTag,
  allTags,
}: MobileSidebarProps) {
  const { folders, createFolder, deleteFolder } = useFolders();
  const [isCreating, setIsCreating] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [folderToDelete, setFolderToDelete] = useState<{ id: string; name: string } | null>(null);

  const handleCreateFolder = async () => {
    if (newFolderName.trim()) {
      await createFolder(newFolderName.trim());
      setNewFolderName('');
      setIsCreating(false);
    }
  };

  const handleDeleteFolder = async () => {
    if (folderToDelete) {
      if (selectedFolderId === folderToDelete.id) {
        onSelectFolder(null);
      }
      await deleteFolder(folderToDelete.id);
      setFolderToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Folders section */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Kansiot
        </h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => {
                onSelectFolder(null);
                onSelectTag(null);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-all duration-200 ${
                selectedFolderId === null && selectedTag === null
                  ? 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-white/70'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Kaikki muistiinpanot
            </button>
          </li>
          <AnimatePresence>
            {folders.map((folder) => (
              <motion.li
                key={folder.id}
                className="group"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <button
                  onClick={() => {
                    onSelectFolder(folder.id);
                    onSelectTag(null);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-all duration-200 ${
                    selectedFolderId === folder.id
                      ? 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-white/70'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                  <span className="flex-1 truncate">{folder.name}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setFolderToDelete({ id: folder.id, name: folder.name });
                    }}
                    className={`p-1 rounded-lg transition-all ${
                      selectedFolderId === folder.id
                        ? 'hover:bg-white/20 text-white'
                        : 'hover:bg-red-100 text-red-500'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* Create folder */}
        <AnimatePresence>
          {isCreating ? (
            <motion.div
              className="mt-3"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Kansion nimi"
                className="w-full px-3 py-2 bg-white/80 border-2 border-violet-200 rounded-xl text-sm focus:outline-none focus:border-violet-500"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreateFolder();
                  if (e.key === 'Escape') setIsCreating(false);
                }}
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={handleCreateFolder}
                  className="flex-1 px-3 py-1.5 bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm rounded-lg"
                >
                  Luo
                </button>
                <button
                  onClick={() => setIsCreating(false)}
                  className="flex-1 px-3 py-1.5 bg-gray-200 text-gray-600 text-sm rounded-lg"
                >
                  Peruuta
                </button>
              </div>
            </motion.div>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsCreating(true);
              }}
              className="mt-3 px-3 py-2 w-full text-left text-sm text-violet-600 flex items-center gap-2 hover:bg-white/50 rounded-lg"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Uusi kansio
            </button>
          )}
        </AnimatePresence>
      </div>

      {/* Tags section */}
      {allTags.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Tagit
          </h3>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  onSelectTag(tag === selectedTag ? null : tag);
                  onSelectFolder(null);
                }}
                className={`px-3 py-1.5 text-sm rounded-full transition-all ${
                  selectedTag === tag
                    ? 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-lg'
                    : 'bg-white/70 text-gray-600 border border-white/50'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Delete folder confirmation modal */}
      <Modal
        isOpen={folderToDelete !== null}
        onClose={() => setFolderToDelete(null)}
        title="Poista kansio"
      >
        <p className="text-gray-600 mb-6">
          Haluatko varmasti poistaa kansion <span className="font-semibold">"{folderToDelete?.name}"</span>?
          Kansion muistiinpanot siirretään "Kaikki muistiinpanot" -näkymään.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setFolderToDelete(null)}>
            Peruuta
          </Button>
          <Button variant="danger" onClick={handleDeleteFolder}>
            Poista
          </Button>
        </div>
      </Modal>
    </div>
  );
}
