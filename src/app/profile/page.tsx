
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
import { Button } from '@/components/ui/button';
import { useDoc, useFirebase, useMemoFirebase, useFirestore } from '@/firebase';
import type { UserProfile } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Upload } from 'lucide-react';
import StatsCard from '@/components/dashboard/stats-card';
import { BronzeRankIcon, GoldRankIcon, MasterRankIcon, SilverRankIcon } from '@/components/icons/rank-icons';
import { CheckCircle, TrendingUp } from 'lucide-react';

const rankIcons = {
  Bronze: BronzeRankIcon,
  Silver: SilverRankIcon,
  Gold: GoldRankIcon,
  Master: MasterRankIcon,
};

export default function ProfilePage() {
    const { user } = useFirebase();
    const firestore = useFirestore();

    const userProfileRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

    const { data: userProfile } = useDoc<UserProfile>(userProfileRef);

    const RankIcon = userProfile ? rankIcons[userProfile.rank] : BronzeRankIcon;
  return (
    <AppLayout>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold font-headline mb-6">Your Profile</h1>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24 border-4 border-primary/50">
                  <AvatarImage
                    src={userProfile?.avatarUrl}
                    alt={userProfile?.username || ''}
                    data-ai-hint="person portrait"
                  />
                  <AvatarFallback className="text-3xl">{userProfile?.username?.charAt(0)}</AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                    <Upload className="h-4 w-4" />
                </Button>
              </div>
              <div>
                <CardTitle className="text-3xl font-headline">{userProfile?.username}</CardTitle>
                <CardDescription className="text-lg">
                  {userProfile?.rank} Level Tracker
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
                <StatsCard
                    title="Current Rank"
                    value={userProfile?.rank || 'Bronze'}
                    icon={RankIcon}
                    iconClass="text-yellow-400"
                    description="Keep it up!"
                />
                <StatsCard
                    title="Longest Streak"
                    value={`${userProfile?.streak || 0} days`}
                    icon={TrendingUp}
                    description="Across all habits"
                />
                <StatsCard
                    title="Habits Completed"
                    value={userProfile?.habitsCompleted?.toString() || '0'}
                    icon={CheckCircle}
                    description="Total all-time"
                />
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
