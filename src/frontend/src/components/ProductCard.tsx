import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Store, Tag } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "../backend.d";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const handleBuy = () => {
    toast.success(`Connecting you to ${product.sellerName}…`, {
      duration: 3000,
      icon: "🛒",
    });
  };

  const cardIdx = index + 1;

  return (
    <article
      data-ocid={`product.card.${cardIdx}`}
      className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col border border-border/40"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.productName}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
              const placeholder = e.currentTarget
                .nextElementSibling as HTMLElement;
              if (placeholder) placeholder.style.display = "flex";
            }}
          />
        ) : null}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-secondary to-muted text-muted-foreground ${
            product.imageUrl ? "hidden" : "flex"
          }`}
        >
          <Tag className="w-10 h-10 opacity-30 mb-2" />
          <span className="text-xs opacity-50">No image</span>
        </div>

        {/* Category badge */}
        <Badge className="absolute top-3 left-3 bg-foreground/80 text-background text-xs font-display font-medium backdrop-blur-sm">
          {product.category}
        </Badge>

        {/* Price ribbon */}
        <div className="absolute bottom-0 right-0 bg-primary text-primary-foreground font-display font-bold text-base px-3 py-1.5 rounded-tl-xl">
          ₹{Number(product.price).toLocaleString("en-IN")}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex-1">
          <h3 className="font-display font-bold text-lg leading-snug text-card-foreground line-clamp-2">
            {product.productName}
          </h3>
          <div className="flex items-center gap-1.5 mt-1.5 text-muted-foreground">
            <Store className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-sm truncate">{product.sellerName}</span>
          </div>
        </div>

        <Button
          data-ocid={`product.buy_button.${cardIdx}`}
          onClick={handleBuy}
          className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/20 font-display font-semibold transition-all duration-200 h-10"
          variant="ghost"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Buy from {product.sellerName}
        </Button>
      </div>
    </article>
  );
}
