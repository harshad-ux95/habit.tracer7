
'use client';

import { useDoc, useFirebase, useMemoFirebase, useFirestore } from '@/firebase';
import type { UserProfile } from '@/lib/types';
import { doc } from 'firebase/firestore';
import StatsCard from './stats-card';
import { TrendingUp, CheckCircle } from 'lucide-react';
import {
  GoldRankIcon,
  MasterRankIcon,
  SilverRankIcon,
  BronzeRankIcon,
} from '../icons/rank-icons';
import HabitTracker from './habit-tracker';
import WeeklyProgressChart from './charts/weekly-progress-chart';
import HabitPieChart from './charts/habit-pie-chart';
import FriendsActivity from './friends-activity';

const rankIcons = {
  Bronze: BronzeRankIcon,
  Silver: SilverRankIcon,
  Gold: GoldRankIcon,
  Master: MasterRankIcon,
};

export default function MainDashboard() {
  const { user, isUserLoading } = useFirebase();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile } = useDoc<UserProfile>(userProfileRef);

  const RankIcon = userProfile ? rankIcons[userProfile.rank] : BronzeRankIcon;

  return (
    <div className="grid gap-6 md:gap-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <HabitTracker />
        </div>
        <div className="lg:col-span-1">
          <FriendsActivity />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <WeeklyProgressChart />
        </div>
        <div className="lg:col-span-2">
          <HabitPieChart />
        </div>
      </div>
    </div>
  );
}
