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
];

const services = [
    { href: '/authentication', label: 'Validation', icon: ShieldCheck },
    { href: '/draft', label: 'Generation', icon: FileText },
]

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
            pathname === item.href ? 'text-foreground' : 'text-muted-foreground',
             isMobile ? "py-2 text-lg" : "text-sm font-medium"
          )}
        >
          {item.label}
        </Link>
      ))}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className={cn(
            'transition-colors hover:text-foreground hover:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0',
            pathname.startsWith('/draft') || pathname.startsWith('/authentication') ? 'text-foreground' : 'text-muted-foreground',
            isMobile ? "py-2 text-lg justify-start p-0" : "text-sm font-medium p-0"
          )}>
            Layanan
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>AI Services</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {services.map((service) => (
             <DropdownMenuItem key={service.href} asChild>
                <Link href={service.href}><service.icon className="mr-2 h-4 w-4" />{service.label}</Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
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
                <DropdownMenuLabel>Profile</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/settings">Settings</Link></DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
