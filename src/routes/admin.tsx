import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  Bike,
  Calendar,
  Flame,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Mountain,
  Users,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const items: {
  to:
    | "/admin"
    | "/admin/reservas"
    | "/admin/operaciones"
    | "/admin/motos"
    | "/admin/clases"
    | "/admin/clientes"
    | "/admin/experiencias";
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
}[] = [
  { to: "/admin", label: "Resumen", icon: LayoutDashboard, exact: true },
  { to: "/admin/reservas", label: "Reservas", icon: Calendar },
  { to: "/admin/operaciones", label: "Operaciones", icon: Activity },
  { to: "/admin/motos", label: "Motos", icon: Bike },
  { to: "/admin/clases", label: "Clases", icon: GraduationCap },
  { to: "/admin/experiencias", label: "Experiencias", icon: Mountain },
  { to: "/admin/clientes", label: "Clientes", icon: Users },
];

export default function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { profile, user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const displayName =
    [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") ||
    "Administrador";

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const navigation = (mobile = false) => (
    <>
      <nav className="space-y-1 p-3">
        {mobile && (
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="mb-2 flex min-h-11 items-center gap-3 rounded-lg border border-border px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Home className="h-4 w-4 shrink-0 text-primary" />
            <span>Ir al inicio</span>
          </Link>
        )}

        {items.map((item) => {
          const active = item.exact
            ? pathname === item.to
            : pathname === item.to || pathname.startsWith(`${item.to}/`);

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => mobile && setMobileOpen(false)}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-primary/15 font-medium text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-border p-3">
        <div className="px-3 pb-3 text-xs text-muted-foreground">
          <div className="truncate font-medium text-foreground">{displayName}</div>
          <div className="truncate">{user?.email}</div>
        </div>

        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Cerrar sesión
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-border bg-sidebar lg:flex">
        <div className="border-b border-border p-5">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-gradient-orange">
              <Flame className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="font-display text-lg">
              MOTO<span className="text-primary">ADMIN</span>
            </span>
          </Link>
        </div>
        {navigation()}
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-md sm:px-6 lg:hidden">
          <Link to="/admin" className="flex min-w-0 items-center gap-2">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-gradient-orange">
              <Flame className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="truncate font-display text-lg">
              MOTO<span className="text-primary">ADMIN</span>
            </span>
          </Link>

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Abrir menú administrativo"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </header>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent
            side="left"
            className="flex w-[min(88vw,320px)] flex-col p-0"
          >
            <SheetHeader className="border-b border-border p-5 pr-14 text-left">
              <SheetTitle className="flex items-center gap-2 font-display text-lg">
                <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-orange">
                  <Flame className="h-4 w-4 text-primary-foreground" />
                </span>
                MOTO<span className="text-primary">ADMIN</span>
              </SheetTitle>
            </SheetHeader>
            {navigation(true)}
          </SheetContent>
        </Sheet>

        <main className="min-w-0 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
