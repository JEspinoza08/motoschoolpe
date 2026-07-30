import { Navigate, useLocation } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

export default function ProtectedRoute({
  children,
  admin = false,
}: {
  children: React.ReactNode;
  admin?: boolean;
}) {
  const { user, profile, isAdmin, loading, profileError, refreshProfile } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Validando tu sesión...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (!profile || profileError) {
    return (
      <div className="min-h-screen grid place-items-center bg-background px-4">
        <div className="max-w-md rounded-xl border border-border bg-card p-6 text-center">
          <ShieldAlert className="mx-auto mb-4 h-10 w-10 text-primary" />
          <h1 className="font-display text-2xl">No pudimos cargar tu perfil</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Verifica las políticas RLS de la tabla profiles y vuelve a intentarlo.
          </p>
          {profileError && <p className="mt-3 text-xs text-destructive">{profileError}</p>}
          <Button className="mt-5" onClick={() => void refreshProfile()}>
            Reintentar
          </Button>
        </div>
      </div>
    );
  }

  if (admin && !isAdmin) {
    return <Navigate to="/mi-cuenta" replace />;
  }

  return <>{children}</>;
}
