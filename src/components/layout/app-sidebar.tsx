'use client';

import Link from 'next/link';
import { Home, Package, ShoppingBag, ShoppingCart, Users } from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import ActivityFeed from '../activity-feed';
import Logo from '../logo';

interface AppSidebarProps {
  isMobile?: boolean;
}

export default function AppSidebar({ isMobile = false }: AppSidebarProps) {
  const sidebarContent = (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="h-6 w-6" />
          <span className="text-lg font-headline font-semibold">
            Purchase Hub
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                <Home />
                Home
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/dashboard">
                <Package />
                My Products
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <ActivityFeed />
      </SidebarFooter>
    </>
  );

  if (isMobile) {
    return <nav className="flex h-full flex-col">{sidebarContent}</nav>;
  }

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      {sidebarContent}
    </Sidebar>
  );
}
