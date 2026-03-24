import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Crown, Lock, LogOut, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useRouter } from "../App";
import type {
  BrandSubmission,
  CreatorApplication,
  UserProfile,
} from "../backend.d";
import { UserType } from "../backend.d";
import { useAuth } from "../context/AuthContext";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function TableSkeleton({ cols }: { cols: number }) {
  return (
    <div className="p-4 space-y-2">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex gap-3">
          {Array.from({ length: cols }, (_, j) => j).map((j) => (
            <Skeleton
              key={`col-${j}`}
              className="h-8 flex-1"
              style={{ background: "oklch(0.22 0 0)" }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 gap-3"
      style={{ background: "oklch(0.17 0 0)" }}
    >
      <ShieldCheck className="w-10 h-10" style={{ color: "oklch(0.4 0 0)" }} />
      <p className="text-sm" style={{ color: "oklch(0.55 0 0)" }}>
        {message}
      </p>
    </div>
  );
}

export default function AdminPanel() {
  const { actor, isFetching } = useActor();
  const { navigate } = useRouter();
  const { logout } = useAuth();
  const { clear } = useInternetIdentity();

  const [claiming, setClaiming] = useState(false);
  const [claimResult, setClaimResult] = useState<"success" | "taken" | null>(
    null,
  );

  const { data: isAdmin, isLoading: adminLoading } = useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: creatorApps, isLoading: appsLoading } = useQuery<
    CreatorApplication[]
  >({
    queryKey: ["adminCreatorApplications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCreatorApplications();
    },
    enabled: !!actor && !isFetching && isAdmin === true,
  });

  const { data: brandSubs, isLoading: subsLoading } = useQuery<
    BrandSubmission[]
  >({
    queryKey: ["adminBrandSubmissions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBrandSubmissions();
    },
    enabled: !!actor && !isFetching && isAdmin === true,
  });

  const { data: allUsers, isLoading: usersLoading } = useQuery<UserProfile[]>({
    queryKey: ["adminAllUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllUserProfiles();
    },
    enabled: !!actor && !isFetching && isAdmin === true,
  });

  const handleLogout = () => {
    clear();
    logout();
    navigate("/");
  };

  const handleClaimAdmin = async () => {
    if (!actor || claiming) return;
    setClaiming(true);
    setClaimResult(null);
    try {
      const granted = await (actor as any).claimFirstAdminRole();
      if (granted) {
        setClaimResult("success");
        setTimeout(() => window.location.reload(), 1500);
      } else {
        setClaimResult("taken");
      }
    } catch {
      setClaimResult("taken");
    } finally {
      setClaiming(false);
    }
  };

  const cardStyle = {
    background: "oklch(0.17 0 0)",
    border: "1px solid oklch(0.75 0.165 75 / 0.2)",
  };

  if (adminLoading || isFetching) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "oklch(0.08 0 0)" }}
        data-ocid="admin.loading_state"
      >
        <div className="flex flex-col items-center gap-4">
          <Crown
            className="w-10 h-10 animate-pulse"
            style={{ color: "oklch(0.75 0.165 75)" }}
          />
          <p
            className="text-sm tracking-widest uppercase"
            style={{ color: "oklch(0.55 0 0)" }}
          >
            Verifying access...
          </p>
        </div>
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "oklch(0.08 0 0)" }}
        data-ocid="admin.access_denied.panel"
      >
        <div
          className="flex flex-col items-center gap-5 p-10 rounded-2xl max-w-sm text-center"
          style={cardStyle}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: "oklch(0.75 0.165 75 / 0.1)" }}
          >
            <Lock
              className="w-8 h-8"
              style={{ color: "oklch(0.75 0.165 75)" }}
            />
          </div>
          <div>
            <h2
              className="text-xl font-bold tracking-wide mb-2"
              style={{ color: "oklch(0.87 0.16 87)" }}
            >
              ACCESS DENIED
            </h2>
            <p className="text-sm text-muted-foreground">
              This panel is restricted to Crownly admins.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => navigate("/dashboard")}
            style={{
              borderColor: "oklch(0.75 0.165 75 / 0.4)",
              color: "oklch(0.87 0.16 87)",
            }}
            data-ocid="admin.back.button"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="flex flex-col items-center gap-2 w-full">
            <Button
              onClick={handleClaimAdmin}
              disabled={claiming || claimResult === "success"}
              className="w-full font-bold tracking-wide"
              style={{
                background:
                  claiming || claimResult === "success"
                    ? "oklch(0.55 0.1 75)"
                    : "oklch(0.75 0.165 75)",
                color: "oklch(0.1 0 0)",
                border: "none",
              }}
              data-ocid="admin.claim_admin.button"
            >
              {claiming ? (
                <>
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4 mr-2 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  Claiming...
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4 mr-2" />
                  Claim Admin Access
                </>
              )}
            </Button>

            {claimResult === "success" && (
              <p
                className="text-xs font-semibold"
                style={{ color: "oklch(0.75 0.15 145)" }}
                data-ocid="admin.claim_admin.success_state"
              >
                ✅ Admin access granted! Refreshing...
              </p>
            )}
            {claimResult === "taken" && (
              <p
                className="text-xs font-semibold"
                style={{ color: "oklch(0.65 0.2 25)" }}
                data-ocid="admin.claim_admin.error_state"
              >
                Admin has already been claimed by another account.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.08 0 0)" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "oklch(0.12 0 0)",
          borderBottomColor: "oklch(0.75 0.165 75 / 0.2)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Crown
                className="w-6 h-6"
                style={{ color: "oklch(0.75 0.165 75)" }}
              />
              <span
                className="text-xl font-bold tracking-widest"
                style={{ color: "oklch(0.87 0.16 87)" }}
              >
                CROWNLY
              </span>
              <span
                className="text-xs font-bold tracking-widest px-2 py-1 rounded"
                style={{
                  background: "oklch(0.75 0.165 75 / 0.15)",
                  color: "oklch(0.87 0.16 87)",
                  border: "1px solid oklch(0.75 0.165 75 / 0.3)",
                }}
              >
                ADMIN PANEL
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/dashboard")}
                className="text-muted-foreground hover:text-foreground"
                data-ocid="admin.back_dashboard.button"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Dashboard
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-muted-foreground hover:text-foreground"
                data-ocid="admin.logout.button"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Creator Applications", count: creatorApps?.length ?? 0 },
            { label: "Brand Submissions", count: brandSubs?.length ?? 0 },
            { label: "Total Users", count: allUsers?.length ?? 0 },
          ].map(({ label, count }, i) => (
            <div
              key={label}
              className="p-5 rounded-xl"
              style={{
                ...cardStyle,
                borderTop: "2px solid oklch(0.75 0.165 75)",
              }}
              data-ocid={`admin.summary.card.${i + 1}`}
            >
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                {label}
              </p>
              <p
                className="text-3xl font-bold"
                style={{ color: "oklch(0.87 0.16 87)" }}
              >
                {count}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="creators" data-ocid="admin.tabs.panel">
          <TabsList
            className="mb-6 gap-1"
            style={{
              background: "oklch(0.14 0 0)",
              border: "1px solid oklch(0.75 0.165 75 / 0.2)",
            }}
          >
            <TabsTrigger value="creators" data-ocid="admin.creators.tab">
              Creator Applications
              {(creatorApps?.length ?? 0) > 0 && (
                <span
                  className="ml-2 text-xs px-1.5 py-0.5 rounded-full font-bold"
                  style={{
                    background: "oklch(0.75 0.165 75 / 0.2)",
                    color: "oklch(0.87 0.16 87)",
                  }}
                >
                  {creatorApps?.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="brands" data-ocid="admin.brands.tab">
              Brand Submissions
              {(brandSubs?.length ?? 0) > 0 && (
                <span
                  className="ml-2 text-xs px-1.5 py-0.5 rounded-full font-bold"
                  style={{
                    background: "oklch(0.75 0.165 75 / 0.2)",
                    color: "oklch(0.87 0.16 87)",
                  }}
                >
                  {brandSubs?.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="users" data-ocid="admin.users.tab">
              All Users
              {(allUsers?.length ?? 0) > 0 && (
                <span
                  className="ml-2 text-xs px-1.5 py-0.5 rounded-full font-bold"
                  style={{
                    background: "oklch(0.75 0.165 75 / 0.2)",
                    color: "oklch(0.87 0.16 87)",
                  }}
                >
                  {allUsers?.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Creator Applications Tab */}
          <TabsContent value="creators">
            <div className="rounded-xl overflow-hidden" style={cardStyle}>
              <div
                className="px-5 py-4"
                style={{ borderBottom: "1px solid oklch(0.24 0 0)" }}
              >
                <h2 className="font-bold">Creator Applications</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Creators who applied via the Start Earning form
                </p>
              </div>
              {appsLoading ? (
                <TableSkeleton cols={7} />
              ) : !creatorApps || creatorApps.length === 0 ? (
                <EmptyState message="No creator applications yet" />
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow style={{ borderColor: "oklch(0.24 0 0)" }}>
                        <TableHead className="text-muted-foreground">
                          #
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Full Name
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Instagram
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Niche
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Followers
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Description
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Submitted
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {creatorApps.map((app, i) => (
                        <TableRow
                          key={String(app.id)}
                          style={{ borderColor: "oklch(0.24 0 0)" }}
                          className="hover:bg-secondary/20 transition-colors"
                          data-ocid={`admin.creator_apps.item.${i + 1}`}
                        >
                          <TableCell className="text-muted-foreground text-xs">
                            {i + 1}
                          </TableCell>
                          <TableCell className="font-medium">
                            {app.fullName}
                          </TableCell>
                          <TableCell>
                            <span style={{ color: "oklch(0.75 0.165 75)" }}>
                              {app.instagramHandle}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge
                              style={{
                                background: "oklch(0.75 0.165 75 / 0.1)",
                                color: "oklch(0.87 0.16 87)",
                                border: "1px solid oklch(0.75 0.165 75 / 0.25)",
                              }}
                            >
                              {app.niche}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">
                            {Number(app.followerCount).toLocaleString("en-IN")}
                          </TableCell>
                          <TableCell
                            className="text-sm text-muted-foreground max-w-xs truncate"
                            title={app.description}
                          >
                            {app.description}
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {formatTimestamp(app.submittedAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Brand Submissions Tab */}
          <TabsContent value="brands">
            <div className="rounded-xl overflow-hidden" style={cardStyle}>
              <div
                className="px-5 py-4"
                style={{ borderBottom: "1px solid oklch(0.24 0 0)" }}
              >
                <h2 className="font-bold">Brand Submissions</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Brands who submitted via the List Your Product form
                </p>
              </div>
              {subsLoading ? (
                <TableSkeleton cols={7} />
              ) : !brandSubs || brandSubs.length === 0 ? (
                <EmptyState message="No brand submissions yet" />
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow style={{ borderColor: "oklch(0.24 0 0)" }}>
                        <TableHead className="text-muted-foreground">
                          #
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Product Name
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Category
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Price
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Commission %
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Website
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Submitted
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {brandSubs.map((sub, i) => (
                        <TableRow
                          key={String(sub.id)}
                          style={{ borderColor: "oklch(0.24 0 0)" }}
                          className="hover:bg-secondary/20 transition-colors"
                          data-ocid={`admin.brand_subs.item.${i + 1}`}
                        >
                          <TableCell className="text-muted-foreground text-xs">
                            {i + 1}
                          </TableCell>
                          <TableCell className="font-medium">
                            {sub.productName}
                          </TableCell>
                          <TableCell>
                            <Badge
                              style={{
                                background: "oklch(0.75 0.165 75 / 0.1)",
                                color: "oklch(0.87 0.16 87)",
                                border: "1px solid oklch(0.75 0.165 75 / 0.25)",
                              }}
                            >
                              {sub.category}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">
                            ₹{sub.price}
                          </TableCell>
                          <TableCell className="text-sm">
                            {sub.commission}%
                          </TableCell>
                          <TableCell className="text-sm">
                            <a
                              href={sub.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline underline-offset-2 hover:opacity-80 transition-opacity"
                              style={{ color: "oklch(0.75 0.165 75)" }}
                            >
                              {sub.website
                                .replace(/^https?:\/\//, "")
                                .slice(0, 30)}
                              {sub.website.length > 33 ? "…" : ""}
                            </a>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {formatTimestamp(sub.submittedAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* All Users Tab */}
          <TabsContent value="users">
            <div className="rounded-xl overflow-hidden" style={cardStyle}>
              <div
                className="px-5 py-4"
                style={{ borderBottom: "1px solid oklch(0.24 0 0)" }}
              >
                <h2 className="font-bold">All Users</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  All registered users on the platform
                </p>
              </div>
              {usersLoading ? (
                <TableSkeleton cols={4} />
              ) : !allUsers || allUsers.length === 0 ? (
                <EmptyState message="No users registered yet" />
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow style={{ borderColor: "oklch(0.24 0 0)" }}>
                        <TableHead className="text-muted-foreground">
                          #
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Name
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Email
                        </TableHead>
                        <TableHead className="text-muted-foreground">
                          Type
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allUsers.map((user, i) => (
                        <TableRow
                          key={user.principal.toString()}
                          style={{ borderColor: "oklch(0.24 0 0)" }}
                          className="hover:bg-secondary/20 transition-colors"
                          data-ocid={`admin.users.item.${i + 1}`}
                        >
                          <TableCell className="text-muted-foreground text-xs">
                            {i + 1}
                          </TableCell>
                          <TableCell className="font-medium">
                            {user.name}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {user.email}
                          </TableCell>
                          <TableCell>
                            <Badge
                              style={{
                                background:
                                  user.userType === UserType.creator
                                    ? "oklch(0.55 0.15 145 / 0.15)"
                                    : "oklch(0.55 0.15 250 / 0.15)",
                                color:
                                  user.userType === UserType.creator
                                    ? "oklch(0.75 0.15 145)"
                                    : "oklch(0.75 0.15 250)",
                                border: `1px solid ${
                                  user.userType === UserType.creator
                                    ? "oklch(0.55 0.15 145 / 0.3)"
                                    : "oklch(0.55 0.15 250 / 0.3)"
                                }`,
                              }}
                            >
                              {user.userType === UserType.creator
                                ? "CREATOR"
                                : "BRAND"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <footer
        className="mt-16 py-6 px-4 text-center text-xs text-muted-foreground"
        style={{ borderTop: "1px solid oklch(0.18 0 0)" }}
      >
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
          style={{ color: "oklch(0.75 0.165 75 / 0.7)" }}
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
