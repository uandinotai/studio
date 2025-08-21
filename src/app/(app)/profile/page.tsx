import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { currentUser } from '@/lib/data';
import { BadgeCheck, Edit, MapPin, Cake } from 'lucide-react';
import Image from 'next/image';

export default function ProfilePage() {
  const user = currentUser;

  return (
    <div className="h-full overflow-y-auto">
      <div className="relative h-64 md:h-80 w-full">
        <Image
          src={user.profilePictures[0]}
          alt={user.name}
          fill
          className="object-cover object-center"
          data-ai-hint="person portrait"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <div className="p-4 md:p-6 max-w-5xl mx-auto -mt-24 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-4">
          <Avatar className="h-32 w-32 md:h-40 md:w-40 border-4 border-background shadow-lg">
            <AvatarImage src={user.profilePictures[0]} alt={user.name} data-ai-hint="person" />
            <AvatarFallback className="text-4xl">
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <h1 className="text-3xl md:text-4xl font-bold font-headline">
                {user.name}
              </h1>
              {user.isVerified && <BadgeCheck className="h-7 w-7 text-primary" />}
              {user.isPremium && (
                 <Badge variant="default" className="bg-gradient-to-br from-primary to-accent border-none text-primary-foreground">
                    Premium
                </Badge>
              )}
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4 text-muted-foreground mt-1">
                <div className="flex items-center gap-1.5"><Cake className="h-4 w-4" /> {user.age} years old</div>
                <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {user.location}</div>
            </div>
          </div>
          <Button>
            <Edit className="mr-2 h-4 w-4" />
            Edit Profile
          </Button>
        </div>

        <Card className="mt-6">
            <CardContent className="p-6">
                <h2 className="font-semibold text-lg mb-2">About Me</h2>
                <p className="text-muted-foreground whitespace-pre-line">{user.bio}</p>

                <h2 className="font-semibold text-lg mt-6 mb-2">Interests</h2>
                <div className="flex flex-wrap gap-2">
                    {user.interests.map(interest => (
                        <Badge key={interest} variant="secondary" className="text-base px-3 py-1">{interest}</Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
        
        <div className="mt-6">
            <h2 className="font-semibold text-lg mb-2">My Photos</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {user.profilePictures.map((pic, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden group shadow-md">
                        <Image src={pic} alt={`${user.name}'s photo ${index+1}`} fill className="object-cover transition-transform duration-300 group-hover:scale-110" data-ai-hint="person lifestyle" />
                    </div>
                ))}
                <div className="flex items-center justify-center aspect-square rounded-lg border-2 border-dashed border-muted-foreground/50 text-muted-foreground hover:bg-muted hover:border-primary hover:text-primary transition-colors cursor-pointer">
                    <div className="text-center">
                        <p className="text-4xl">+</p>
                        <p>Add Photo</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
