import { Bell, Search } from "lucide-react";
import { Avatar } from "primereact/avatar";
import { BreadCrumb } from "primereact/breadcrumb";
import { InputText } from "primereact/inputtext";
import type { MenuItem } from "primereact/menuitem";

import { SidebarTrigger } from "@/components/layout/sidebar";
import { ThemeColorPicker } from "@/components/theme-color-picker";
import { ThemeToggle } from "@/components/theme-toggle";

type Crumb = {
  label: string;
  href?: string;
};

export function AppTopbar({ crumbs }: { crumbs: Crumb[] }) {
  const model: MenuItem[] = crumbs.map((crumb) => ({
    label: crumb.label,
    url: crumb.href,
  }));

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4 md:px-8">
      <SidebarTrigger className="-ml-1" />
      <div className="mr-2 h-4 w-px bg-border" />
      <BreadCrumb model={model} className="border-none bg-transparent p-0" />

      <div className="ml-auto flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <InputText
            placeholder="Buscar..."
            className="p-inputtext-sm w-56 pl-8"
          />
        </div>
        <button
          type="button"
          className="relative flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Bell className="size-4" />
        </button>
        <ThemeToggle />
        <ThemeColorPicker />
        <Avatar label="PE" shape="circle" />
      </div>
    </header>
  );
}
