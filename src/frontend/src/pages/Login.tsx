import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Crown, Eye, EyeOff, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "../App";
import { useAuth } from "../context/AuthContext";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Login() {
  const { navigate } = useRouter();
  const { setProfile } = useAuth();
  const { login, isLoggingIn, identity } = useInternetIdentity();
  const { actor } = useActor();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const loginPending = useRef(false);
  const navigateRef = useRef(navigate);
  const setProfileRef = useRef(setProfile);
  const setLoadingRef = useRef(setLoading);
  navigateRef.current = navigate;
  setProfileRef.current = setProfile;
  setLoadingRef.current = setLoading;

  // After identity + actor update following login(), fetch the profile
  useEffect(() => {
    if (!loginPending.current || !actor || !identity) return;
    loginPending.current = false;

    actor
      .getCurrentUserProfile()
      .then((profile) => {
        if (profile) {
          setProfileRef.current(profile);
          navigateRef.current("/dashboard");
        } else {
          toast.error("No account found. Please sign up first.");
        }
      })
      .catch(() => {
        toast.error("Login failed. Please try again.");
      })
      .finally(() => setLoadingRef.current(false));
  }, [actor, identity]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error("Please fill in all fields");
      return;
    }
    setLoading(true);
    loginPending.current = true;
    try {
      await login();
      // actor/identity will update → useEffect above handles the rest
    } catch {
      loginPending.current = false;
      setLoading(false);
      toast.error("Login failed. Please try again.");
    }
  };

  const isProcessing = loading || isLoggingIn;

  return (
    <div
      className="min-h-screen bg-background flex flex-col items-center justify-center px-4"
      style={{
        background:
          "radial-gradient(ellipse at top, oklch(0.75 0.165 75 / 0.05) 0%, oklch(0.08 0 0) 60%)",
      }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 mb-4"
          >
            <Crown className="w-8 h-8 text-gold" />
            <span className="text-2xl font-bold tracking-widest gold-text">
              CROWNLY
            </span>
          </button>
          <h1 className="text-2xl font-bold">Welcome back 👑</h1>
          <p className="text-sm text-muted-foreground mt-1">Own Your Reign</p>
        </div>

        <div
          className="p-8 rounded-2xl"
          style={{
            background: "oklch(0.17 0 0)",
            border: "1px solid oklch(0.75 0.165 75 / 0.2)",
          }}
        >
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) =>
                  setForm((p) => ({ ...p, email: e.target.value }))
                }
                className="bg-input border-border"
                data-ocid="login.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, password: e.target.value }))
                  }
                  className="bg-input border-border pr-10"
                  data-ocid="login.input"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full gold-gradient text-background font-bold hover:opacity-90"
              disabled={isProcessing}
              data-ocid="login.submit_button"
            >
              {isProcessing ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              {isProcessing ? "Signing in..." : "Login 👑"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="text-gold hover:underline font-medium"
              data-ocid="login.signup.link"
            >
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
