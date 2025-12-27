import type { LucideIcon } from "lucide-react";

export type UserProfile = {
  id: string;
  email?: string;
  username?: string;
  avatarUrl?: string;
  rank: 'Bronze' | 'Silver' | 'Gold' | 'Master';
  streak: number;
  habitsCompleted: number;
  friendIds?: string[];
};

export type Habit = {
  id: string;
  name: string;
  userId: string;
  icon: string; // Store icon name as string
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
