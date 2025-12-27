
'use client';

import React, { useState, useTransition } from 'react';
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
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { personalizedHabitSuggestions } from '@/ai/flows/personalized-habit-suggestions';
import { habits as initialHabits } from '@/lib/data';
import { Loader2, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface AiSuggestionsDialogProps {
  children: React.ReactNode;
}

export default function AiSuggestionsDialog({ children }: AiSuggestionsDialogProps) {
  const [open, setOpen] = useState(false);
  const [goals, setGoals] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const getSuggestions = () => {
    startTransition(async () => {
      setSuggestions([]);
      const existingHabits = initialHabits.map(h => h.name);
      const result = await personalizedHabitSuggestions({
        existingHabits,
        goals,
      });
      setSuggestions(result.suggestions);
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary"/>
            AI Habit Suggestions
          </DialogTitle>
          <DialogDescription>
            Tell our AI your goals, and we'll suggest some habits to help you get there.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <Label htmlFor="goals">Your Goals</Label>
            <Textarea
              id="goals"
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="e.g., I want to be healthier and learn to code."
              className="mt-1"
            />
          </div>
          {isPending && (
             <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
          )}
          {suggestions.length > 0 && (
            <Alert>
                <AlertTitle className="font-headline">Here are some suggestions!</AlertTitle>
                <AlertDescription>
                    <ul className="mt-2 list-disc space-y-1 pl-4">
                        {suggestions.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </AlertDescription>
            </Alert>
          )}
        </div>
        <DialogFooter>
          <Button onClick={getSuggestions} disabled={isPending || !goals}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate Suggestions
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
