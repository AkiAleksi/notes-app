import { useParams, Navigate } from 'react-router-dom';
import { useNotes } from '../contexts/NotesContext';
import { Layout } from '../components/layout/Layout';
import { NoteEditor } from '../components/notes/NoteEditor';

export function NotePage() {
  const { id } = useParams<{ id: string }>();
  const { notes, loading } = useNotes();

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      </Layout>
    );
  }

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Layout>
      <div className="h-[calc(100vh-8rem)]">
        <NoteEditor note={note} />
      </div>
    </Layout>
  );
}
