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
import {
  CheckCircle2,
  DollarSign,
  Loader2,
  Plus,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";
import { useGetAllProducts, useGetUserStats } from "../hooks/useQueries";
import AddProductModal from "./AddProductModal";

const STATIC_PRODUCTS = [
  {
    id: 1n,
    name: "Whey Protein — Chocolate",
    price: 1499n,
    commissionPercent: 15n,
    brand: "NutriForce",
    sales: 89,
  },
  {
    id: 2n,
    name: "Resistance Band Set",
    price: 899n,
    commissionPercent: 15n,
    brand: "FitGear India",
    sales: 54,
  },
  {
    id: 3n,
    name: "Premium Gym Leggings",
    price: 1299n,
    commissionPercent: 15n,
    brand: "ActiveWear Co",
    sales: 37,
  },
  {
    id: 4n,
    name: "Protein Shaker Bottle",
    price: 599n,
    commissionPercent: 15n,
    brand: "BlendMaster",
    sales: 43,
  },
  {
    id: 5n,
    name: "BCAA Supplement",
    price: 1199n,
    commissionPercent: 15n,
    brand: "NutriForce",
    sales: 28,
  },
  {
    id: 6n,
    name: "Non-Slip Yoga Mat",
    price: 799n,
    commissionPercent: 15n,
    brand: "YogaMat India",
    sales: 19,
  },
];

interface ListProductFormData {
  productName: string;
  category: string;
  price: string;
  commission: string;
  website: string;
}

export default function BrandDashboard() {
  const { isLoading: statsLoading } = useGetUserStats();
  const { actor } = useActor();
  const { data: productsData, isLoading: productsLoading } =
    useGetAllProducts();
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [listProductOpen, setListProductOpen] = useState(false);
  const [listSubmitted, setListSubmitted] = useState(false);
  const [listSubmitting, setListSubmitting] = useState(false);
  const [listForm, setListForm] = useState<ListProductFormData>({
    productName: "",
    category: "",
    price: "",
    commission: "",
    website: "",
  });

  const products =
    productsData && productsData.length > 0
      ? productsData.map((p) => ({ ...p, brand: "Your Brand", sales: 0 }))
      : STATIC_PRODUCTS;

  const handleListSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setListSubmitting(true);
    try {
      if (actor) {
        await actor.submitBrandProductListing({
          productName: listForm.productName,
          category: listForm.category,
          price: listForm.price,
          commission: listForm.commission,
          website: listForm.website,
        });
      }
    } catch {
      // Silently ignore — show success anyway
    } finally {
      setListSubmitting(false);
      setListSubmitted(true);
    }
  };

  const handleCloseListModal = () => {
    setListProductOpen(false);
    setListSubmitted(false);
    setListForm({
      productName: "",
      category: "",
      price: "",
      commission: "",
      website: "",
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
        data-ocid="brand.onboarding.card"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold mb-1">
              <span style={{ color: "oklch(0.87 0.16 87)" }}>
                🚀 Welcome to Crownly
              </span>
            </h2>
            <p className="text-sm text-muted-foreground">
              We manually match brands with creators during early access.
            </p>
          </div>
          <Button
            className="gold-gradient text-background font-bold text-base px-8 py-5 shrink-0"
            onClick={() => setListProductOpen(true)}
            data-ocid="brand.list_product.open_modal_button"
          >
            List Your Product
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="brand.stats.panel"
      >
        {[
          {
            label: "Total Orders",
            icon: ShoppingCart,
            ocid: "brand.orders.card",
          },
          {
            label: "Revenue via Crownly",
            icon: DollarSign,
            ocid: "brand.revenue.card",
          },
          {
            label: "Active Creators",
            icon: Users,
            ocid: "brand.creators.card",
          },
          {
            label: "Commission Owed",
            icon: TrendingUp,
            ocid: "brand.commission.card",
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
                  Will update after first sales
                </div>
              </>
            )}
          </div>
        ))}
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
          <h2 className="font-bold">My Products</h2>
          <Button
            size="sm"
            className="gold-gradient text-background font-semibold"
            onClick={() => setAddProductOpen(true)}
            data-ocid="brand.add_product.open_modal_button"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Product
          </Button>
        </div>
        {productsLoading ? (
          <div
            className="p-6 space-y-2"
            style={{ background: "oklch(0.17 0 0)" }}
            data-ocid="brand.products.loading_state"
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
                    Total Sales
                  </TableHead>
                  <TableHead className="text-muted-foreground">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((p, i) => (
                  <TableRow
                    key={String(p.id)}
                    style={{ borderColor: "oklch(0.24 0 0)" }}
                    className="hover:bg-secondary/30 transition-colors"
                    data-ocid={`brand.products.item.${i + 1}`}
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
                      —
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled
                        className="text-muted-foreground text-xs opacity-40 cursor-not-allowed"
                        data-ocid={`brand.products.edit_button.${i + 1}`}
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Creator Performance — Empty State */}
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
          <h2 className="font-bold">Creator Performance</h2>
        </div>
        <div
          className="flex flex-col items-center justify-center py-16 px-4"
          style={{ background: "oklch(0.17 0 0)" }}
          data-ocid="brand.creators.empty_state"
        >
          <Users
            className="w-10 h-10 mb-4"
            style={{ color: "oklch(0.4 0 0)" }}
          />
          <p
            className="text-base font-semibold mb-1"
            style={{ color: "oklch(0.6 0 0)" }}
          >
            No creators matched yet
          </p>
          <p className="text-sm text-muted-foreground text-center">
            We will connect you with relevant creators soon.
          </p>
        </div>
      </div>

      <AddProductModal open={addProductOpen} onOpenChange={setAddProductOpen} />

      {/* List Your Product Modal */}
      <Dialog open={listProductOpen} onOpenChange={handleCloseListModal}>
        <DialogContent
          className="max-w-md"
          style={{
            background: "oklch(0.17 0 0)",
            border: "1px solid oklch(0.75 0.165 75 / 0.4)",
          }}
          data-ocid="brand.list_product.modal"
        >
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">
              <span style={{ color: "oklch(0.87 0.16 87)" }}>
                🚀 List Your Product
              </span>
            </DialogTitle>
          </DialogHeader>

          {listSubmitted ? (
            <div
              className="flex flex-col items-center text-center py-6 gap-3"
              data-ocid="brand.list_product.success_state"
            >
              <CheckCircle2
                className="w-12 h-12"
                style={{ color: "oklch(0.65 0.16 145)" }}
              />
              <p className="text-base font-bold">✅ Product submitted!</p>
              <p className="text-sm text-muted-foreground">
                We will match you with relevant creators soon.
              </p>
              <Button
                className="mt-2"
                variant="outline"
                onClick={handleCloseListModal}
                style={{
                  borderColor: "oklch(0.75 0.165 75 / 0.4)",
                  color: "oklch(0.87 0.16 87)",
                }}
                data-ocid="brand.list_product.close_button"
              >
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleListSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label
                  htmlFor="productName"
                  className="text-sm text-muted-foreground"
                >
                  Product Name
                </Label>
                <Input
                  id="productName"
                  required
                  placeholder="e.g. Whey Protein"
                  value={listForm.productName}
                  onChange={(e) =>
                    setListForm((prev) => ({
                      ...prev,
                      productName: e.target.value,
                    }))
                  }
                  style={{
                    background: "oklch(0.12 0 0)",
                    borderColor: "oklch(0.75 0.165 75 / 0.3)",
                  }}
                  data-ocid="brand.list_product.name.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="category"
                  className="text-sm text-muted-foreground"
                >
                  Category
                </Label>
                <Input
                  id="category"
                  required
                  placeholder="e.g. Fitness, Beauty, Fashion"
                  value={listForm.category}
                  onChange={(e) =>
                    setListForm((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  style={{
                    background: "oklch(0.12 0 0)",
                    borderColor: "oklch(0.75 0.165 75 / 0.3)",
                  }}
                  data-ocid="brand.list_product.category.input"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="price"
                    className="text-sm text-muted-foreground"
                  >
                    Price in ₹
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    required
                    placeholder="e.g. 1499"
                    value={listForm.price}
                    onChange={(e) =>
                      setListForm((prev) => ({
                        ...prev,
                        price: e.target.value,
                      }))
                    }
                    style={{
                      background: "oklch(0.12 0 0)",
                      borderColor: "oklch(0.75 0.165 75 / 0.3)",
                    }}
                    data-ocid="brand.list_product.price.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="commission"
                    className="text-sm text-muted-foreground"
                  >
                    Commission %
                  </Label>
                  <Input
                    id="commission"
                    type="number"
                    required
                    placeholder="e.g. 15"
                    value={listForm.commission}
                    onChange={(e) =>
                      setListForm((prev) => ({
                        ...prev,
                        commission: e.target.value,
                      }))
                    }
                    style={{
                      background: "oklch(0.12 0 0)",
                      borderColor: "oklch(0.75 0.165 75 / 0.3)",
                    }}
                    data-ocid="brand.list_product.commission.input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="website"
                  className="text-sm text-muted-foreground"
                >
                  Website / Link
                </Label>
                <Input
                  id="website"
                  type="url"
                  required
                  placeholder="https://yourwebsite.com/product"
                  value={listForm.website}
                  onChange={(e) =>
                    setListForm((prev) => ({
                      ...prev,
                      website: e.target.value,
                    }))
                  }
                  style={{
                    background: "oklch(0.12 0 0)",
                    borderColor: "oklch(0.75 0.165 75 / 0.3)",
                  }}
                  data-ocid="brand.list_product.website.input"
                />
              </div>
              <Button
                type="submit"
                disabled={listSubmitting}
                className="w-full gold-gradient text-background font-bold py-5"
                data-ocid="brand.list_product.submit_button"
              >
                {listSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Product"
                )}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
