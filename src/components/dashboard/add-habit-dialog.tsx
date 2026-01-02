
'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BookOpen, Dumbbell, Brain, Brush, LucideIcon } from 'lucide-react';
import type { Habit, TimeSlot } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface AddHabitDialogProps {
  children: React.ReactNode;
  onAddHabit: (newHabit: { name: string; category: Habit['category']; icon: string; timeSlot: TimeSlot }) => void;
}

const iconMap = {
  BookOpen,
  Dumbbell,
  Brain,
  Brush,
};

const categories: { name: Habit['category']; icon: keyof typeof iconMap }[] = [
  { name: 'Personal Growth', icon: 'BookOpen' },
  { name: 'Health', icon: 'Dumbbell' },
  { name: 'Productivity', icon: 'Brain' },
  { name: 'Creativity', icon: 'Brush' },
];

const timeSlots: TimeSlot[] = ['Anytime', 'Morning', 'Afternoon', 'Evening'];

export default function AddHabitDialog({ children, onAddHabit }: AddHabitDialogProps) {
  const [open, setOpen] = useState(false);
  const [habitName, setHabitName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot>('Anytime');

  const handleSubmit = () => {
    if (habitName.trim() === '') return;
    onAddHabit({
      name: habitName,
      category: selectedCategory.name,
      icon: selectedCategory.icon,
      timeSlot: selectedTimeSlot,
    });
    setHabitName('');
    setSelectedCategory(categories[0]);
    setSelectedTimeSlot('Anytime');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Add a New Habit</DialogTitle>
          <DialogDescription>
            What new positive habit do you want to build?
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Habit
            </Label>
            <Input
              id="name"
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Drink 8 glasses of water"
            />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label className="text-right pt-2">Category</Label>
            <div className="col-span-3 grid grid-cols-2 gap-2">
              {categories.map((category) => {
                const Icon = iconMap[category.icon];
                const isSelected = selectedCategory.name === category.name;
                return (
                  <Button
                    key={category.name}
                    variant="outline"
                    className={cn(
                      'flex h-auto flex-col items-center justify-center gap-2 p-3',
                      isSelected && 'border-primary ring-2 ring-primary'
                    )}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-xs">{category.name}</span>
                  </Button>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="time-slot" className="text-right">
              Time Slot
            </Label>
            <Select value={selectedTimeSlot} onValueChange={(value: TimeSlot) => setSelectedTimeSlot(value)}>
              <SelectTrigger id="time-slot" className="col-span-3">
                <SelectValue placeholder="Select a time slot" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map(slot => (
                  <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} type="submit">Add Habit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
