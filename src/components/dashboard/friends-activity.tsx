import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { friends } from '@/lib/data';

export default function FriendsActivity() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Friend Zone</CardTitle>
        <CardDescription>See what your friends are up to.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {friends.map((friend) => (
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
    </Card>
  );
}
