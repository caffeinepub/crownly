import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Crown, Eye, EyeOff, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "../App";
import { UserType } from "../backend.d";
import { useAuth } from "../context/AuthContext";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Signup() {
  const { navigate } = useRouter();
  const { setProfile } = useAuth();
  const { login, isLoggingIn, identity } = useInternetIdentity();
  const { actor } = useActor();
  const [activeTab, setActiveTab] = useState<"creator" | "brand">("creator");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const signupPending = useRef<{
    name: string;
    email: string;
    userType: UserType;
  } | null>(null);
  const navigateRef = useRef(navigate);
  const setProfileRef = useRef(setProfile);
  const setLoadingRef = useRef(setLoading);
  navigateRef.current = navigate;
  setProfileRef.current = setProfile;
  setLoadingRef.current = setLoading;

  const [creatorForm, setCreatorForm] = useState({
    name: "",
    instagram: "",
    email: "",
    phone: "",
    password: "",
    niche: "",
    followers: "",
  });
  const [brandForm, setBrandForm] = useState({
    brandName: "",
    contactName: "",
    email: "",
    phone: "",
    password: "",
    website: "",
    category: "",
  });

  // After identity + actor update following login(), create profile
  useEffect(() => {
    if (!signupPending.current || !actor || !identity) return;
    const pending = signupPending.current;
    signupPending.current = null;

    actor
      .createOrUpdateUserProfile(pending.name, pending.email, pending.userType)
      .then(() => actor.getCurrentUserProfile())
      .then((profile) => {
        if (profile) {
          setProfileRef.current(profile);
          toast.success("Welcome to Crownly! 👑");
          navigateRef.current("/dashboard");
        }
      })
      .catch(() => {
        toast.error("Signup failed. Please try again.");
      })
      .finally(() => setLoadingRef.current(false));
  }, [actor, identity]);

  const handleCreatorSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!creatorForm.name || !creatorForm.email || !creatorForm.password) {
      toast.error("Please fill in all required fields");
      return;
    }
    setLoading(true);
    signupPending.current = {
      name: creatorForm.name,
      email: creatorForm.email,
      userType: UserType.creator,
    };
    try {
      await login();
    } catch {
      signupPending.current = null;
      setLoading(false);
      toast.error("Signup failed. Please try again.");
    }
  };

  const handleBrandSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandForm.brandName || !brandForm.email || !brandForm.password) {
      toast.error("Please fill in all required fields");
      return;
    }
    setLoading(true);
    signupPending.current = {
      name: brandForm.brandName,
      email: brandForm.email,
      userType: UserType.brand,
    };
    try {
      await login();
    } catch {
      signupPending.current = null;
      setLoading(false);
      toast.error("Signup failed. Please try again.");
    }
  };

  const isProcessing = loading || isLoggingIn;

  return (
    <div
      className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12"
      style={{
        background:
          "radial-gradient(ellipse at top, oklch(0.75 0.165 75 / 0.05) 0%, oklch(0.08 0 0) 60%)",
      }}
    >
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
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
          <h1 className="text-2xl font-bold">Join Crownly 👑</h1>
          <p className="text-sm text-muted-foreground mt-1">Own Your Reign</p>
        </div>

        <div
          className="p-8 rounded-2xl"
          style={{
            background: "oklch(0.17 0 0)",
            border: "1px solid oklch(0.75 0.165 75 / 0.2)",
          }}
        >
          <Tabs
            value={activeTab}
            onValueChange={(v) => setActiveTab(v as "creator" | "brand")}
          >
            <TabsList
              className="w-full mb-6"
              style={{ background: "oklch(0.12 0 0)" }}
            >
              <TabsTrigger
                value="creator"
                className="flex-1 data-[state=active]:gold-gradient data-[state=active]:text-background"
                data-ocid="signup.creator.tab"
              >
                I'm a Creator
              </TabsTrigger>
              <TabsTrigger
                value="brand"
                className="flex-1 data-[state=active]:gold-gradient data-[state=active]:text-background"
                data-ocid="signup.brand.tab"
              >
                I'm a Brand
              </TabsTrigger>
            </TabsList>

            <TabsContent value="creator">
              <form onSubmit={handleCreatorSignup} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="c-name">Full Name *</Label>
                    <Input
                      id="c-name"
                      placeholder="Priya Sharma"
                      value={creatorForm.name}
                      onChange={(e) =>
                        setCreatorForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="bg-input border-border"
                      data-ocid="signup.creator.name.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-insta">Instagram Handle</Label>
                    <Input
                      id="c-insta"
                      placeholder="@yourhandle"
                      value={creatorForm.instagram}
                      onChange={(e) =>
                        setCreatorForm((p) => ({
                          ...p,
                          instagram: e.target.value,
                        }))
                      }
                      className="bg-input border-border"
                      data-ocid="signup.creator.instagram.input"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="c-email">Email Address *</Label>
                  <Input
                    id="c-email"
                    type="email"
                    placeholder="you@example.com"
                    value={creatorForm.email}
                    onChange={(e) =>
                      setCreatorForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="bg-input border-border"
                    data-ocid="signup.creator.email.input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="c-phone">Phone (+91)</Label>
                    <Input
                      id="c-phone"
                      placeholder="+91 9999999999"
                      value={creatorForm.phone}
                      onChange={(e) =>
                        setCreatorForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="bg-input border-border"
                      data-ocid="signup.creator.phone.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-password">Password *</Label>
                    <div className="relative">
                      <Input
                        id="c-password"
                        type={showPass ? "text" : "password"}
                        placeholder="••••••••"
                        value={creatorForm.password}
                        onChange={(e) =>
                          setCreatorForm((p) => ({
                            ...p,
                            password: e.target.value,
                          }))
                        }
                        className="bg-input border-border pr-10"
                        data-ocid="signup.creator.input"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showPass ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Your Niche</Label>
                    <Select
                      value={creatorForm.niche}
                      onValueChange={(v) =>
                        setCreatorForm((p) => ({ ...p, niche: v }))
                      }
                    >
                      <SelectTrigger
                        className="bg-input border-border"
                        data-ocid="signup.creator.niche.select"
                      >
                        <SelectValue placeholder="Select niche" />
                      </SelectTrigger>
                      <SelectContent
                        style={{
                          background: "oklch(0.17 0 0)",
                          border: "1px solid oklch(0.24 0 0)",
                        }}
                      >
                        {[
                          "Fitness",
                          "Fashion",
                          "Beauty",
                          "Food",
                          "Gaming",
                          "Travel",
                          "Tech",
                          "Lifestyle",
                          "Other",
                        ].map((n) => (
                          <SelectItem key={n} value={n.toLowerCase()}>
                            {n}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Follower Count</Label>
                    <Select
                      value={creatorForm.followers}
                      onValueChange={(v) =>
                        setCreatorForm((p) => ({ ...p, followers: v }))
                      }
                    >
                      <SelectTrigger
                        className="bg-input border-border"
                        data-ocid="signup.creator.followers.select"
                      >
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent
                        style={{
                          background: "oklch(0.17 0 0)",
                          border: "1px solid oklch(0.24 0 0)",
                        }}
                      >
                        {[
                          "1K-10K",
                          "10K-50K",
                          "50K-100K",
                          "100K-500K",
                          "500K-1M",
                          "1M+",
                        ].map((f) => (
                          <SelectItem key={f} value={f}>
                            {f}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full gold-gradient text-background font-bold hover:opacity-90"
                  disabled={isProcessing}
                  data-ocid="signup.creator.submit_button"
                >
                  {isProcessing ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : null}
                  {isProcessing
                    ? "Creating account..."
                    : "Create Creator Account 👑"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="brand">
              <form onSubmit={handleBrandSignup} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="b-brand">Brand Name *</Label>
                    <Input
                      id="b-brand"
                      placeholder="NutriForce"
                      value={brandForm.brandName}
                      onChange={(e) =>
                        setBrandForm((p) => ({
                          ...p,
                          brandName: e.target.value,
                        }))
                      }
                      className="bg-input border-border"
                      data-ocid="signup.brand.name.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="b-contact">Contact Name</Label>
                    <Input
                      id="b-contact"
                      placeholder="Rahul Gupta"
                      value={brandForm.contactName}
                      onChange={(e) =>
                        setBrandForm((p) => ({
                          ...p,
                          contactName: e.target.value,
                        }))
                      }
                      className="bg-input border-border"
                      data-ocid="signup.brand.contact.input"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="b-email">Email Address *</Label>
                  <Input
                    id="b-email"
                    type="email"
                    placeholder="brand@company.com"
                    value={brandForm.email}
                    onChange={(e) =>
                      setBrandForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="bg-input border-border"
                    data-ocid="signup.brand.email.input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="b-phone">Phone (+91)</Label>
                    <Input
                      id="b-phone"
                      placeholder="+91 9999999999"
                      value={brandForm.phone}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="bg-input border-border"
                      data-ocid="signup.brand.phone.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="b-password">Password *</Label>
                    <div className="relative">
                      <Input
                        id="b-password"
                        type={showPass ? "text" : "password"}
                        placeholder="••••••••"
                        value={brandForm.password}
                        onChange={(e) =>
                          setBrandForm((p) => ({
                            ...p,
                            password: e.target.value,
                          }))
                        }
                        className="bg-input border-border pr-10"
                        data-ocid="signup.brand.input"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showPass ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="b-website">Website URL</Label>
                    <Input
                      id="b-website"
                      placeholder="https://brand.com"
                      value={brandForm.website}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, website: e.target.value }))
                      }
                      className="bg-input border-border"
                      data-ocid="signup.brand.website.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Product Category</Label>
                    <Select
                      value={brandForm.category}
                      onValueChange={(v) =>
                        setBrandForm((p) => ({ ...p, category: v }))
                      }
                    >
                      <SelectTrigger
                        className="bg-input border-border"
                        data-ocid="signup.brand.category.select"
                      >
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent
                        style={{
                          background: "oklch(0.17 0 0)",
                          border: "1px solid oklch(0.24 0 0)",
                        }}
                      >
                        {[
                          "Fitness/Nutrition",
                          "Fashion/Apparel",
                          "Beauty/Skincare",
                          "Food/Beverages",
                          "Electronics/Tech",
                          "Lifestyle/Home",
                          "Other",
                        ].map((c) => (
                          <SelectItem key={c} value={c.toLowerCase()}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full gold-gradient text-background font-bold hover:opacity-90"
                  disabled={isProcessing}
                  data-ocid="signup.brand.submit_button"
                >
                  {isProcessing ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : null}
                  {isProcessing
                    ? "Creating account..."
                    : "Create Brand Account 🏷️"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-gold hover:underline font-medium"
              data-ocid="signup.login.link"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
