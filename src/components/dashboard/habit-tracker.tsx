
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import HabitItem from "./habit-item";
import { habits as initialHabits, user } from "@/lib/data";
import AddHabitDialog from './add-habit-dialog';

export default function HabitTracker() {
  const [habits, setHabits] = useState(initialHabits);

  const handleAddHabit = (newHabit: Omit<typeof habits[0], 'id' | 'isCompletedToday' | 'streak'>) => {
    const newHabitWithId = { ...newHabit, id: Date.now().toString(), isCompletedToday: false, streak: 0 };
    setHabits([...habits, newHabitWithId]);
  };

  const handleUpdateHabit = (updatedHabit: typeof habits[0]) => {
    setHabits(habits.map(h => h.id === updatedHabit.id ? updatedHabit : h));
  };

  const handleDeleteHabit = (habitId: string) => {
    setHabits(habits.filter(h => h.id !== habitId));
  };

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-xl">
            {user.name}'s Habits
          </CardTitle>
          <CardDescription>
            {habits.filter(h => h.isCompletedToday).length} of {habits.length} completed today.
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
          {habits.length > 0 ? (
            habits.map((habit) => (
              <HabitItem
                key={habit.id}
                habit={habit}
                onUpdate={handleUpdateHabit}
                onDelete={handleDeleteHabit}
              />
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No habits yet. Add one to get started!</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
