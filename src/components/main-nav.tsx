
'use client';

import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Flame,
  Gem,
  Heart,
  MessageSquare,
  Newspaper,
  User as UserIcon,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { User } from '@/lib/types';
import { Logo } from './icons';
import { GeminiMascot } from './gemini-mascot';

const menuItems = [
  { href: '/browse', label: 'Browse', icon: Flame },
  { href: '/feed', label: 'Feed', icon: Newspaper },
  { href: '/matches', label: 'Matches', icon: MessageSquare },
  { href: '/premium', label: 'Get Premium', icon: Gem },
  { href: '/profile', label: 'My Profile', icon: UserIcon },
];

export function MainNav({ user }: { user: User }) {
  const pathname = usePathname();
  const { state } = useSidebar();

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{
                  children: item.label,
                  className: 'bg-primary text-primary-foreground',
                }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="gap-4">
        <GeminiMascot />
        <Link href="/profile">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-sidebar-accent cursor-pointer transition-colors">
            <Avatar className="h-10 w-10 border-2 border-primary">
              <AvatarImage src={user.profilePictures[0]} alt={user.name} data-ai-hint="person" />
              <AvatarFallback>
                {user.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
            {state === 'expanded' && (
              <div className="overflow-hidden">
                <p className="font-semibold truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.location}
                </p>
              </div>
            )}
          </div>
        </Link>
      </SidebarFooter>
    </>
  );
}
