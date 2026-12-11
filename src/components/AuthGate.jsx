import React, { useEffect, useState } from "react";
import { LogOut, ShieldCheck, UserCircle } from "lucide-react";

import AuthScreen from "./AuthScreen.jsx";
import {
  supabase,
  isSupabaseConfigured,
} from "../lib/supabaseClient";

export default function AuthGate({ children }) {
  const [session, setSession] = useState(null);
  const [role, setRole] = useState("student");
  const [checking, setChecking] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setChecking(false);
      return;
    }

    let active = true;

    const loadRole = async (userId) => {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .maybeSingle();

      if (!active) return;

      if (error) {
        console.error("Could not load account role:", error);
        setRole("student");
        return;
      }

      setRole(data?.role || "student");
    };

    const loadSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!active) return;

      if (error) {
        console.error("Session check failed:", error);
        setSession(null);
        setChecking(false);
        return;
      }

      const currentSession = data?.session || null;

      setSession(currentSession);

      if (currentSession?.user?.id) {
        await loadRole(currentSession.user.id);
      }

      if (active) setChecking(false);
    };

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        if (!active) return;

        setSession(newSession);
        setRole("student");

        if (newSession?.user?.id) {
          setTimeout(() => {
            if (active) loadRole(newSession.user.id);
          }, 0);
        }
      }
    );

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    if (!supabase) return;

    setSigningOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign out failed:", error);
      alert(error.message);
    }

    setSigningOut(false);
  };

  if (checking) {
    return (
      <div className="auth-gate-loading">
        <div className="auth-gate-spinner" />
        <h2>BIOVERSE</h2>
        <p>Preparing your science workspace...</p>

        <style>{`
          .auth-gate-loading {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: #f7faf8;
            color: #20352d;
            gap: 12px;
          }

          .auth-gate-spinner {
            width: 38px;
            height: 38px;
            border: 3px solid #dcebe1;
            border-top-color: #16845b;
            border-radius: 50%;
            animation: gate-spin .8s linear infinite;
          }

          @keyframes gate-spin {
            to { transform: rotate(360deg); }
          }

          .auth-gate-loading p {
            color: #718078;
            font-size: 13px;
          }
        `}</style>
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 25,
        background: "#f7faf8",
        textAlign: "center",
      }}>
        <div>
          <h2>BIOVERSE configuration required</h2>
          <p>
            Supabase is not connected. Check the Vercel environment
            variables VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <AuthScreen />;
  }

  return (
    <>
      <div className="auth-account-strip">
        <div className="auth-account-details">
          {role === "admin" ? (
            <ShieldCheck size={17} />
          ) : (
            <UserCircle size={17} />
          )}

          <span>
            {session.user?.email}
          </span>

          <strong>
            {role === "admin" ? "ADMIN" : "STUDENT"}
          </strong>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
        >
          <LogOut size={15} />
          {signingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>

      {children}

      <style>{`
        .auth-account-strip {
          min-height: 39px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 5px 18px;
          background: #ffffff;
          border-bottom: 1px solid #e5ede8;
          color: #52685c;
          font-size: 11px;
          position: relative;
          z-index: 1001;
        }

        .auth-account-details {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .auth-account-details span {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .auth-account-details svg {
          color: #16845b;
          flex-shrink: 0;
        }

        .auth-account-details strong {
          padding: 3px 7px;
          color: #126b49;
          background: #e8f5ee;
          border-radius: 5px;
          font-size: 9px;
        }

        .auth-account-strip button {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          color: #a33b3b;
          background: #fff1f1;
          border-radius: 7px;
          font-size: 10px;
          font-weight: 700;
          flex-shrink: 0;
        }

        @media (max-width: 480px) {
          .auth-account-strip {
            padding-inline: 10px;
          }

          .auth-account-details {
            gap: 5px;
          }

          .auth-account-details span {
            max-width: 125px;
          }
        }
      `}</style>
    </>
  );
}