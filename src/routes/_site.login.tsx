import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { images } from "@/lib/mock-data";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin, loading: authLoading, refreshProfile } = useAuth();
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) navigate(isAdmin ? "/admin" : "/mi-cuenta", { replace: true });
  }, [authLoading, user, isAdmin, navigate]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.session) {
      setLoading(false);
      toast.error(error?.message ?? "No se pudo iniciar sesión");
      return;
    }

    const profile = await refreshProfile(data.session);
    setLoading(false);

    if (!profile) {
      toast.error("La sesión inició, pero no se pudo cargar tu perfil.");
      return;
    }

    toast.success(`Bienvenido${profile.first_name ? `, ${profile.first_name}` : ""}`);
    const requested = (location.state as { from?: string } | null)?.from;
    navigate(requested || (profile.role === "admin" ? "/admin" : "/mi-cuenta"), { replace: true });
  };

  return (
    <section className="min-h-[calc(100vh-5rem)] grid lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src={images.hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 h-full flex flex-col justify-end p-12 text-white">
          <Flame className="h-10 w-10 text-primary mb-4" />
          <h2 className="text-hero text-4xl">Bienvenido de vuelta</h2>
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md">
          <h1 className="text-hero text-4xl mb-8">Iniciar sesión</h1>
          <div className="space-y-4">
            <div>
              <Label>Correo</Label>
              <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <Label>Contraseña</Label>
              <div className="relative mt-1.5">
                <Input type={show ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2" aria-label="Mostrar contraseña">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
          <Button disabled={loading} type="submit" variant="hero" size="lg" className="w-full mt-6">
            {loading ? "Validando perfil..." : "Iniciar sesión"}
          </Button>
          <p className="text-sm text-center mt-4 text-muted-foreground">
            ¿No tienes cuenta? <Link to="/registro" className="text-primary">Crear cuenta</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
