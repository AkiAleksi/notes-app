import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { summarizeNote, continueText, improveText, suggestTags } from '../../lib/ai';

interface AIToolbarProps {
  content: string;
  existingTags: string[];
  onInsertText: (text: string) => void;
  onReplaceText: (text: string) => void;
  onAddTags: (tags: string[]) => void;
}

type AIActionType = 'summarize' | 'continue' | 'improve' | 'suggest-tags' | null;

export function AIToolbar({
  content,
  existingTags,
  onInsertText,
  onReplaceText,
  onAddTags,
}: AIToolbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState<AIActionType>(null);
  const [result, setResult] = useState<string | null>(null);
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleAction = async (action: AIActionType) => {
    if (!content.trim() || loading) return;

    setLoading(action);
    setError(null);
    setResult(null);
    setSuggestedTags([]);

    try {
      switch (action) {
        case 'summarize': {
          const summary = await summarizeNote(content);
          setResult(summary);
          break;
        }
        case 'continue': {
          const continuation = await continueText(content);
          onInsertText(continuation);
          setResult(null);
          setIsOpen(false);
          break;
        }
        case 'improve': {
          const improved = await improveText(content);
          setResult(improved);
          break;
        }
        case 'suggest-tags': {
          const tags = await suggestTags(content, existingTags);
          setSuggestedTags(tags);
          break;
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Virhe AI-kutsussa');
    } finally {
      setLoading(null);
    }
  };

  const handleUseSummary = () => {
    if (result) {
      onInsertText('\n\n---\n**Tiivistelmä:** ' + result);
      setResult(null);
      setIsOpen(false);
    }
  };

  const handleUseImproved = () => {
    if (result) {
      onReplaceText(result);
      setResult(null);
      setIsOpen(false);
    }
  };

  const handleAddTag = (tag: string) => {
    onAddTags([tag]);
    setSuggestedTags(prev => prev.filter(t => t !== tag));
  };

  const handleAddAllTags = () => {
    onAddTags(suggestedTags);
    setSuggestedTags([]);
    setIsOpen(false);
  };

  const panelProps = {
    content,
    loading,
    result,
    suggestedTags,
    error,
    onAction: handleAction,
    onUseSummary: handleUseSummary,
    onUseImproved: handleUseImproved,
    onAddTag: handleAddTag,
    onAddAllTags: handleAddAllTags,
    onClearResult: () => setResult(null),
  };

  return (
    <div className="relative">
      {/* AI Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-3 py-2 md:px-4 rounded-xl font-medium text-sm
          transition-all duration-300
          ${isOpen
            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30'
            : 'bg-gradient-to-r from-violet-500/10 to-indigo-500/10 text-violet-700 hover:from-violet-500/20 hover:to-indigo-500/20'
          }
        `}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <motion.svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </motion.svg>
        <span className="hidden sm:inline">AI-apuri</span>
        {loading && (
          <motion.div
            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </motion.button>

      {/* AI Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Mobile: Fixed bottom sheet */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl p-4 pb-8 z-50 md:hidden max-h-[80vh] overflow-y-auto"
            >
              {/* Mobile drag handle */}
              <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">AI-apuri</h3>
              <AIPanel {...panelProps} />
            </motion.div>

            {/* Desktop: Absolute dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="hidden md:block absolute top-full left-0 mt-2 w-80 max-h-[70vh] overflow-y-auto bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl shadow-violet-500/10 border border-white/50 p-4 z-50"
            >
              <AIPanel {...panelProps} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

interface AIPanelProps {
  content: string;
  loading: AIActionType;
  result: string | null;
  suggestedTags: string[];
  error: string | null;
  onAction: (action: AIActionType) => void;
  onUseSummary: () => void;
  onUseImproved: () => void;
  onAddTag: (tag: string) => void;
  onAddAllTags: () => void;
  onClearResult: () => void;
}

function AIPanel({
  content,
  loading,
  result,
  suggestedTags,
  error,
  onAction,
  onUseSummary,
  onUseImproved,
  onAddTag,
  onAddAllTags,
  onClearResult,
}: AIPanelProps) {
  return (
    <>
      {/* Actions */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <ActionButton
          icon="📝"
          label="Tiivistä"
          description="Luo tiivistelmä"
          loading={loading === 'summarize'}
          onClick={() => onAction('summarize')}
          disabled={!content.trim()}
        />
        <ActionButton
          icon="✨"
          label="Jatka"
          description="Jatka tekstiä"
          loading={loading === 'continue'}
          onClick={() => onAction('continue')}
          disabled={!content.trim()}
        />
        <ActionButton
          icon="🪄"
          label="Paranna"
          description="Paranna kirjoitusta"
          loading={loading === 'improve'}
          onClick={() => onAction('improve')}
          disabled={!content.trim()}
        />
        <ActionButton
          icon="🏷️"
          label="Tagit"
          description="Ehdota tageja"
          loading={loading === 'suggest-tags'}
          onClick={() => onAction('suggest-tags')}
          disabled={!content.trim()}
        />
      </div>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result for Summary/Improve */}
      <AnimatePresence>
        {result && loading === null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4"
          >
            <div className="p-3 bg-gradient-to-r from-violet-50 to-indigo-50 rounded-xl border border-violet-100">
              <p className="text-sm text-gray-700 mb-3 max-h-40 overflow-y-auto">{result}</p>
              <div className="flex flex-wrap gap-2">
                {result.length < 500 && (
                  <button
                    onClick={onUseSummary}
                    className="flex-1 min-w-[120px] px-3 py-2 bg-violet-600 text-white text-sm rounded-lg hover:bg-violet-700 transition-colors"
                  >
                    Lisää tiivistelmä
                  </button>
                )}
                {result.length >= 100 && (
                  <button
                    onClick={onUseImproved}
                    className="flex-1 min-w-[120px] px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Korvaa teksti
                  </button>
                )}
                <button
                  onClick={onClearResult}
                  className="px-3 py-2 bg-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Sulje
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Suggested Tags */}
      <AnimatePresence>
        {suggestedTags.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <p className="text-xs font-medium text-gray-500 mb-2">Ehdotetut tagit:</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {suggestedTags.map((tag) => (
                <motion.button
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => onAddTag(tag)}
                  className="px-3 py-1.5 bg-gradient-to-r from-violet-100 to-indigo-100 text-violet-700 text-sm rounded-full hover:from-violet-200 hover:to-indigo-200 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  #{tag}
                </motion.button>
              ))}
            </div>
            <button
              onClick={onAddAllTags}
              className="w-full px-3 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm rounded-lg hover:from-violet-700 hover:to-indigo-700 transition-all"
            >
              Lisää kaikki tagit
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state hint */}
      {!result && suggestedTags.length === 0 && !error && !loading && (
        <p className="text-xs text-gray-400 text-center">
          Valitse toiminto käyttääksesi AI-apuria
        </p>
      )}
    </>
  );
}

interface ActionButtonProps {
  icon: string;
  label: string;
  description: string;
  loading: boolean;
  onClick: () => void;
  disabled?: boolean;
}

function ActionButton({ icon, label, description, loading, onClick, disabled }: ActionButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        flex flex-col items-center gap-1 p-3 rounded-xl text-center
        transition-all duration-200
        ${disabled
          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
          : 'bg-gradient-to-br from-white to-gray-50 hover:from-violet-50 hover:to-indigo-50 text-gray-700 hover:text-violet-700 shadow-sm hover:shadow-md border border-gray-100 hover:border-violet-200'
        }
      `}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
    >
      {loading ? (
        <motion.div
          className="w-6 h-6 border-2 border-violet-300 border-t-violet-600 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      ) : (
        <span className="text-xl">{icon}</span>
      )}
      <span className="font-medium text-sm">{label}</span>
      <span className="text-xs text-gray-400">{description}</span>
    </motion.button>
  );
}
