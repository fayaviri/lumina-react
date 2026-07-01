import type { PrimeReactPTOptions } from "primereact/api";
import type { AvatarPassThroughMethodOptions } from "primereact/avatar";
import type { BadgePassThroughMethodOptions } from "primereact/badge";
import type { ButtonPassThroughMethodOptions } from "primereact/button";
import type { DropdownPassThroughMethodOptions } from "primereact/dropdown";
import type { PaginatorPassThroughMethodOptions } from "primereact/paginator";
import type { TagPassThroughMethodOptions } from "primereact/tag";

import { cn } from "@/lib/utils";

// Global passthrough config for PrimeReact in `unstyled` mode. Each entry
// styles every instance of that component using this app's own oklch tokens
// (see globals.css) instead of a prebuilt PrimeReact theme.

function buttonRoot(options: ButtonPassThroughMethodOptions) {
  const { props } = options;
  const iconOnly = !props.label && !!props.icon;

  const size =
    props.size === "small"
      ? iconOnly
        ? "size-8 p-0"
        : "h-8 px-3 text-xs"
      : props.size === "large"
        ? iconOnly
          ? "size-11 p-0"
          : "h-10 px-5 text-base"
        : iconOnly
          ? "size-9 p-0"
          : "h-9 px-4 text-sm";

  let variant: string;
  if (props.severity === "secondary") {
    variant = props.outlined
      ? "border border-input bg-background text-foreground hover:bg-accent"
      : props.text
        ? "text-foreground hover:bg-accent"
        : "bg-secondary text-secondary-foreground hover:bg-secondary/80";
  } else if (props.severity === "danger") {
    variant = props.text
      ? "text-destructive hover:bg-destructive/10"
      : props.outlined
        ? "border border-destructive text-destructive hover:bg-destructive/10"
        : "bg-destructive text-white hover:bg-destructive/90";
  } else if (props.severity === "success") {
    variant = props.outlined
      ? "border border-emerald-600 text-emerald-700 hover:bg-emerald-50"
      : "bg-emerald-600 text-white hover:bg-emerald-700";
  } else {
    variant = props.text
      ? "text-primary hover:bg-primary/10"
      : props.outlined
        ? "border border-primary text-primary hover:bg-primary/10"
        : "bg-primary text-primary-foreground hover:bg-primary/90";
  }

  return {
    className: cn(
      "inline-flex items-center justify-center gap-2 font-medium transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      "disabled:pointer-events-none disabled:opacity-50",
      props.rounded ? "rounded-full" : "rounded-md",
      size,
      variant,
    ),
  };
}

function avatarRoot(options: AvatarPassThroughMethodOptions) {
  const { props } = options;
  const size =
    props.size === "xlarge"
      ? "size-16 text-2xl"
      : props.size === "large"
        ? "size-12 text-lg"
        : "size-8 text-xs";

  return {
    className: cn(
      "inline-flex shrink-0 items-center justify-center bg-muted font-medium text-muted-foreground",
      props.shape === "circle" ? "rounded-full" : "rounded-md",
      size,
    ),
  };
}

function badgeRoot(options: BadgePassThroughMethodOptions) {
  const { props } = options;
  const variant =
    props.severity === "success"
      ? "bg-emerald-600 text-white"
      : props.severity === "danger"
        ? "bg-destructive text-white"
        : "bg-secondary text-secondary-foreground";

  return {
    className: cn(
      "inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums",
      variant,
    ),
  };
}

function tagRoot(options: TagPassThroughMethodOptions) {
  const { props } = options;
  const variant =
    props.severity === "success"
      ? "bg-emerald-600 text-white"
      : props.severity === "secondary"
        ? "bg-secondary text-secondary-foreground"
        : props.severity === "danger"
          ? "bg-destructive text-white"
          : "bg-primary text-primary-foreground";

  return {
    className: cn(
      "inline-flex w-fit items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium",
      variant,
    ),
  };
}

function dropdownItem(options: DropdownPassThroughMethodOptions) {
  return {
    className: cn(
      "relative flex cursor-pointer scroll-my-1 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none",
      options.context?.selected
        ? "bg-accent text-accent-foreground"
        : "hover:bg-accent hover:text-accent-foreground",
    ),
  };
}

function paginatorPageButton(options: PaginatorPassThroughMethodOptions) {
  return {
    className: cn(
      "inline-flex size-8 items-center justify-center rounded-md text-sm",
      options.context?.active
        ? "bg-primary text-primary-foreground"
        : "text-foreground hover:bg-accent",
    ),
  };
}

function paginatorNavButton() {
  return {
    className:
      "inline-flex size-8 items-center justify-center rounded-md text-foreground hover:bg-accent disabled:pointer-events-none disabled:opacity-40",
  };
}

export const primePassthrough: PrimeReactPTOptions = {
  button: {
    root: buttonRoot,
    label: { className: "truncate" },
    icon: { className: "shrink-0 text-[0.9em]" },
  },
  inputtext: {
    root: {
      className: cn(
        "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm",
        "transition-colors placeholder:text-muted-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:cursor-not-allowed disabled:opacity-50",
      ),
    },
  },
  avatar: {
    root: avatarRoot,
    label: { className: "leading-none" },
  },
  badge: {
    root: badgeRoot,
  },
  tag: {
    root: tagRoot,
    icon: { className: "text-[0.9em]" },
  },
  breadcrumb: {
    root: { className: "flex items-center text-sm" },
    menu: { className: "flex list-none items-center gap-1.5 m-0 p-0" },
    menuitem: { className: "flex items-center" },
    action: {
      className:
        "text-muted-foreground transition-colors hover:text-foreground no-underline",
    },
    separator: { className: "flex items-center text-muted-foreground" },
    separatorIcon: { className: "text-xs" },
  },
  dropdown: {
    root: {
      className: cn(
        "relative flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-1 text-sm",
        "focus-within:outline-none focus-within:ring-2 focus-within:ring-ring",
      ),
    },
    input: {
      className: "flex-1 cursor-pointer truncate bg-transparent outline-none",
    },
    trigger: { className: "flex items-center justify-center text-muted-foreground" },
    panel: {
      className:
        "absolute z-50 mt-1 min-w-40 overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md",
    },
    wrapper: { className: "max-h-60 overflow-auto p-1" },
    list: { className: "m-0 list-none p-0" },
    item: dropdownItem,
    emptyMessage: { className: "px-2 py-1.5 text-sm text-muted-foreground" },
  },
  menu: {
    root: {
      className:
        "absolute z-50 mt-1 min-w-48 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md",
    },
    menu: { className: "m-0 flex list-none flex-col gap-0.5 p-0" },
    action: {
      className:
        "flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground no-underline",
    },
    icon: { className: "text-sm text-muted-foreground" },
    separator: { className: "my-1 h-px bg-border" },
  },
  dialog: {
    mask: {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
    },
    root: {
      className:
        "flex max-h-[90vh] w-full max-w-md flex-col rounded-lg border bg-background shadow-lg",
    },
    header: {
      className: "flex items-center justify-between gap-4 p-6 pb-4",
    },
    headerTitle: { className: "text-lg font-semibold" },
    closeButton: {
      className:
        "flex size-6 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground",
    },
    content: { className: "overflow-auto p-6 pt-0" },
    footer: { className: "flex justify-end gap-2 p-6 pt-0" },
  },
  confirmdialog: {
    root: {
      className: "flex w-full max-w-sm flex-col rounded-lg border bg-background shadow-lg",
    },
    header: { className: "flex items-center gap-3 p-6 pb-2" },
    icon: { className: "text-xl text-amber-500" },
    content: { className: "px-6 pb-2 text-sm text-foreground" },
    message: { className: "text-sm" },
    footer: { className: "flex justify-end gap-2 p-6 pt-4" },
    rejectButton: {
      className: "border-input! bg-background! text-foreground! hover:bg-accent!",
    },
    acceptButton: {
      className: "bg-destructive! text-white! hover:bg-destructive/90!",
    },
  },
  datatable: {
    wrapper: { className: "overflow-auto" },
    table: { className: "w-full border-collapse text-sm" },
    thead: { className: "bg-muted/50" },
    headerRow: { className: "" },
    tbody: { className: "" },
    bodyRow: { className: "border-b last:border-b-0 hover:bg-muted/50" },
  },
  column: {
    headerCell: {
      className: "h-10 px-3 text-left align-middle font-medium text-muted-foreground",
    },
    bodyCell: { className: "px-3 py-2 align-middle" },
  },
  paginator: {
    root: { className: "flex items-center justify-center gap-1 p-3" },
    firstPageButton: paginatorNavButton,
    prevPageButton: paginatorNavButton,
    nextPageButton: paginatorNavButton,
    lastPageButton: paginatorNavButton,
    pages: { className: "flex items-center gap-1" },
    pageButton: paginatorPageButton,
  },
  toast: {
    root: { className: "z-50 flex w-96 max-w-[calc(100vw-2rem)] flex-col gap-2" },
    message: {
      className:
        "flex items-start gap-3 rounded-md border bg-popover p-4 text-popover-foreground shadow-md",
    },
    content: { className: "flex flex-1 items-start gap-3" },
    icon: { className: "mt-0.5 shrink-0 text-lg" },
    text: { className: "flex-1" },
    summary: { className: "block text-sm font-medium" },
    detail: { className: "mt-1 block text-sm text-muted-foreground" },
    closeButton: {
      className: "shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent",
    },
  },
  sidebar: {
    mask: { className: "fixed inset-0 z-40 bg-black/50" },
    root: { className: "fixed inset-y-0 z-50 flex flex-col shadow-lg" },
    header: { className: "flex items-center justify-end p-2" },
    closeButton: {
      className: "rounded-md p-1 text-muted-foreground hover:bg-accent",
    },
    content: { className: "flex-1 overflow-auto" },
  },
};
