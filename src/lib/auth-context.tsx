import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { ensureSignedIn, getFirebase } from "./firebase";

type AuthState = {
  user: User | null;
  ready: boolean;
};

const AuthContext = createContext<AuthState>({ user: null, ready: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, ready: false });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const { auth } = getFirebase();
    let cancelled = false;

    ensureSignedIn().catch((err) => console.error("[veritas] sign-in failed", err));

    const unsub = onAuthStateChanged(auth, (user) => {
      if (cancelled) return;
      setState({ user, ready: true });
    });

    return () => {
      cancelled = true;
      unsub();
    };
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
