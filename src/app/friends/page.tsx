import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { friends } from '@/lib/data';
import AppLayout from '@/components/layout/app-layout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';

export default function FriendsPage() {
  return (
    <AppLayout>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold font-headline mb-6">Friend Zone</h1>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Add a Friend</CardTitle>
            <CardDescription>
              Search for your friends by their name and send them a friend request.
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
              {friends.map(friend => (
                <div key={friend.id} className="flex items-center gap-4">
                  <Avatar className="h-10 w-10 border-2 border-primary/50">
                    <AvatarImage
                      src={friend.avatarUrl}
                      alt={friend.name}
                      data-ai-hint="person portrait"
                    />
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
        </Card>
      </div>
    </AppLayout>
  );
}
