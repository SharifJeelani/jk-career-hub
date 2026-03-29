// file: lib/hooks/useAuth.ts
'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User as AuthUser, Session } from '@supabase/supabase-js';
import type { User } from '@/lib/types/database';

interface AuthContextType {
  authUser: AuthUser | null;
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithOTP: (phone: string) => Promise<{ error: string | null }>;
  verifyOTP: (phone: string, token: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  // Build a user object from auth metadata so UI always works
  // even if the DB row isn't ready yet
  const buildUserFromAuth = useCallback((authU: AuthUser): User => {
    const meta = authU.user_metadata || {};
    return {
      id: authU.id,
      auth_id: authU.id,
      email: authU.email || '',
      name: meta.full_name || meta.name || authU.email?.split('@')[0] || 'User',
      avatar_url: meta.avatar_url || meta.picture || null,
      phone: authU.phone || '',
      role: 'user',
      is_active: true,
      plan: 'free',
      saved_posts: [],
      applied_posts: [],
      fcm_tokens: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as unknown as User;
  }, []);

  // Ensure user row exists in DB — create it if missing
  const ensureUserRow = useCallback(async (authU: AuthUser) => {
    try {
      const res = await fetch('/api/auth/ensure-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user) setUser(data.user);
      }
    } catch {
      // Silently fail — user is still logged in via authUser
    }
  }, []);

  const fetchUser = useCallback(async (authU: AuthUser) => {
    // Immediately set UI from auth metadata (no loading delay)
    setUser(buildUserFromAuth(authU));

    // Then try to get the real DB row
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('auth_id', authU.id)
        .single();

      if (data && !error) {
        setUser(data);
      } else {
        // DB row missing or RLS issue — ensure it gets created
        await ensureUserRow(authU);
      }
    } catch {
      // Keep the auth-metadata fallback user
      await ensureUserRow(authU);
    }
  }, [supabase, buildUserFromAuth, ensureUserRow]);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setAuthUser(s?.user ?? null);
      if (s?.user) {
        fetchUser(s.user);
      } else {
        setIsLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, currentSession) => {
        setSession(currentSession);
        setAuthUser(currentSession?.user ?? null);
        if (currentSession?.user) {
          await fetchUser(currentSession.user);
        } else {
          setUser(null);
        }
        setIsLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, [supabase, fetchUser]);

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });
  };

  const signInWithOTP = async (phone: string) => {
    const { error } = await supabase.auth.signInWithOtp({ phone });
    return { error: error?.message ?? null };
  };

  const verifyOTP = async (phone: string, token: string) => {
    const { error } = await supabase.auth.verifyOtp({ phone, token, type: 'sms' });
    return { error: error?.message ?? null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setAuthUser(null);
    setUser(null);
    setSession(null);
    // Force full page reload so server components re-render as logged out
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  const refreshUser = async () => {
    if (authUser) await fetchUser(authUser);
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'editor' || user?.role === 'moderator';

  return React.createElement(
    AuthContext.Provider,
    { value: { authUser, user, session, isLoading, isAdmin, signInWithGoogle, signInWithOTP, verifyOTP, signOut, refreshUser } },
    children
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
