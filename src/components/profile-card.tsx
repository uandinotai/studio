import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { User } from '@/lib/types';
import { Badge } from './ui/badge';
import Image from 'next/image';
import { BadgeCheck, Heart, MapPin, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { currentUser } from '@/lib/data';

export function ProfileCard({ user }: { user: User }) {
  // Simulate some images being explicit and needing premium to view
  const isExplicit = !user.isPremium && user.id === '3';
  const canView = currentUser.isPremium;

  return (
    <Card className="overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <div className="relative aspect-[3/4]">
          <Image
            src={user.profilePictures[0]}
            alt={user.name}
            fill
            className={cn(
              'object-cover transition-all duration-300 group-hover:scale-105',
              isExplicit && !canView && 'blur-2xl'
            )}
            data-ai-hint="person portrait"
          />
          {isExplicit && !canView && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4 text-center">
                <p className="text-white font-semibold">Image blurred</p>
                <p className="text-white/80 text-sm mb-2">Upgrade to Premium to see</p>
                <Button size="sm" variant="secondary">Get Premium</Button>
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-bold truncate">{user.name}, {user.age}</h3>
              {user.isVerified && (
                <BadgeCheck className="h-6 w-6 text-primary fill-white" />
              )}
            </div>
            <div className="flex items-center gap-1.5 text-sm opacity-80">
              <MapPin className="h-4 w-4" />
              <span>{user.location}</span>
            </div>
          </div>
          {user.isPremium && (
            <Badge
              variant="default"
              className="absolute top-3 right-3 bg-gradient-to-br from-primary to-accent border-none text-primary-foreground"
            >
              Premium
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <p className="text-muted-foreground text-sm line-clamp-3">
          {user.bio}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {user.interests.slice(0, 3).map((interest) => (
            <Badge key={interest} variant="secondary">
              {interest}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-3">
        <Button variant="outline" size="icon" className="h-14 w-14 rounded-full border-2 border-red-500/50 text-red-500 hover:bg-red-500/10 hover:text-red-500">
          <X className="h-8 w-8" />
        </Button>
        <Button size="icon" className="h-16 w-16 rounded-full bg-gradient-to-br from-green-400 to-teal-500 text-white shadow-lg hover:scale-105 transition-transform">
          <Heart className="h-8 w-8 fill-white" />
        </Button>
      </CardFooter>
    </Card>
  );
}
