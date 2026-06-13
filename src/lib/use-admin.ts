import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type AdminState = {
  loading: boolean;
  user: { id: string; email?: string | null } | null;
  isAdmin: boolean;
};

export function useAdmin(): AdminState {
  const [state, setState] = useState<AdminState>({
    loading: true,
    user: null,
    isAdmin: false,
  });

  useEffect(() => {
    let active = true;

    supabase.auth
      .getUser()
      .then(async ({ data, error }) => {
        if (error || !data.user) {
          if (active) setState({ loading: false, user: null, isAdmin: false });
          return;
        }

        const { data: roleRows } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", data.user.id)
          .eq("role", "admin")
          .maybeSingle();

        if (!active) return;
        setState({
          loading: false,
          user: { id: data.user.id, email: data.user.email },
          isAdmin: roleRows?.role === "admin",
        });
      })
      .catch(() => {
        if (!active) return;
        setState({ loading: false, user: null, isAdmin: false });
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}

export function signOut() {
  void supabase.auth.signOut();
}
