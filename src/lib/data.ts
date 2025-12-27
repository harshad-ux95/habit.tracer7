import type { UserProfile, Habit, Friend } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { BookOpen, Dumbbell, Brain, Brush, Check, GitBranch } from 'lucide-react';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar-main')?.imageUrl || 'https://picsum.photos/seed/main-user/100/100';
const friendAvatar1 = PlaceHolderImages.find(img => img.id === 'user-avatar-1')?.imageUrl || 'https://picsum.photos/seed/101/100/100';
const friendAvatar2 = PlaceHolderImages.find(img => img.id === 'user-avatar-2')?.imageUrl || 'https://picsum.photos/seed/102/100/100';
const friendAvatar3 = PlaceHolderImages.find(img => img.id === 'user-avatar-3')?.imageUrl || 'https://picsum.photos/seed/103/100/100';
const friendAvatar4 = PlaceHolderImages.find(img => img.id === 'user-avatar-4')?.imageUrl || 'https://picsum.photos/seed/104/100/100';

export const user: Omit<UserProfile, 'id' | 'email' | 'username' | 'friendIds'> = {
  avatarUrl: userAvatar,
  rank: 'Gold',
  streak: 24,
  habitsCompleted: 128,
};

// This is now mock data and will be replaced by Firestore data
export const habits: Habit[] = [
  // { id: '1', name: 'Read 10 pages', icon: 'BookOpen', streak: 12, category: 'Personal Growth', isCompletedToday: true, userId: 'mock-user' },
  // { id: '2', name: '30 min workout', icon: 'Dumbbell', streak: 5, category: 'Health', isCompletedToday: false, userId: 'mock-user' },
  // { id: '3', name: 'Learn a new skill', icon: 'Brain', streak: 24, category: 'Productivity', isCompletedToday: true, userId: 'mock-user' },
  // { id: '4', name: 'Sketch for 15 mins', icon: 'Brush', streak: 8, category: 'Creativity', isCompletedToday: false, userId: 'mock-user' },
  // { id: '5', name: 'Review daily goals', icon: 'Check', streak: 45, category: 'Productivity', isCompletedToday: true, userId: 'mock-user' },
];

export const friends: Friend[] = [
    { id: 'f1', name: 'Brenda', avatarUrl: friendAvatar1, mutualHabits: 3, rank: 'Silver' },
    { id: 'f2', name: 'Charlie', avatarUrl: friendAvatar2, mutualHabits: 2, rank: 'Bronze' },
    { id: 'f3', name: 'David', avatarUrl: friendAvatar3, mutualHabits: 4, rank: 'Gold' },
    { id: 'f4', name: 'Eve', avatarUrl: friendAvatar4, mutualHabits: 1, rank: 'Bronze' },
];

export const weeklyProgressData = [
  { day: 'Mon', completed: 3 },
  { day: 'Tue', completed: 4 },
  { day: 'Wed', completed: 2 },
  { day: 'Thu', completed: 5 },
  { day: 'Fri', completed: 3 },
  { day: 'Sat', completed: 4 },
  { day: 'Sun', completed: 3 },
];
