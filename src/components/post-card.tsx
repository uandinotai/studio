import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Post } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle } from 'lucide-react';
import { BadgeCheck } from 'lucide-react';
import { Badge } from './ui/badge';

export function PostCard({ post }: { post: Post }) {
  const { author, content, timestamp, likes, comments } = post;
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-12 w-12">
            <AvatarImage src={author.profilePictures[0]} data-ai-hint="person" />
            <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
            <div className="flex items-center gap-2">
                <p className="font-semibold">{author.name}</p>
                {author.isVerified && <BadgeCheck className="h-5 w-5 text-primary" />}
                {author.isPremium && (
                    <Badge variant="default" className="bg-gradient-to-br from-primary to-accent border-none text-primary-foreground text-xs">
                        Premium
                    </Badge>
                )}
            </div>
            <p className="text-sm text-muted-foreground">
                {formatDistanceToNow(timestamp, { addSuffix: true })}
            </p>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-line">{content}</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex gap-4 text-muted-foreground">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <Heart className="h-5 w-5" /> {likes}
            </Button>
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" /> {comments}
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
