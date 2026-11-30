export type NavItem = { href: string; label: string };
export const navItems: NavItem[] = [
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/lab", label: "Experiments" },
  { href: "/publications", label: "Publications" },
  { href: "/about", label: "About" },
  { href: "/archive", label: "Archive" },
];
export const quickLinks = [
  {
    label: "Selected work",
    href: "/projects",
    note: "Research, systems and playful engineering.",
  },
  {
    label: "Publications",
    href: "/publications",
    note: "Permanent records and their boundaries.",
  },
  {
    label: "Archive",
    href: "/archive",
    note: "The longer history, with receipts.",
  },
  {
    label: "GitHub",
    href: "https://github.com/BoggersTheFish",
    note: "Public source repositories.",
    external: true,
  },
];
