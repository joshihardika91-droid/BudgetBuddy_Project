import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pink-950/30 via-zinc-950 to-zinc-950 px-6 py-20 text-center border-b border-zinc-800/80">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block px-3.5 py-1 mb-5 text-xs font-bold uppercase tracking-wider text-pink-400 bg-pink-500/10 border border-pink-500/20 rounded-full">
          AI-Powered Student Finance
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5 leading-tight">
          Track Every Rupee, <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">
            Master Your Monthly Budget
          </span>
        </h1>
        <p className="text-base sm:text-lg text-zinc-400 mb-9 max-w-xl mx-auto leading-relaxed">
          Log daily expenses in seconds, get smart budget alerts, and uncover AI spending insights designed for college life.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="px-7 py-3.5 bg-pink-600 text-white font-semibold rounded-xl shadow-lg shadow-pink-600/25 hover:bg-pink-500 transition-all"
          >
            Open Dashboard
          </Link>
          <Link
            href="/about"
            className="px-7 py-3.5 bg-zinc-900 text-zinc-200 font-semibold rounded-xl border border-zinc-800 hover:border-pink-500/50 hover:text-pink-400 transition-all"
          >
            How It Works
          </Link>
        </div>
      </div>
    </section>
  );
}
