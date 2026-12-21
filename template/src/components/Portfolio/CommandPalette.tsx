import { useEffect } from "react";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  Camera,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Package,
  Sparkles,
  Sun,
  User,
  Wrench,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { contact, projects } from "@/data/portfolioData";
import { scrollToHash } from "@/components/site/chrome";

const sections = [
  { href: "#top", label: "Home", icon: Home },
  { href: "#about", label: "About", icon: User },
  { href: "#work", label: "Work", icon: Briefcase },
  { href: "#projects", label: "Projects", icon: FolderGit2 },
  { href: "#products", label: "Products", icon: Package },
  { href: "#skills", label: "Skills", icon: Wrench },
  { href: "#moments", label: "Moments", icon: Camera },
  { href: "#awards", label: "Awards & certifications", icon: Sparkles },
  { href: "#contact", label: "Contact", icon: Mail },
];

const links = [
  { label: "GitHub", url: contact.github },
  { label: "LinkedIn", url: contact.linkedin },
  { label: "Instagram", url: contact.instagram },
];

export const CommandPalette = ({ open, setOpen }: { open: boolean; setOpen: (v: boolean | ((p: boolean) => boolean)) => void }) => {
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [setOpen]);

  const run = (fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 60);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search sections, projects, links…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {sections.map((s) => (
            <CommandItem key={s.href} onSelect={() => run(() => scrollToHash(s.href))} className="cursor-pointer">
              <s.icon className="mr-2 h-4 w-4" />
              {s.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() => run(() => setTheme(resolvedTheme === "light" ? "dark" : "light"))}
            className="cursor-pointer"
          >
            {resolvedTheme === "light" ? <Moon className="mr-2 h-4 w-4" /> : <Sun className="mr-2 h-4 w-4" />}
            Switch to {resolvedTheme === "light" ? "dark" : "light"} theme
          </CommandItem>
          <CommandItem onSelect={() => run(() => window.open(contact.bookingUrl, "_blank"))} className="cursor-pointer">
            <Calendar className="mr-2 h-4 w-4" />
            Book a call
          </CommandItem>
          <CommandItem onSelect={() => run(() => (window.location.href = `mailto:${contact.email}`))} className="cursor-pointer">
            <Mail className="mr-2 h-4 w-4" />
            Email {contact.email}
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Projects">
          {projects
            .filter((p) => p.url)
            .map((p) => (
              <CommandItem key={p.name} onSelect={() => run(() => window.open(p.url, "_blank"))} className="cursor-pointer">
                <FolderGit2 className="mr-2 h-4 w-4" />
                {p.name}
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-50" />
              </CommandItem>
            ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Elsewhere">
          {links.map((l) => (
            <CommandItem key={l.label} onSelect={() => run(() => window.open(l.url, "_blank"))} className="cursor-pointer">
              <ArrowUpRight className="mr-2 h-4 w-4" />
              {l.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};
