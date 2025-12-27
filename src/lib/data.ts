import type { Habit, Friend } from './types';
import { PlaceHolderImages } from './placeholder-images';

const friendAvatar1 = PlaceHolderImages.find(img => img.id === 'user-avatar-1')?.imageUrl || 'https://picsum.photos/seed/101/100/100';
const friendAvatar2 = PlaceHolderImages.find(img => img.id === 'user-avatar-2')?.imageUrl || 'https://picsum.photos/seed/102/100/100';
const friendAvatar3 = PlaceHolderImages.find(img => img.id === 'user-avatar-3')?.imageUrl || 'https://picsum.photos/seed/103/100/100';
const friendAvatar4 = PlaceHolderImages.find(img => img.id === 'user-avatar-4')?.imageUrl || 'https://picsum.photos/seed/104/100/100';


// This is now mock data and will be replaced by Firestore data
export const habits: Habit[] = [];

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
