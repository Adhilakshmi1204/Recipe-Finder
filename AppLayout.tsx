import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { Home, Flame, Bookmark, User, Settings, Salad, Menu } from "lucide-react";
import React from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function AppLayout() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-[#f7f8fb] text-slate-800">
      <Topbar />
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 pt-6">
        <aside className="hidden md:block">
          <Sidebar />
        </aside>
        <main className="pb-12">
          <Outlet />
        </main>
      </div>
      {/* mobile sidebar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden">
        <MobileNav />
      </div>
    </div>
  );
}

function Topbar() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button className="md:hidden" variant="secondary" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <div className="mt-8">
                <Sidebar />
              </div>
            </SheetContent>
          </Sheet>
          <Salad className="text-primary" />
          <Link to="/" className="font-semibold text-lg">Recipe Finder</Link>
        </div>
        <div className="hidden md:flex items-center text-sm text-slate-500">Welcome back</div>
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user?.avatarUrl} alt={user?.name} />
            <AvatarFallback>{user?.name?.charAt(0) ?? "U"}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}

function Sidebar() {
  return (
    <nav className="bg-white rounded-2xl p-4 border">
      <div className="text-slate-900 font-semibold mb-4 flex items-center gap-2">
        <Salad className="text-primary" /> Recipe Finder
      </div>
      <p className="uppercase text-xs text-slate-400 mb-2">Browse</p>
      <ul className="space-y-1 mb-4">
        <SidebarLink to="/" icon={<Home className="h-4 w-4" />}>Home</SidebarLink>
        <SidebarLink to="/trending" icon={<Flame className="h-4 w-4" />}>Trending</SidebarLink>
        <SidebarLink to="/saved" icon={<Bookmark className="h-4 w-4" />}>Saved</SidebarLink>
      </ul>
      <p className="uppercase text-xs text-slate-400 mb-2">Account</p>
      <ul className="space-y-1">
        <SidebarLink to="/profile" icon={<User className="h-4 w-4" />}>Profile</SidebarLink>
        <SidebarLink to="/settings" icon={<Settings className="h-4 w-4" />}>Settings</SidebarLink>
      </ul>
    </nav>
  );
}

function SidebarLink({ to, icon, children }: { to: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li>
      <NavLink
        to={to}
        end
        className={({ isActive }) =>
          cn(
            "flex items-center gap-3 px-3 py-2 rounded-xl text-sm",
            isActive ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-50"
          )
        }
      >
        <span className="shrink-0">{icon}</span>
        <span>{children}</span>
      </NavLink>
    </li>
  );
}

function MobileNav() {
  const items = [
    { to: "/", icon: <Home className="h-5 w-5" /> },
    { to: "/trending", icon: <Flame className="h-5 w-5" /> },
    { to: "/saved", icon: <Bookmark className="h-5 w-5" /> },
    { to: "/profile", icon: <User className="h-5 w-5" /> },
  ];
  return (
    <div className="bg-white border shadow-lg rounded-full px-4 py-2 flex items-center gap-6">
      {items.map((i) => (
        <NavLink key={i.to} to={i.to} className={({ isActive }) => cn(isActive ? "text-primary" : "text-slate-500")}>{i.icon}</NavLink>
      ))}
    </div>
  );
}
