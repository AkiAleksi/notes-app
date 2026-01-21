import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from './AuthContext';
import type { Note } from '../types';

interface NotesContextType {
  notes: Note[];
  loading: boolean;
  createNote: () => Promise<string>;
  updateNote: (noteId: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>) => Promise<void>;
  deleteNote: (noteId: string) => Promise<void>;
  getNote: (noteId: string) => Note | undefined;
}

const NotesContext = createContext<NotesContextType | null>(null);

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
}

interface NotesProviderProps {
  children: ReactNode;
}

export function NotesProvider({ children }: NotesProviderProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setNotes([]);
      setLoading(false);
      return;
    }

    const notesRef = collection(db, `users/${user.uid}/notes`);
    const q = query(notesRef, orderBy('updatedAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notesData = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title,
          content: data.content,
          folderId: data.folderId,
          tags: data.tags || [],
          createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate() : new Date(),
          updatedAt: data.updatedAt instanceof Timestamp ? data.updatedAt.toDate() : new Date(),
        } as Note;
      });
      setNotes(notesData);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const createNote = async () => {
    if (!user) throw new Error('User not authenticated');

    const docRef = await addDoc(collection(db, `users/${user.uid}/notes`), {
      title: 'Uusi muistiinpano',
      content: '',
      folderId: null,
      tags: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return docRef.id;
  };

  const updateNote = async (noteId: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>) => {
    if (!user) throw new Error('User not authenticated');

    await updateDoc(doc(db, `users/${user.uid}/notes/${noteId}`), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  };

  const deleteNote = async (noteId: string) => {
    if (!user) throw new Error('User not authenticated');

    await deleteDoc(doc(db, `users/${user.uid}/notes/${noteId}`));
  };

  const getNote = (noteId: string) => {
    return notes.find((note) => note.id === noteId);
  };

  const value = {
    notes,
    loading,
    createNote,
    updateNote,
    deleteNote,
    getNote,
  };

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}
