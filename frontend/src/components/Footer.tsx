import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="px-6 py-8 bg-zinc-950 border-t border-zinc-800 text-sm text-zinc-400 mt-auto">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-medium text-zinc-400">© 2026 Budget Buddy. Built for students.</p>

        <div className="flex flex-wrap gap-6 font-medium">
          <Link href="/" className="hover:text-pink-400 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-pink-400 transition-colors">About</Link>
          <Link href="/dashboard" className="hover:text-pink-400 transition-colors">Dashboard</Link>
          <Link href="/login" className="hover:text-pink-400 transition-colors">Login</Link>
        </div>

        <div className="flex gap-4 font-medium">
          <a href="#github" className="hover:text-pink-400 transition-colors">GitHub</a>
          <a href="#linkedin" className="hover:text-pink-400 transition-colors">LinkedIn</a>
          <a href="#twitter" className="hover:text-pink-400 transition-colors">X</a>
        </div>
      </div>
    </footer>
  );
}

