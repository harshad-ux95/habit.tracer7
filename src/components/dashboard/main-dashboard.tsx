import { user } from "@/lib/data";
import StatsCard from "./stats-card";
import { TrendingUp, CheckCircle, Award } from "lucide-react";
import { GoldRankIcon, MasterRankIcon, SilverRankIcon, BronzeRankIcon } from "../icons/rank-icons";
import HabitTracker from "./habit-tracker";
import WeeklyProgressChart from "./charts/weekly-progress-chart";
import HabitPieChart from "./charts/habit-pie-chart";
import FriendsActivity from "./friends-activity";

const rankIcons = {
  Bronze: BronzeRankIcon,
  Silver: SilverRankIcon,
  Gold: GoldRankIcon,
  Master: MasterRankIcon,
};

const RankIcon = rankIcons[user.rank];


export default function MainDashboard() {
  return (
    <div className="grid gap-6 md:gap-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
