'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Check, Edit, Save, Trash2, TrendingUp, X, BookOpen, Dumbbell, Brain, Brush, LucideIcon, Clock } from "lucide-react";
import type { Habit } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Input } from '../ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Command, CommandGroup, CommandItem } from '@/components/ui/command';

interface HabitItemProps {
  habit: Habit;
  onUpdate: (habit: Habit) => void;
  onDelete: (habitId: string) => void;
}

const iconMap: { [key: string]: LucideIcon } = {
  BookOpen,
  Dumbbell,
  Brain,
  Brush,
  Check,
};

export default function HabitItem({ habit, onUpdate, onDelete }: HabitItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(habit.name);
  const { toast } = useToast();

  const handleToggleComplete = () => {
    const newCompletionState = !habit.isCompletedToday;
    onUpdate({ 
        ...habit, 
        isCompletedToday: newCompletionState, 
        streak: newCompletionState ? habit.streak + 1 : Math.max(0, habit.streak - 1)
    });

    if (newCompletionState) {
      toast({
        title: "Habit Completed!",
        description: `Great job on "${habit.name}"!`,
        duration: 3000,
        className: 'bg-primary/10 border-primary text-primary-foreground'
      });
    }
  };

  const handleSave = () => {
    onUpdate({ ...habit, name: editedName });
    setIsEditing(false);
  };
  
  const Icon = iconMap[habit.icon] || BookOpen;

  return (
    <div className="flex items-center gap-4 rounded-lg border bg-card p-3 pr-4 transition-all hover:bg-muted/50">
      <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", habit.isCompletedToday ? "bg-primary/20 text-primary" : "bg-muted")}>
        <Icon className="h-6 w-6" />
      </div>
      <div className="flex-1">
        {isEditing ? (
          <Input
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            className="h-8"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
        ) : (
          <p className={cn("font-medium", habit.isCompletedToday && "line-through text-muted-foreground")}>
            {habit.name}
          </p>
        )}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4 text-amber-500" />
                <span>{habit.streak} day streak</span>
            </div>
            {habit.timeSlot && habit.timeSlot !== 'Anytime' && (
                <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{habit.timeSlot}</span>
                </div>
            )}
        </div>
      </div>
      <div className="flex items-center gap-1">
        {isEditing ? (
            <>
                <Button variant="ghost" size="icon" onClick={handleSave} className="h-8 w-8 text-primary">
                    <Save className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)} className="h-8 w-8">
                    <X className="h-4 w-4" />
                </Button>
            </>
        ) : (
            <>
                <Button
                    variant={habit.isCompletedToday ? "default" : "outline"}
                    size="icon"
                    onClick={handleToggleComplete}
                    className={cn(
                    "h-9 w-9 rounded-full transition-all",
                    habit.isCompletedToday ? "bg-primary hover:bg-primary/90" : ""
                    )}
                    aria-label={`Mark ${habit.name} as ${habit.isCompletedToday ? 'incomplete' : 'complete'}`}
                >
                    <Check className="h-5 w-5" />
                </Button>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 ml-2">
                            <Edit className="h-4 w-4" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-40 p-0">
                        <Command>
                            <CommandGroup>
                                <CommandItem onSelect={() => setIsEditing(true)}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    <span>Edit</span>
                                </CommandItem>
                                <CommandItem onSelect={() => onDelete(habit.id)} className="text-destructive focus:text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    <span>Delete</span>
                                </CommandItem>
                            </CommandGroup>
                        </Command>
                    </PopoverContent>
                </Popover>
            </>
        )}
      </div>
    </div>
  );
}
