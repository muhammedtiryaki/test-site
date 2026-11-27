import { X } from 'lucide-react';
import { NewsArticle } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';

interface ArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <article
        className="bg-white border border-neutral-200 rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 sticky top-0 bg-white z-10">
          <div className="text-sm font-semibold text-[#f37421]">
            Articles & News
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-neutral-500 hover:text-[#111315] hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="aspect-video rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100">
            <SmartImage
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <h3
            id="article-modal-title"
            className="font-display text-2xl font-semibold text-[#111315] leading-snug"
          >
            {article.title}
          </h3>

          <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
