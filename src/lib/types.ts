import type { LucideIcon } from "lucide-react";

export type User = {
  name: string;
  avatarUrl: string;
  rank: 'Bronze' | 'Silver' | 'Gold' | 'Master';
  streak: number;
  habitsCompleted: number;
};

export type Habit = {
  id: string;
  name: string;
  icon: LucideIcon | ((props: React.ComponentProps<'svg'>) => JSX.Element);
  streak: number;
  category: 'Health' | 'Productivity' | 'Personal Growth' | 'Creativity';
  isCompletedToday: boolean;
};

export type Friend = {
  id: string;
  name:string;
  avatarUrl: string;
  mutualHabits: number;
  rank: 'Bronze' | 'Silver' | 'Gold' | 'Master';
};
