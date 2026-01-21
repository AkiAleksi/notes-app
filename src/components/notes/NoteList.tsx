import { motion } from 'framer-motion';
import type { Note } from '../../types';
import { NoteCard } from './NoteCard';

interface NoteListProps {
  notes: Note[];
  emptyMessage?: string;
}

export function NoteList({ notes, emptyMessage = 'Ei muistiinpanoja' }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <motion.div
        className="text-center py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p className="text-gray-500">{emptyMessage}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {notes.map((note, index) => (
        <NoteCard key={note.id} note={note} index={index} />
      ))}
    </motion.div>
  );
}
