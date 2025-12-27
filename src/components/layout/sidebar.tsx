'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HabitTraceLogo } from '../icons/logo';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, Settings, Bot, Trophy } from 'lucide-react';
import AiSuggestionsDialog from '../dashboard/ai-suggestions-dialog';
import { useUser } from '@/firebase';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/friends', label: 'Friends', icon: Users },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { user } = useUser();

  return (
    <div className="hidden h-full border-r bg-card md:flex md:flex-col md:w-64">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <HabitTraceLogo className="h-8 w-8" />
          <span className="font-headline text-xl">Habit Trace</span>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto">
        <nav className="grid items-start px-4 pt-4 text-sm font-medium">
          {user && navItems.map((item) => (
            <Link key={item.label} href={item.href}>
              <Button
                variant="ghost"
                className={cn(
                  'w-full justify-start gap-2',
                  pathname === item.href && 'bg-muted text-primary'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>
      </div>
      {user && (
        <div className="mt-auto p-4">
          <div className="rounded-lg border bg-background p-4 text-center">
              <Bot className="mx-auto mb-2 h-8 w-8 text-primary" />
              <h3 className="mb-1 font-headline text-md font-semibold">Need Inspiration?</h3>
              <p className="mb-3 text-sm text-muted-foreground">Get personalized habit suggestions from our AI.</p>
              <AiSuggestionsDialog>
                <Button size="sm" className="w-full">Get Suggestions</Button>
              </AiSuggestionsDialog>
          </div>
        </div>
      )}
    </div>
  );
}
