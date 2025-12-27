'use client';

import AppLayout from '@/components/layout/app-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { friends } from '@/lib/data';
import { BronzeRankIcon, GoldRankIcon, MasterRankIcon, SilverRankIcon } from '@/components/icons/rank-icons';
import { Award } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import type { UserProfile, Friend } from '@/lib/types';

const rankIcons = {
  Bronze: BronzeRankIcon,
  Silver: SilverRankIcon,
  Gold: GoldRankIcon,
  Master: MasterRankIcon,
};

const rankOrder: ('Master' | 'Gold' | 'Silver' | 'Bronze')[] = ['Master', 'Gold', 'Silver', 'Bronze'];

export default function LeaderboardPage() {
  const { user } = useUser();
  
  // Create a user object that matches the structure of friends for consistent rendering
  const currentUser: Friend | null = user
    ? {
        id: user.uid,
        name: user.displayName || 'You',
        avatarUrl: user.photoURL || '',
        rank: 'Gold', // This would ideally come from Firestore
        mutualHabits: 0, // Not applicable for current user
      }
    : null;

  const allUsers = (currentUser ? [currentUser, ...friends] : friends).sort((a, b) => rankOrder.indexOf(a.rank) - rankOrder.indexOf(b.rank));

  return (
    <AppLayout>
      <div className="container mx-auto p-4">
        <div className="flex items-center gap-4 mb-6">
          <Award className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Leaderboard</h1>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Top Habit Trackers</CardTitle>
            <CardDescription>See how you stack up against your friends.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {allUsers.map((person, index) => {
                const RankIcon = rankIcons[person.rank];
                const isCurrentUser = person.id === user?.uid;

                return (
                  <div
                    key={person.id}
                    className={cn(
                      'flex items-center gap-4 rounded-lg p-3 transition-all',
                      isCurrentUser ? 'bg-primary/10 border-primary/50 border' : 'bg-muted/50'
                    )}
                  >
                    <div className="text-xl font-bold w-6 text-center">{index + 1}</div>
                    <Avatar className="h-12 w-12 border-2 border-primary/50">
                      <AvatarImage
                        src={person.avatarUrl}
                        alt={person.name || ''}
                        data-ai-hint="person portrait"
                      />
                      <AvatarFallback>{person.name?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <p className="font-medium">{person.name} {isCurrentUser && '(You)'}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <RankIcon className="h-5 w-5" />
                        <span>{person.rank} Tracker</span>
                      </div>
                    </div>
                    {isCurrentUser ? (
                        <div className="text-right">
                            <p className="font-bold text-lg">24 days</p> {/* Replace with actual data */}
                            <p className="text-xs text-muted-foreground">Current Streak</p>
                        </div>
                    ) : (
                        <div className="text-right">
                            <p className="font-bold text-lg">{person.mutualHabits}</p>
                            <p className="text-xs text-muted-foreground">Mutual Habits</p>
                        </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
