'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HabitTraceLogo } from "@/components/icons/logo";
import { ChromeIcon } from "lucide-react";
import Link from "next/link";
import { useAuth, initiateAnonymousSignIn } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push('/');
    } catch (error) {
      console.error("Error signing in with Google: ", error);
    }
  };

  const handleGuestSignIn = () => {
    initiateAnonymousSignIn(auth);
    router.push('/');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 flex items-center gap-4 text-2xl font-bold text-foreground">
        <HabitTraceLogo className="h-10 w-10" />
        <h1 className="font-headline text-3xl">Habit Trace</h1>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
          <CardDescription>Choose your login method to continue</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
            <ChromeIcon className="mr-2 h-5 w-5" />
            Continue with Google
          </Button>
          <div className="mt-4 text-center text-sm">
            <Button variant="link" onClick={handleGuestSignIn}>
              Continue as guest
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
