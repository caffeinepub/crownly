import { Button } from "@/components/ui/button";
import {
  Bell,
  Crown,
  LogOut,
  MessageCircle,
  ShieldCheck,
  User,
} from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "../App";
import { UserType } from "../backend.d";
import BrandDashboard from "../components/BrandDashboard";
import CreatorDashboard from "../components/CreatorDashboard";
import { useAuth } from "../context/AuthContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Dashboard() {
  const { profile, logout, isLoggedIn } = useAuth();
  const { navigate } = useRouter();
  const { clear } = useInternetIdentity();

  useEffect(() => {
    if (!isLoggedIn) navigate("/login");
  }, [isLoggedIn, navigate]);

  const handleLogout = () => {
    clear();
    logout();
    navigate("/");
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-background">
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "oklch(0.12 0 0)",
          borderBottomColor: "oklch(0.75 0.165 75 / 0.2)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-gold" />
              <span className="text-xl font-bold tracking-widest gold-text">
                CROWNLY
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="relative p-2 rounded-lg hover:bg-secondary transition-colors"
                data-ocid="dashboard.notifications.button"
              >
                <Bell className="w-5 h-5 text-muted-foreground" />
              </button>
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{
                  background: "oklch(0.22 0 0)",
                  border: "1px solid oklch(0.75 0.165 75 / 0.2)",
                }}
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0.75 0.165 75 / 0.15)" }}
                >
                  <User className="w-4 h-4 text-gold" />
                </div>
                <span className="text-sm font-medium max-w-24 truncate">
                  {profile.name}
                </span>
                <span
                  className="text-xs px-1.5 py-0.5 rounded font-bold"
                  style={{
                    background: "oklch(0.75 0.165 75 / 0.15)",
                    color: "oklch(0.87 0.16 87)",
                  }}
                >
                  {profile.userType === UserType.creator ? "CREATOR" : "BRAND"}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/admin")}
                className="text-sm font-medium"
                style={{
                  borderColor: "oklch(0.75 0.165 75 / 0.5)",
                  color: "oklch(0.87 0.16 87)",
                  background: "transparent",
                }}
                data-ocid="dashboard.admin_panel.button"
              >
                <ShieldCheck className="w-4 h-4 mr-1" />
                Admin Panel
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-muted-foreground hover:text-foreground"
                data-ocid="dashboard.logout.button"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Early Access Banner */}
        <div
          className="w-full text-center py-2 px-4 rounded-lg mb-6 text-xs font-bold tracking-widest uppercase"
          style={{
            background: "oklch(0.75 0.165 75 / 0.08)",
            border: "1px solid oklch(0.75 0.165 75 / 0.4)",
            color: "oklch(0.87 0.16 87)",
          }}
          data-ocid="dashboard.early_access.panel"
        >
          ⚡ EARLY ACCESS — DATA WILL APPEAR AFTER FIRST SALES
        </div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold">
            Welcome back, <span className="gold-text">{profile.name}</span> 👑
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Currently onboarding early users manually
          </p>
        </div>

        {profile.userType === UserType.creator ? (
          <CreatorDashboard />
        ) : (
          <BrandDashboard />
        )}
      </main>

      <footer
        className="mt-16 py-6 px-4 text-center text-xs text-muted-foreground"
        style={{ borderTop: "1px solid oklch(0.24 0 0)" }}
      >
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <span>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </span>
          <span style={{ color: "oklch(0.3 0 0)" }}>·</span>
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="transition-colors hover:opacity-80"
            style={{ color: "oklch(0.38 0 0)" }}
            data-ocid="dashboard.admin.link"
          >
            Admin
          </button>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919999999999?text=Hi%20Team%20Crownly%2C%20I%20need%20help"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-2"
        data-ocid="dashboard.whatsapp.button"
        title="Talk to Team Crownly"
      >
        <span
          className="hidden group-hover:block text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap shadow-lg transition-all"
          style={{
            background: "oklch(0.12 0 0)",
            border: "1px solid #25D366",
            color: "#25D366",
          }}
        >
          Talk to Team Crownly
        </span>
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          style={{ background: "#25D366" }}
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </div>
      </a>
    </div>
  );
}
