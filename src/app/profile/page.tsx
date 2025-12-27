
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
import { user } from '@/lib/data';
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
    const RankIcon = rankIcons[user.rank];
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
                    src={user.avatarUrl}
                    alt={user.name}
                    data-ai-hint="person portrait"
                  />
                  <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                    <Upload className="h-4 w-4" />
                </Button>
              </div>
              <div>
                <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
                <CardDescription className="text-lg">
                  {user.rank} Level Tracker
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
                <StatsCard
                    title="Current Rank"
                    value={user.rank}
                    icon={RankIcon}
                    iconClass="text-yellow-400"
                    description="Keep it up!"
                />
                <StatsCard
                    title="Longest Streak"
                    value={`${user.streak} days`}
                    icon={TrendingUp}
                    description="Across all habits"
                />
                <StatsCard
                    title="Habits Completed"
                    value={user.habitsCompleted.toString()}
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
