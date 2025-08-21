'use client';

import { useState, useTransition } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  MoreVertical,
  Send,
  Sparkles,
  ShieldAlert,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Match, User, Message } from '@/lib/types';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { getIcebreakerAction } from '@/lib/actions';
import { Popover, PopoverTrigger, PopoverContent } from './ui/popover';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';

interface ChatLayoutProps {
  matches: Match[];
  currentUser: User;
  defaultSelectedMatchId?: string;
}

export function ChatLayout({
  matches,
  currentUser,
  defaultSelectedMatchId,
}: ChatLayoutProps) {
  const [selectedMatch, setSelectedMatch] = useState<Match | undefined>(
    matches.find((m) => m.id === defaultSelectedMatchId)
  );
  const [messages, setMessages] = useState<Message[]>(
    selectedMatch?.messages || []
  );
  const [messageInput, setMessageInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSelectMatch = (match: Match) => {
    setSelectedMatch(match);
    setMessages(match.messages);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: 'currentUser',
      text: messageInput,
      timestamp: new Date(),
    };
    setMessages([...messages, newMessage]);
    setMessageInput('');
  };

  const handleGenerateIcebreaker = () => {
    if (!selectedMatch) return;
    startTransition(async () => {
      const result = await getIcebreakerAction({
        userProfile: JSON.stringify(currentUser),
        matchProfile: JSON.stringify(selectedMatch.user),
        shouldNudge: true,
      });

      if (result.error) {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      } else if (result.icebreaker) {
        setMessageInput(result.icebreaker);
      }
    });
  };

  const isContactInfo = (text: string) => {
    const phoneRegex = /(\d{3}[-.\s]?){2}\d{4}/;
    const emailRegex = /[\w.-]+@[\w.-]+\.\w{2,}/;
    return phoneRegex.test(text) || emailRegex.test(text);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] h-screen max-h-screen">
      <div className="flex flex-col border-r h-full">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold font-headline">Matches</h2>
        </div>
        <ScrollArea className="flex-1">
          {matches.map((match) => (
            <div
              key={match.id}
              className={cn(
                'flex items-center gap-3 p-3 cursor-pointer hover:bg-muted',
                selectedMatch?.id === match.id && 'bg-muted'
              )}
              onClick={() => handleSelectMatch(match)}
            >
              <Avatar className="h-12 w-12 border-2 border-primary/50">
                <AvatarImage src={match.user.profilePictures[0]} data-ai-hint="person" />
                <AvatarFallback>{match.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="font-semibold truncate">{match.user.name}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {match.lastMessage}
                </p>
              </div>
              {match.unreadCount > 0 && (
                <Badge className="bg-primary">{match.unreadCount}</Badge>
              )}
            </div>
          ))}
        </ScrollArea>
      </div>

      <div className="flex flex-col h-full">
        {selectedMatch ? (
          <>
            <div className="flex items-center justify-between p-3 border-b">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedMatch.user.profilePictures[0]} data-ai-hint="person" />
                  <AvatarFallback>
                    {selectedMatch.user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{selectedMatch.user.name}</p>
                  <p className="text-xs text-green-500">Online</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem className="text-red-500 focus:text-red-500 focus:bg-red-500/10">
                    <ShieldAlert className="mr-2 h-4 w-4" />
                    Block & Report
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <ScrollArea className="flex-1 p-4 bg-background/50">
              <div className="flex flex-col gap-4">
                {messages.map((message) => {
                  const isCurrentUser = message.senderId === 'currentUser';
                  const showBlurred =
                    !currentUser.isPremium && isContactInfo(message.text);

                  return (
                    <div
                      key={message.id}
                      className={cn(
                        'flex items-end gap-2',
                        isCurrentUser ? 'justify-end' : 'justify-start'
                      )}
                    >
                      {!isCurrentUser && (
                        <Avatar className="h-8 w-8">
                          <AvatarImage
                            src={selectedMatch.user.profilePictures[0]}
                          />
                          <AvatarFallback>
                            {selectedMatch.user.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          'max-w-md rounded-2xl p-3 text-sm relative',
                          isCurrentUser
                            ? 'bg-primary text-primary-foreground rounded-br-none'
                            : 'bg-muted rounded-bl-none',
                          showBlurred && 'blur-sm select-none'
                        )}
                      >
                        {message.text}
                        {showBlurred && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Button variant="secondary" size="sm">
                              Upgrade to View
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="p-3 border-t bg-background">
              <form
                onSubmit={handleSendMessage}
                className="flex items-center gap-2"
              >
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      type="button"
                      disabled={isPending}
                    >
                      {isPending ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <Sparkles className="text-primary" />
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80">
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium leading-none">
                          AI Icebreaker
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Let AI help you start the conversation.
                        </p>
                      </div>
                      <Button onClick={handleGenerateIcebreaker}>
                        {isPending ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        Generate
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>

                <Input
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={`Message ${selectedMatch.user.name}...`}
                  className="flex-1"
                />
                <Button type="submit" size="icon">
                  <Send />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <Card className="w-full max-w-sm text-center">
              <CardHeader>
                <CardTitle>Select a Match</CardTitle>
                <CardDescription>
                  Choose one of your matches to start chatting.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
