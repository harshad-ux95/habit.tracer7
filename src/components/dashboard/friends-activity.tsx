import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { friends } from '@/lib/data';
import { Button } from '../ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FriendsActivity() {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Friend Zone</CardTitle>
        <CardDescription>See what your friends are up to.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-4">
          {friends.slice(0, 3).map((friend) => (
            <div key={friend.id} className="flex items-center gap-4">
              <Avatar className="h-10 w-10 border-2 border-primary/50">
                <AvatarImage src={friend.avatarUrl} alt={friend.name} data-ai-hint="person portrait" />
                <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{friend.name}</p>
                <p className="text-sm text-muted-foreground">
                  {friend.mutualHabits} mutual habits
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <div className="p-6 pt-0">
        <Link href="/friends">
          <Button variant="outline" className="w-full">
            View All Friends <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
