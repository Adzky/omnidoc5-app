'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FileText,
  Languages,
  BrainCircuit,
  FileClock,
  Fingerprint,
  Settings,
  LayoutDashboard,
  FolderKanban,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/draft', icon: FileText, label: 'Draft Generation' },
  { href: '/translate', icon: Languages, label: 'Translation' },
  { href: '/reasoning', icon: BrainCircuit, label: 'Reasoning Assistant' },
  { href: '/documents', icon: FolderKanban, label: 'Documents' },
  { href: '/authentication', icon: Fingerprint, label: 'Authentication' },
  { href: '/audit-trail', icon: FileClock, label: 'Audit Trail' },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col h-full px-2 text-sm font-medium lg:px-4">
      <ul className="flex flex-col gap-1 py-4 flex-grow">
        {navItems.map((item) => {
          const isActive = item.href === '/dashboard' ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-primary-foreground/70 transition-all hover:text-primary-foreground hover:bg-primary-foreground/10',
                  isActive && 'bg-primary-foreground/10 text-primary-foreground'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-auto p-4">
        <Card className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground">
          <CardHeader className="p-2 pt-0 md:p-4">
            <CardTitle>Upgrade to Pro</CardTitle>
            <CardDescription className="text-primary-foreground/70">
              Unlock all features and get unlimited access to our support team.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
            <Button size="sm" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Upgrade
            </Button>
          </CardContent>
        </Card>
      </div>
      <ul className="py-2 border-t border-primary-foreground/10">
         <li>
          <Link
            href="/settings"
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-primary-foreground/70 transition-all hover:text-primary-foreground hover:bg-primary-foreground/10',
              pathname.startsWith('/settings') && 'bg-primary-foreground/10 text-primary-foreground'
            )}
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
        </li>
      </ul>
    </nav>
  );
}
