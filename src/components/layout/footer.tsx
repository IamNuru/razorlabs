import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white text-sm">T</div>
            TechStartup
          </Link>
          <div className="flex gap-6">
            <Link href="/blog" className="text-sm text-neutral-600 hover:text-brand-600">Blog</Link>
            <Link href="/about" className="text-sm text-neutral-600 hover:text-brand-600">About</Link>
            <Link href="/contact" className="text-sm text-neutral-600 hover:text-brand-600">Contact</Link>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-neutral-500 hover:text-brand-600"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="text-neutral-500 hover:text-brand-600"><Github className="h-5 w-5" /></a>
            <a href="#" className="text-neutral-500 hover:text-brand-600"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} TechStartup. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
