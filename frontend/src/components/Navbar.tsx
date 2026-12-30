import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 px-4 sm:px-8 py-4 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800">
      <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-pink-600 to-rose-400 text-white text-sm font-bold shadow-md shadow-pink-500/20">
          ₹
        </span>
        <span>
          Budget <span className="text-pink-400">Buddy</span>
        </span>
      </Link>

      <div className="flex flex-wrap items-center gap-5 sm:gap-8 text-sm font-semibold text-zinc-300">
        <Link href="/" className="hover:text-pink-400 transition-colors">Home</Link>
        <Link href="/dashboard" className="hover:text-pink-400 transition-colors">Dashboard</Link>
        <Link href="/about" className="hover:text-pink-400 transition-colors">About</Link>
        <Link href="/login" className="hover:text-pink-400 transition-colors">Login</Link>
      </div>

      <Link
        href="/login"
        className="flex items-center justify-center w-9 h-9 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-400 font-bold text-sm hover:bg-pink-500/25 transition-colors shrink-0"
        title="Profile / Login"
      >
        U
      </Link>
    </nav>
  );
}
