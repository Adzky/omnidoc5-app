'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Gavel, Menu, ShieldCheck, FileText } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const navItems = [
  { href: '/dashboard', label: 'Beranda' },
  { href: '/layanan', label: 'Layanan' },
];

export function Navbar() {
  const pathname = usePathname();

  const renderNavLinks = (isMobile = false) => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'transition-colors hover:text-foreground',
            pathname.startsWith(item.href) ? 'text-foreground' : 'text-muted-foreground',
             isMobile ? "py-2 text-lg" : "text-sm font-medium"
          )}
        >
          {item.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-50">
      {/* Mobile Menu Trigger */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="#"
              className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4"
            >
              <Gavel className="h-6 w-6" />
              <span>omniDoc5</span>
            </Link>
            {renderNavLinks(true)}
          </nav>
        </SheetContent>
      </Sheet>

      {/* Desktop Navigation */}
      <div className="flex w-full items-center justify-between">
        {/* Left side: Project Name */}
        <div className="flex items-center gap-2">
            <Link
            href="/dashboard"
            className="flex items-center gap-2 text-lg font-semibold md:text-base text-foreground"
            >
            <Gavel className="h-6 w-6" />
            <span className="hidden md:inline-block">omniDoc5</span>
            </Link>
        </div>

        {/* Right side: Nav links and Profile */}
        <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-5">
                {renderNavLinks()}
            </nav>
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full">
                <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/omnidoc5-user/40/40" data-ai-hint="professional headshot" />
                    <AvatarFallback>OD</AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/login">Login</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/register">Daftar</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild disabled><Link href="/settings">Pengaturan</Link></DropdownMenuItem>
                <DropdownMenuItem disabled>Logout</DropdownMenuItem>
            </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
