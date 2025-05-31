import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileText, Layers, Mail, Combine } from 'lucide-react';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Combine className="h-7 w-7 text-primary" />
          <span className="font-headline text-xl font-semibold text-primary">ProResume AI</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/resume-builder" className="flex items-center gap-1">
              <FileText className="h-4 w-4" />
              Resume Builder
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/templates" className="flex items-center gap-1">
              <Layers className="h-4 w-4" />
              Templates
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/cover-letter-builder" className="flex items-center gap-1">
              <Mail className="h-4 w-4" />
              Cover Letter
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
