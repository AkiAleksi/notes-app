import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  collection,
  addDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
  getDocs,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from './AuthContext';
import type { Folder } from '../types';

interface FoldersContextType {
  folders: Folder[];
  loading: boolean;
  createFolder: (name: string) => Promise<string>;
  deleteFolder: (folderId: string) => Promise<void>;
}

const FoldersContext = createContext<FoldersContextType | null>(null);

export function useFolders() {
  const context = useContext(FoldersContext);
  if (!context) {
    throw new Error('useFolders must be used within a FoldersProvider');
  }
  return context;
}

interface FoldersProviderProps {
  children: ReactNode;
}

export function FoldersProvider({ children }: FoldersProviderProps) {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setFolders([]);
      setLoading(false);
      return;
    }

    const foldersRef = collection(db, `users/${user.uid}/folders`);
    const q = query(foldersRef, orderBy('createdAt', 'asc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const foldersData = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name,
          createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate() : new Date(),
        } as Folder;
      });
      setFolders(foldersData);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const createFolder = async (name: string) => {
    if (!user) throw new Error('User not authenticated');

    const docRef = await addDoc(collection(db, `users/${user.uid}/folders`), {
      name,
      createdAt: serverTimestamp(),
    });

    return docRef.id;
  };

  const deleteFolder = async (folderId: string) => {
    if (!user) throw new Error('User not authenticated');

    // Update all notes in this folder to have no folder
    const notesRef = collection(db, `users/${user.uid}/notes`);
    const q = query(notesRef, where('folderId', '==', folderId));
    const snapshot = await getDocs(q);

    const batch = writeBatch(db);

    // Set folderId to null for all notes in this folder
    snapshot.docs.forEach((noteDoc) => {
      batch.update(noteDoc.ref, { folderId: null });
    });

    // Delete the folder
    batch.delete(doc(db, `users/${user.uid}/folders/${folderId}`));

    await batch.commit();
  };

  const value = {
    folders,
    loading,
    createFolder,
    deleteFolder,
  };

  return <FoldersContext.Provider value={value}>{children}</FoldersContext.Provider>;
}
