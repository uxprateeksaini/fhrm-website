'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signOut as fbSignOut, type User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase-client';

export const ROLES = ['admin', 'hr', 'editor'] as const;
export type Role = (typeof ROLES)[number];
export const ROLE_LABEL: Record<Role, string> = { admin: 'Admin', hr: 'HR', editor: 'Editor' };

type AuthState = { user: User | null; role: Role | null; loading: boolean; signOut: () => Promise<void> };

const AuthContext = createContext<AuthState>({ user: null, role: null, loading: true, signOut: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Omit<AuthState, 'signOut'>>({ user: null, role: null, loading: true });

  useEffect(() => {
    let stopProfile: (() => void) | undefined;
    const stopAuth = onAuthStateChanged(auth, (user) => {
      stopProfile?.();
      stopProfile = undefined;
      if (!user) return setState({ user: null, role: null, loading: false });
      // Live staff profile: a role change or a disabled account shows up at once,
      // matching what the security rules allow
      stopProfile = onSnapshot(
        doc(db, 'users', user.uid),
        (snap) => {
          const p = snap.data();
          const role = p && !p.disabled && ROLES.includes(p.role) ? (p.role as Role) : null;
          setState({ user, role, loading: false });
        },
        () => setState({ user, role: null, loading: false }),
      );
    });
    return () => {
      stopProfile?.();
      stopAuth();
    };
  }, []);

  return <AuthContext.Provider value={{ ...state, signOut: () => fbSignOut(auth) }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

// Which roles may open each admin section. Firestore/Storage rules enforce the same thing server-side.
export const ACCESS = {
  dashboard: ['admin', 'hr', 'editor'],
  applications: ['admin', 'hr'],
  jobs: ['admin', 'hr'],
  inquiries: ['admin', 'hr', 'editor'],
  settings: ['admin', 'editor'],
  leaders: ['admin', 'editor'],
  gallery: ['admin', 'editor'],
  milestones: ['admin', 'editor'],
  users: ['admin'],
} satisfies Record<string, Role[]>;

export function can(role: Role | null, section: keyof typeof ACCESS) {
  return !!role && (ACCESS[section] as Role[]).includes(role);
}
