
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import HabitItem from "./habit-item";
import AddHabitDialog from './add-habit-dialog';
import { useCollection, useFirestore, useUser, useMemoFirebase, addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase';
import type { Habit } from '@/lib/types';
import { collection, doc, deleteDoc, updateDoc } from 'firebase/firestore';

export default function HabitTracker() {
  const { user } = useUser();
  const firestore = useFirestore();

  const habitsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'users', user.uid, 'habits');
  }, [firestore, user]);
  
  const { data: habits, isLoading } = useCollection<Habit>(habitsQuery);

  const handleAddHabit = (newHabit: Omit<Habit, 'id' | 'isCompletedToday' | 'streak' | 'userId' | 'icon'> & {icon: string, category: Habit['category']}) => {
    if (!user || !habitsQuery) return;
    const newHabitData: Omit<Habit, 'id'> = { 
        ...newHabit, 
        userId: user.uid, 
        isCompletedToday: false, 
        streak: 0 
    };
    addDocumentNonBlocking(habitsQuery, newHabitData);
  };

  const handleUpdateHabit = (updatedHabit: Habit) => {
    if (!user) return;
    const habitRef = doc(firestore, 'users', user.uid, 'habits', updatedHabit.id);
    const { id, ...habitData } = updatedHabit;
    updateDocumentNonBlocking(habitRef, habitData);
  };

  const handleDeleteHabit = (habitId: string) => {
    if (!user) return;
    const habitRef = doc(firestore, 'users', user.uid, 'habits', habitId);
    deleteDocumentNonBlocking(habitRef);
  };

  const completedHabits = habits?.filter(h => h.isCompletedToday).length || 0;
  const totalHabits = habits?.length || 0;

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-xl">
            {user?.displayName}'s Habits
          </CardTitle>
          <CardDescription>
            {completedHabits} of {totalHabits} completed today.
          </CardDescription>
        </div>
        <AddHabitDialog onAddHabit={handleAddHabit}>
            <Button size="sm" className="gap-1">
                <Plus className="h-4 w-4" />
                Add Habit
            </Button>
        </AddHabitDialog>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isLoading && <p>Loading habits...</p>}
          {!isLoading && habits && habits.length > 0 ? (
            habits.map((habit) => (
              <HabitItem
                key={habit.id}
                habit={habit}
                onUpdate={handleUpdateHabit}
                onDelete={handleDeleteHabit}
              />
            ))
          ) : (
            !isLoading && <div className="text-center py-8 text-muted-foreground">
              <p>No habits yet. Add one to get started!</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
