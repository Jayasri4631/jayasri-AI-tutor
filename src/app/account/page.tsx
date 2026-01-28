'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useDoc } from '@/firebase/firestore/use-doc';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import type { AppUser } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AccountPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData, isLoading: isUserDataLoading } = useDoc<AppUser>(userDocRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '';
    return name.split(' ').map((n) => n[0]).join('');
  };

  if (isUserLoading || !user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center">
            <Card className="w-full max-w-lg">
                <CardHeader className="items-center text-center">
                    <Skeleton className="h-24 w-24 rounded-full" />
                    <Skeleton className="h-8 w-48 mt-4" />
                    <Skeleton className="h-4 w-64 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-6 w-full" />
                    </div>
                     <div className="space-y-1">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-6 w-full" />
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
       <div className="flex justify-center">
            <Card className="w-full max-w-lg">
                <CardHeader className="items-center text-center">
                    <Avatar className="h-24 w-24 text-3xl">
                        <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? ''} />
                        <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-3xl pt-4">{userData?.firstName} {userData?.lastName}</CardTitle>
                    <CardDescription>{userData?.email}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 text-center">
                     <div>
                        <h3 className="font-semibold text-lg">Profile Details</h3>
                        {isUserDataLoading ? (
                             <div className="space-y-2 mt-2">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-2/3" />
                            </div>
                        ) : userData ? (
                            <div className="text-muted-foreground mt-2">
                                <p>Name: {userData.firstName} {userData.lastName}</p>
                                <p>Email: {userData.email}</p>
                                <p>Role: {userData.isTutor ? 'Tutor' : 'Student'}</p>
                            </div>
                        ) : (
                            <p>Could not load user profile.</p>
                        )}
                    </div>
                    <Button asChild>
                        <Link href="/">Back to Home</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
