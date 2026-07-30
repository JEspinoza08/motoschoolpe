import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export type Profile = {
  id: string;
  role: "admin" | "client";
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  document?: string | null;
};

type AuthValue = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  profileError: string | null;
  isAdmin: boolean;
  signOut: () => Promise<void>;
  refreshProfile: (sessionOverride?: Session | null) => Promise<Profile | null>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileError, setProfileError] = useState<string | null>(null);

  const fetchProfile = useCallback(async (activeSession: Session | null) => {
    setSession(activeSession);
    setProfileError(null);

    if (!activeSession?.user) {
      setProfile(null);
      setLoading(false);
      return null;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("id,role,first_name,last_name,phone,document")
      .eq("id", activeSession.user.id)
      .maybeSingle();

    if (error) {
      console.error("No se pudo cargar el perfil:", error);
      setProfile(null);
      setProfileError(error.message);
      setLoading(false);
      return null;
    }

    // Si el trigger aún no creó el perfil, lo generamos como cliente.
    if (!data) {
      const meta = activeSession.user.user_metadata ?? {};
      const { data: created, error: createError } = await supabase
        .from("profiles")
        .upsert(
          {
            id: activeSession.user.id,
            role: "client",
            first_name: meta.first_name ?? null,
            last_name: meta.last_name ?? null,
            phone: meta.phone ?? null,
          },
          { onConflict: "id" },
        )
        .select("id,role,first_name,last_name,phone,document")
        .single();

      if (createError) {
        console.error("No se pudo crear el perfil:", createError);
        setProfileError(createError.message);
        setLoading(false);
        return null;
      }

      setProfile(created as Profile);
      setLoading(false);
      return created as Profile;
    }

    setProfile(data as Profile);
    setLoading(false);
    return data as Profile;
  }, []);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) {
        console.error("No se pudo recuperar la sesión:", error);
        setLoading(false);
        return;
      }
      void fetchProfile(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      // Se difiere la consulta para no bloquear el callback interno de Supabase Auth.
      window.setTimeout(() => void fetchProfile(nextSession), 0);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchProfile]);

  const refreshProfile = useCallback(
    async (sessionOverride?: Session | null) => {
      setLoading(true);
      if (sessionOverride !== undefined) return fetchProfile(sessionOverride);
      const { data } = await supabase.auth.getSession();
      return fetchProfile(data.session);
    },
    [fetchProfile],
  );

  const value = useMemo<AuthValue>(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      loading,
      profileError,
      isAdmin: profile?.role === "admin",
      signOut: async () => {
        await supabase.auth.signOut();
        setSession(null);
        setProfile(null);
      },
      refreshProfile,
    }),
    [session, profile, loading, profileError, refreshProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  return value;
}
