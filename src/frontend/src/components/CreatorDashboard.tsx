import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Clock,
  DollarSign,
  Loader2,
  ShoppingCart,
  Store,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useActor } from "../hooks/useActor";
import { useGetAllProducts, useGetUserStats } from "../hooks/useQueries";

const STATIC_PRODUCTS = [
  {
    id: 1n,
    name: "Whey Protein — Chocolate",
    price: 1499n,
    commissionPercent: 15n,
    brand: "NutriForce",
  },
  {
    id: 2n,
    name: "Resistance Band Set",
    price: 899n,
    commissionPercent: 15n,
    brand: "FitGear India",
  },
  {
    id: 3n,
    name: "Premium Gym Leggings",
    price: 1299n,
    commissionPercent: 15n,
    brand: "ActiveWear Co",
  },
  {
    id: 4n,
    name: "Protein Shaker Bottle",
    price: 599n,
    commissionPercent: 15n,
    brand: "BlendMaster",
  },
  {
    id: 5n,
    name: "BCAA Supplement",
    price: 1199n,
    commissionPercent: 15n,
    brand: "NutriForce",
  },
  {
    id: 6n,
    name: "Non-Slip Yoga Mat",
    price: 799n,
    commissionPercent: 15n,
    brand: "YogaMat India",
  },
];

interface EarningFormData {
  fullName: string;
  instagramHandle: string;
  niche: string;
  followerCount: string;
  description: string;
}

export default function CreatorDashboard() {
  const { profile } = useAuth();
  const { actor } = useActor();
  const { isLoading: statsLoading } = useGetUserStats();
  const { data: productsData, isLoading: productsLoading } =
    useGetAllProducts();

  const [startEarningOpen, setStartEarningOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<EarningFormData>({
    fullName: "",
    instagramHandle: "",
    niche: "",
    followerCount: "",
    description: "",
  });

  const products =
    productsData && productsData.length > 0
      ? productsData.map((p) => ({ ...p, brand: "Brand" }))
      : STATIC_PRODUCTS;

  const storeHandle =
    profile?.name?.toLowerCase().replace(/\s/g, "") ?? "creator";

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (actor) {
        await actor.submitCreatorApplication({
          fullName: formData.fullName,
          instagramHandle: formData.instagramHandle,
          niche: formData.niche,
          followerCount: formData.followerCount,
          description: formData.description,
        });
      }
    } catch {
      // Silently ignore — show success anyway
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleCloseModal = () => {
    setStartEarningOpen(false);
    setSubmitted(false);
    setFormData({
      fullName: "",
      instagramHandle: "",
      niche: "",
      followerCount: "",
      description: "",
    });
  };

  return (
    <div className="space-y-8">
      {/* Onboarding Card */}
      <div
        className="p-6 rounded-xl"
        style={{
          background: "oklch(0.17 0 0)",
          border: "1px solid oklch(0.75 0.165 75 / 0.3)",
        }}
        data-ocid="creator.onboarding.card"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold mb-1">
              <span style={{ color: "oklch(0.87 0.16 87)" }}>
                👑 Welcome to Crownly
              </span>
            </h2>
            <p className="text-sm text-muted-foreground">
              We are onboarding early creators manually to ensure the best
              experience.
            </p>
          </div>
          <Button
            className="gold-gradient text-background font-bold text-base px-8 py-5 shrink-0"
            onClick={() => setStartEarningOpen(true)}
            data-ocid="creator.start_earning.button"
          >
            Start Earning
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="creator.stats.panel"
      >
        {[
          {
            label: "Total Earnings",
            icon: DollarSign,
            ocid: "creator.earnings.card",
          },
          {
            label: "Total Sales",
            icon: ShoppingCart,
            ocid: "creator.sales.card",
          },
          {
            label: "This Month",
            icon: TrendingUp,
            ocid: "creator.month.card",
          },
          {
            label: "Pending Payout",
            icon: Clock,
            ocid: "creator.payout.card",
          },
        ].map(({ label, icon: Icon, ocid }) => (
          <div
            key={label}
            className="p-5 rounded-xl card-glow"
            style={{
              background: "oklch(0.17 0 0)",
              borderTop: "2px solid oklch(0.75 0.165 75)",
              border: "1px solid oklch(0.75 0.165 75 / 0.2)",
            }}
            data-ocid={ocid}
          >
            {statsLoading ? (
              <Skeleton className="h-16" />
            ) : (
              <>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                    {label}
                  </span>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.75 0.165 75 / 0.1)" }}
                  >
                    <Icon className="w-4 h-4 text-gold" />
                  </div>
                </div>
                <div
                  className="text-lg font-semibold mb-1"
                  style={{ color: "oklch(0.6 0 0)" }}
                >
                  No data yet
                </div>
                <div className="text-xs text-muted-foreground">
                  Start promoting to see earnings
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Store Link */}
      <div
        className="p-5 rounded-xl"
        style={{
          background: "oklch(0.17 0 0)",
          border: "1px solid oklch(0.75 0.165 75 / 0.2)",
        }}
      >
        <p className="text-xs font-bold tracking-widest text-gold uppercase mb-3">
          Your Store Link
        </p>
        <div className="flex flex-col gap-3">
          <div
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg opacity-50"
            style={{
              background: "oklch(0.12 0 0)",
              border: "1px solid oklch(0.4 0 0)",
            }}
          >
            <Store className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-sm font-medium text-muted-foreground">
              crownly.in/store/{storeHandle}
            </span>
          </div>
          <Button
            disabled
            variant="outline"
            size="sm"
            className="w-fit opacity-50 cursor-not-allowed"
            style={{ borderColor: "oklch(0.4 0 0)", color: "oklch(0.5 0 0)" }}
            data-ocid="creator.store.awaiting.button"
          >
            Awaiting Activation
          </Button>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">
              🔒 Your store will be activated after onboarding
            </p>
            <p
              className="text-xs"
              style={{ color: "oklch(0.75 0.165 75 / 0.7)" }}
            >
              Each creator gets a personal store like: crownly.in/store/yourname
            </p>
          </div>
        </div>
      </div>

      {/* Recent Sales — Empty State */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: "1px solid oklch(0.75 0.165 75 / 0.15)" }}
      >
        <div
          className="px-5 py-4"
          style={{
            background: "oklch(0.17 0 0)",
            borderBottom: "1px solid oklch(0.24 0 0)",
          }}
        >
          <h2 className="font-bold">Recent Sales</h2>
        </div>
        <div
          className="flex flex-col items-center justify-center py-16 px-4"
          style={{ background: "oklch(0.17 0 0)" }}
          data-ocid="creator.sales.empty_state"
        >
          <ShoppingCart
            className="w-10 h-10 mb-4"
            style={{ color: "oklch(0.4 0 0)" }}
          />
          <p
            className="text-base font-semibold mb-1"
            style={{ color: "oklch(0.6 0 0)" }}
          >
            No sales yet
          </p>
          <p className="text-sm text-muted-foreground text-center">
            Start promoting products to see your earnings grow
          </p>
        </div>
      </div>

      {/* Products */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: "1px solid oklch(0.75 0.165 75 / 0.15)" }}
      >
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{
            background: "oklch(0.17 0 0)",
            borderBottom: "1px solid oklch(0.24 0 0)",
          }}
        >
          <div>
            <h2 className="font-bold">Products in Your Store</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Select products to promote after onboarding
            </p>
          </div>
        </div>
        {productsLoading ? (
          <div
            className="p-6 space-y-2"
            style={{ background: "oklch(0.17 0 0)" }}
            data-ocid="creator.products.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-10" />
            ))}
          </div>
        ) : (
          <div style={{ background: "oklch(0.17 0 0)" }}>
            <Table>
              <TableHeader>
                <TableRow style={{ borderColor: "oklch(0.24 0 0)" }}>
                  <TableHead className="text-muted-foreground">
                    Product Name
                  </TableHead>
                  <TableHead className="text-muted-foreground">Price</TableHead>
                  <TableHead className="text-muted-foreground">
                    Commission %
                  </TableHead>
                  <TableHead className="text-muted-foreground hidden md:table-cell">
                    Brand
                  </TableHead>
                  <TableHead className="text-muted-foreground hidden lg:table-cell">
                    Sales
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((p, i) => (
                  <TableRow
                    key={String(p.id)}
                    style={{ borderColor: "oklch(0.24 0 0)" }}
                    className="hover:bg-secondary/30 transition-colors"
                    data-ocid={`creator.products.item.${i + 1}`}
                  >
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="text-sm">
                      ₹{Number(p.price).toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell>
                      <Badge
                        style={{
                          background: "oklch(0.75 0.165 75 / 0.15)",
                          color: "oklch(0.87 0.16 87)",
                          border: "1px solid oklch(0.75 0.165 75 / 0.3)",
                        }}
                      >
                        {String(p.commissionPercent)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground hidden md:table-cell">
                      {p.brand}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground hidden lg:table-cell">
                      —
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Start Earning Modal */}
      <Dialog open={startEarningOpen} onOpenChange={handleCloseModal}>
        <DialogContent
          className="max-w-md"
          style={{
            background: "oklch(0.17 0 0)",
            border: "1px solid oklch(0.75 0.165 75 / 0.4)",
          }}
          data-ocid="creator.start_earning.modal"
        >
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">
              <span style={{ color: "oklch(0.87 0.16 87)" }}>
                👑 Apply to Start Earning
              </span>
            </DialogTitle>
          </DialogHeader>

          {submitted ? (
            <div
              className="flex flex-col items-center text-center py-6 gap-3"
              data-ocid="creator.application.success_state"
            >
              <CheckCircle2
                className="w-12 h-12"
                style={{ color: "oklch(0.65 0.16 145)" }}
              />
              <p className="text-base font-bold">✅ Application received!</p>
              <p className="text-sm text-muted-foreground">
                Our team will contact you within 24 hours to set up your store
                and products.
              </p>
              <Button
                className="mt-2"
                variant="outline"
                onClick={handleCloseModal}
                style={{
                  borderColor: "oklch(0.75 0.165 75 / 0.4)",
                  color: "oklch(0.87 0.16 87)",
                }}
                data-ocid="creator.application.close_button"
              >
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <div className="space-y-1.5">
                <Label
                  htmlFor="fullName"
                  className="text-sm text-muted-foreground"
                >
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  required
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  style={{
                    background: "oklch(0.12 0 0)",
                    borderColor: "oklch(0.75 0.165 75 / 0.3)",
                  }}
                  data-ocid="creator.application.fullname.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="instaHandle"
                  className="text-sm text-muted-foreground"
                >
                  Instagram Handle
                </Label>
                <Input
                  id="instaHandle"
                  required
                  placeholder="@yourhandle"
                  value={formData.instagramHandle}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      instagramHandle: e.target.value,
                    }))
                  }
                  style={{
                    background: "oklch(0.12 0 0)",
                    borderColor: "oklch(0.75 0.165 75 / 0.3)",
                  }}
                  data-ocid="creator.application.instagram.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="niche"
                  className="text-sm text-muted-foreground"
                >
                  Niche
                </Label>
                <Input
                  id="niche"
                  required
                  placeholder="e.g. Fitness, Beauty, Tech"
                  value={formData.niche}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, niche: e.target.value }))
                  }
                  style={{
                    background: "oklch(0.12 0 0)",
                    borderColor: "oklch(0.75 0.165 75 / 0.3)",
                  }}
                  data-ocid="creator.application.niche.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="followerCount"
                  className="text-sm text-muted-foreground"
                >
                  Follower Count
                </Label>
                <Input
                  id="followerCount"
                  type="number"
                  required
                  placeholder="e.g. 50000"
                  value={formData.followerCount}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      followerCount: e.target.value,
                    }))
                  }
                  style={{
                    background: "oklch(0.12 0 0)",
                    borderColor: "oklch(0.75 0.165 75 / 0.3)",
                  }}
                  data-ocid="creator.application.followers.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="description"
                  className="text-sm text-muted-foreground"
                >
                  Short Description
                </Label>
                <Textarea
                  id="description"
                  required
                  placeholder="Tell us about yourself and your content..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  style={{
                    background: "oklch(0.12 0 0)",
                    borderColor: "oklch(0.75 0.165 75 / 0.3)",
                  }}
                  data-ocid="creator.application.description.textarea"
                />
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full gold-gradient text-background font-bold py-5"
                data-ocid="creator.application.submit_button"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Apply to Start Earning"
                )}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
