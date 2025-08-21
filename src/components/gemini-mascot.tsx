'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getJokeAction } from '@/lib/actions';
import { zodResolver } from '@hookform/resolvers/zod';
import { Gem, Loader2, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { currentUser } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { useSidebar } from './ui/sidebar';

const jokeSchema = z.object({
  topic: z
    .string()
    .min(2, { message: 'Cmon, give me a real topic!' })
    .max(50),
});

type ChatMessage = {
  by: 'user' | 'gemini';
  text: string;
};

export function GeminiMascot() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const { state: sidebarState } = useSidebar();

  const form = useForm<z.infer<typeof jokeSchema>>({
    resolver: zodResolver(jokeSchema),
    defaultValues: {
      topic: '',
    },
  });

  const onSubmit = (values: z.infer<typeof jokeSchema>) => {
    setMessages((prev) => [...prev, { by: 'user', text: values.topic }]);
    form.reset();

    startTransition(async () => {
      const result = await getJokeAction(values);
      if (result.error) {
        toast({
          title: 'Oh no!',
          description: result.error,
          variant: 'destructive',
        });
        setMessages((prev) => prev.slice(0, -1)); // remove user message on error
      } else if (result.joke) {
        setMessages((prev) => [...prev, { by: 'gemini', text: result.joke! }]);
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-center group"
        >
          <Gem className="group-hover:animate-pulse" />
          {sidebarState === 'expanded' && (
            <span className="ml-2">Ask Gemini a Joke</span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] grid-rows-[auto,1fr,auto]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Gem className="text-primary" />
            Gemini Mascot
          </DialogTitle>
          <DialogDescription>
            Feeling bored? Ask me for a joke about any topic!
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 h-80">
          <ScrollArea className="h-full pr-4">
            <div className="flex flex-col gap-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-start gap-3',
                    msg.by === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {msg.by === 'gemini' && (
                    <Avatar className="w-8 h-8 border-2 border-primary">
                      <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="robot mascot" />
                      <AvatarFallback>
                        <Gem />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-xs rounded-lg p-3 text-sm',
                      msg.by === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    {msg.text}
                  </div>

                  {msg.by === 'user' && (
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={currentUser.profilePictures[0]} data-ai-hint="person" />
                      <AvatarFallback>
                        {currentUser.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isPending && (
                <div className="flex items-start gap-3 justify-start">
                  <Avatar className="w-8 h-8 border-2 border-primary">
                    <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="robot mascot" />
                    <AvatarFallback>
                      <Gem />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-lg p-3">
                    <Loader2 className="animate-spin h-5 w-5" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
        <DialogFooter>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex w-full items-start gap-2"
            >
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input
                        placeholder="Tell me a joke about..."
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Sparkles />
                )}
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </Form>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
