'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { friends as initialFriends } from '@/lib/data';
import AppLayout from '@/components/layout/app-layout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { UserPlus, UserX } from 'lucide-react';
import {
  BronzeRankIcon,
  GoldRankIcon,
  MasterRankIcon,
  SilverRankIcon,
} from '@/components/icons/rank-icons';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const rankIcons = {
  Bronze: BronzeRankIcon,
  Silver: SilverRankIcon,
  Gold: GoldRankIcon,
  Master: MasterRankIcon,
};

export default function FriendsPage() {
  const [friends, setFriends] = React.useState(initialFriends);

  const handleRemoveFriend = (friendId: string) => {
    setFriends(friends.filter(friend => friend.id !== friendId));
  };

  return (
    <AppLayout>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold font-headline mb-6">Friend Zone</h1>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Add a Friend</CardTitle>
            <CardDescription>
              Search for your friends by their name and send them a friend
              request.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input type="text" placeholder="Friend's Name" />
              <Button type="submit">
                <UserPlus className="mr-2 h-4 w-4" /> Send Request
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Friends</CardTitle>
            <CardDescription>See what your friends are up to.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {friends.map(friend => {
                const RankIcon = rankIcons[friend.rank];
                return (
                  <div key={friend.id} className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border-2 border-primary/50">
                      <AvatarImage
                        src={friend.avatarUrl}
                        alt={friend.name}
                        data-ai-hint="person portrait"
                      />
                      <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <p className="font-medium">{friend.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {friend.mutualHabits} mutual habits
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <RankIcon className="h-5 w-5" />
                      <span>{friend.rank}</span>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-destructive h-8 w-8">
                          <UserX className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently remove {friend.name} from your friends list.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleRemoveFriend(friend.id)}
                            className="bg-destructive hover:bg-destructive/90"
                          >
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
