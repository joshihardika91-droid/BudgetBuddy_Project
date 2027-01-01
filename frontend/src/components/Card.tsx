'use client';

interface CardProps {
  title: string;
  description: string;
  image?: string;
  actionText?: string;
  onAction?: () => void;
}

export default function Card({ title, description, image, actionText, onAction }: CardProps) {
  return (
    <div className="group bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-md hover:border-pink-500/40 hover:shadow-pink-500/5 transition-all flex flex-col">
      {image && (
        <img src={image} alt={title} className="w-full h-44 object-cover bg-zinc-800" />
      )}
      <div className="p-6 flex-1 flex flex-col justify-between text-left">
        <div>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed mb-5">{description}</p>
        </div>
        {actionText && (
          <button
            onClick={onAction}
            className="self-start inline-flex items-center gap-1 text-sm font-semibold text-pink-400 hover:text-pink-300"
          >
            {actionText} <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        )}
      </div>
    </div>
  );
}
