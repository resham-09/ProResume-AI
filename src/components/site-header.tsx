
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileText, Layers, Mail, Combine, User } from 'lucide-react';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 mr-auto">
          <Combine className="h-7 w-7 text-primary" />
          <span className="font-headline text-xl font-semibold text-primary">ProResume AI</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" asChild>
            <Link href="/resume-builder" className="flex items-center gap-1">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Resume Builder</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/templates" className="flex items-center gap-1">
              <Layers className="h-4 w-4" />
              <span className="hidden sm:inline">Templates</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/cover-letter-builder" className="flex items-center gap-1">
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">Cover Letter</span>
            </Link>
          </Button>
           <Button variant="ghost" asChild>
            <Link href="/profile" className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Profile</span>
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
