"use client";

import * as React from "react";
import {
  AlertTriangle,
  Boxes,
  CalendarDays,
  ChevronsUpDown,
  FileBarChart,
  LayoutDashboard,
  Mail,
  TrendingUp,
  Users2,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar } from "primereact/avatar";
import { Badge } from "primereact/badge";
import { Menu } from "primereact/menu";
import type { MenuItem } from "primereact/menuitem";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/layout/sidebar";

const navMain = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Reportes", url: "#", icon: FileBarChart, badge: 8 },
  { title: "Clientes", url: "/clientes", icon: Users2 },
  { title: "Mensajes", url: "#", icon: Mail, badge: 2 },
  { title: "Calendario", url: "#", icon: CalendarDays },
];

const navModules = [
  {
    title: "Ventas",
    url: "#",
    icon: TrendingUp,
    iconClass: "bg-violet-100 text-violet-600",
  },
  {
    title: "Inventario",
    url: "#",
    icon: Boxes,
    iconClass: "bg-rose-100 text-rose-600",
  },
  {
    title: "Finanzas",
    url: "#",
    icon: Wallet,
    iconClass: "bg-emerald-100 text-emerald-600",
  },
];

const currentUser = {
  name: "Philip Elyo",
  email: "philip.elyo@gmail.com",
};

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const userMenuRef = React.useRef<Menu>(null);

  const userMenuItems: MenuItem[] = [
    { label: "Mi cuenta", icon: "pi pi-user" },
    { label: "Configuración", icon: "pi pi-cog" },
    { separator: true },
    {
      label: "Cerrar sesión",
      icon: "pi pi-sign-out",
      command: () => router.push("/login"),
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <AlertTriangle className="size-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">Ojo de Tigre</span>
            <span className="truncate text-xs text-muted-foreground">
              Reportes
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Home</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    title={item.title}
                  >
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                  {item.badge ? (
                    <SidebarMenuBadge>
                      <Badge value={item.badge} severity="secondary" />
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Módulos</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navModules.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild title={item.title}>
                    <a href={item.url}>
                      <span
                        className={`flex size-5 items-center justify-center rounded ${item.iconClass}`}
                      >
                        <item.icon className="size-3" />
                      </span>
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="h-auto! py-2"
              onClick={(event: React.MouseEvent) =>
                userMenuRef.current?.toggle(event)
              }
            >
              <Avatar label="PE" shape="circle" />
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">
                  {currentUser.name}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {currentUser.email}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
            <Menu model={userMenuItems} popup ref={userMenuRef} />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
