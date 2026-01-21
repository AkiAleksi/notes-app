import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Note } from '../../types';

interface NoteCardProps {
  note: Note;
  index?: number;
}

export function NoteCard({ note, index = 0 }: NoteCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('fi-FI', {
      day: 'numeric',
      month: 'short',
    }).format(date);
  };

  const getPreview = (content: string) => {
    const plainText = content.replace(/[#*`\[\]]/g, '').trim();
    return plainText.length > 80 ? plainText.slice(0, 80) + '...' : plainText;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link
        to={`/note/${note.id}`}
        className="group block glass-strong rounded-2xl p-5 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300"
      >
        <motion.div
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="h-full"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-semibold text-gray-800 group-hover:text-violet-600 transition-colors line-clamp-1">
              {note.title || 'Nimetön'}
            </h3>
            <span className="text-xs text-gray-400 whitespace-nowrap bg-white/50 px-2 py-0.5 rounded-full">
              {formatDate(note.updatedAt)}
            </span>
          </div>

          {note.content && (
            <p className="text-sm text-gray-500 mb-4 line-clamp-2">{getPreview(note.content)}</p>
          )}

          {note.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {note.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 bg-gradient-to-r from-violet-100 to-indigo-100 text-violet-600 text-xs font-medium rounded-full"
                >
                  #{tag}
                </span>
              ))}
              {note.tags.length > 3 && (
                <span className="px-2 py-0.5 text-gray-400 text-xs">
                  +{note.tags.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Hover indicator */}
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.div
              className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1 }}
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
