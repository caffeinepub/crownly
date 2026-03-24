import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddProduct } from "../hooks/useQueries";

interface AddProductModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AddProductModal({
  open,
  onOpenChange,
}: AddProductModalProps) {
  const [form, setForm] = useState({ name: "", price: "", commission: 15 });
  const { mutateAsync, isPending } = useAddProduct();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) {
      toast.error("Please fill in all required fields");
      return;
    }
    const price = Number(form.price);
    if (Number.isNaN(price) || price <= 0) {
      toast.error("Please enter a valid price");
      return;
    }
    try {
      await mutateAsync({
        name: form.name,
        price: BigInt(Math.round(price)),
        commissionPercent: BigInt(form.commission),
      });
      toast.success("Product added successfully! 🎉");
      setForm({ name: "", price: "", commission: 15 });
      onOpenChange(false);
    } catch {
      toast.error("Failed to add product. Please try again.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        style={{
          background: "oklch(0.17 0 0)",
          border: "1px solid oklch(0.75 0.165 75 / 0.3)",
        }}
        data-ocid="brand.add_product.dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">
            Add New Product
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            Add a product to your Crownly catalogue for creators to promote.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="prod-name" className="text-sm font-medium">
              Product Name *
            </Label>
            <Input
              id="prod-name"
              placeholder="e.g. Whey Protein — Chocolate"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="bg-input border-border focus:border-gold"
              data-ocid="brand.add_product.name.input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="prod-price" className="text-sm font-medium">
              Price (₹) *
            </Label>
            <Input
              id="prod-price"
              type="number"
              placeholder="e.g. 1499"
              min="1"
              value={form.price}
              onChange={(e) =>
                setForm((p) => ({ ...p, price: e.target.value }))
              }
              className="bg-input border-border focus:border-gold"
              data-ocid="brand.add_product.price.input"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Commission Rate</Label>
              <span
                className="text-sm font-bold"
                style={{ color: "oklch(0.87 0.16 87)" }}
              >
                {form.commission}%
              </span>
            </div>
            <Slider
              min={10}
              max={30}
              step={1}
              value={[form.commission]}
              onValueChange={([v]) => setForm((p) => ({ ...p, commission: v }))}
              className="[&_[role=slider]]:border-gold [&_[role=slider]]:bg-gold"
              data-ocid="brand.add_product.commission.input"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>10% (minimum)</span>
              <span>30% (maximum)</span>
            </div>
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-border text-muted-foreground hover:text-foreground bg-transparent"
              data-ocid="brand.add_product.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="gold-gradient text-background font-bold hover:opacity-90"
              disabled={isPending}
              data-ocid="brand.add_product.submit_button"
            >
              {isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              {isPending ? "Adding..." : "Add Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
