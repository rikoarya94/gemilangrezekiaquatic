"use client"

import { type ComponentProps } from "react"
import Link from "next/link"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import {LayoutDashboardIcon, ListIcon, Settings2Icon, FileTextIcon, UsersIcon, ShoppingBagIcon } from "lucide-react"
import { Logo } from "@/components/logo"
import { useSession } from "next-auth/react"

function SidebarLogo() {
  const { state } = useSidebar()
  return <Logo size="sm" label="Acme Inc." withText={false} iconOnly={state === "collapsed"} />
}

const data = {
  navMain: [
    {
      title: "Platform",
      items: [
        {
          title: "Dashboard",
          url: "/dashboard",
          icon: <LayoutDashboardIcon />,
        },
        {
          title: "Add Menu",
          url: "#",
          icon: <ListIcon />,
        },
      ],
    },
    {
      title: "Overview",
      items: [
        {
          title: "Article",
          url: "/dashboard/articles",
          icon: <FileTextIcon />,
        },
        {
          title: "Users",
          url: "/dashboard/users",
          icon: <UsersIcon />,
        },
        {
          title: "Orders",
          url: "/dashboard/orders",
          icon: <ShoppingBagIcon />,
        },
        {
          title: "Breeders",
          url: "/dashboard/breeders",
          icon: <ShoppingBagIcon />,
        },
        {
          title: "Bloodlines",
          url: "/dashboard/bloodlines",
          icon: <ListIcon />,
        },
        {
          title: "Products",
          url: "/dashboard/products",
          icon: <ShoppingBagIcon />,
        },
        {
          title: "Fishes",
          url: "/dashboard/fishes",
          icon: <ListIcon />,
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: <Settings2Icon />,
    },
    {
      title: "Add Menu",
      url: "#",
      icon: <ListIcon />,
    },
  ],
  documents: [],
}

export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  const { data: session } = useSession()
  
  const user = {
    name: session?.user?.name || "User",
    email: session?.user?.email || "",
    avatar: session?.user?.image || "",
  }

  return (
    <Sidebar 
      collapsible="icon" 
      {...props}
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={
                <Link href="/dashboard">
                  <SidebarLogo />
                </Link>
              }
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain groups={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
