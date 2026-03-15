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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAddProduct } from "@/hooks/useQueries";
import { Image, IndianRupee, Layers, Loader2, Tag, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const CATEGORIES = [
  "General",
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Food & Beverages",
  "Books",
  "Sports",
  "Toys",
  "Health & Beauty",
  "Automotive",
];

export function SellSheet() {
  const [open, setOpen] = useState(false);
  const [sellerName, setSellerName] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("General");

  const addProduct = useAddProduct();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sellerName.trim() || !productName.trim() || !price) return;

    try {
      await addProduct.mutateAsync({
        productName: productName.trim(),
        price: BigInt(Math.round(Number(price))),
        sellerName: sellerName.trim(),
        category,
        imageUrl: imageUrl.trim(),
      });
      toast.success(
        `Listed! Welcome to AJ Marketplace, ${sellerName.trim()}!`,
        {
          duration: 4000,
        },
      );
      setOpen(false);
      setSellerName("");
      setProductName("");
      setPrice("");
      setImageUrl("");
      setCategory("General");
    } catch {
      toast.error("Failed to list product. Please try again.");
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          data-ocid="sell.open_modal_button"
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold text-sm px-5 py-2 shadow-sm"
        >
          <Tag className="w-4 h-4 mr-2" />
          Sell Your Product
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="font-display text-2xl font-bold text-foreground">
            List a Product
          </SheetTitle>
          <SheetDescription className="text-muted-foreground">
            Fill in the details below to add your product to the marketplace.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label
              htmlFor="seller-name"
              className="font-display font-semibold text-sm"
            >
              <User className="w-3.5 h-3.5 inline mr-1.5" />
              Seller / Business Name
            </Label>
            <Input
              id="seller-name"
              data-ocid="sell.input"
              placeholder="e.g. Riya's Fashion Store"
              value={sellerName}
              onChange={(e) => setSellerName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="product-name"
              className="font-display font-semibold text-sm"
            >
              <Tag className="w-3.5 h-3.5 inline mr-1.5" />
              Product Name
            </Label>
            <Input
              id="product-name"
              data-ocid="product.input"
              placeholder="e.g. Handwoven Silk Saree"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="price"
              className="font-display font-semibold text-sm"
            >
              <IndianRupee className="w-3.5 h-3.5 inline mr-1.5" />
              Price (₹)
            </Label>
            <Input
              id="price"
              data-ocid="price.input"
              type="number"
              min="1"
              step="1"
              placeholder="499"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="category"
              className="font-display font-semibold text-sm"
            >
              <Layers className="w-3.5 h-3.5 inline mr-1.5" />
              Category
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger data-ocid="sell.select">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="image-url"
              className="font-display font-semibold text-sm"
            >
              <Image className="w-3.5 h-3.5 inline mr-1.5" />
              Image URL{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Input
              id="image-url"
              data-ocid="image.input"
              placeholder="https://example.com/product.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>

          {addProduct.isSuccess && (
            <p
              data-ocid="sell.success_state"
              className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2"
            >
              ✓ Product listed successfully!
            </p>
          )}

          <Button
            type="submit"
            data-ocid="sell.submit_button"
            disabled={addProduct.isPending}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-bold text-base py-3 h-auto"
          >
            {addProduct.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Listing…
              </>
            ) : (
              "List Product →"
            )}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
