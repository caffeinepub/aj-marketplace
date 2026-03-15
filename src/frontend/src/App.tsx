import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Shield, ShoppingBag, Sparkles } from "lucide-react";
import { ProductCard } from "./components/ProductCard";
import { SellSheet } from "./components/SellSheet";
import { useGetProducts } from "./hooks/useQueries";

const queryClient = new QueryClient();

function MarketplaceContent() {
  const { data: products, isLoading, isError } = useGetProducts();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border shadow-xs">
        <div className="container max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-sm">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg leading-none text-foreground">
                AJ Multi-Vendor
              </h1>
              <p className="font-body text-xs text-muted-foreground leading-none mt-0.5">
                Marketplace
              </p>
            </div>
          </div>
          <SellSheet />
        </div>
      </header>

      {/* Hero banner */}
      <section className="relative bg-foreground overflow-hidden noise-bg">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 60% 50%, oklch(0.68 0.22 48), transparent), radial-gradient(ellipse 50% 80% at 20% 80%, oklch(0.40 0.18 280), transparent)",
          }}
        />
        <div className="relative container max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary border border-primary/30 rounded-full px-3 py-1 text-xs font-display font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              India's Community Marketplace
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
              Buy & Sell <span className="text-primary">Everything</span>
            </h2>
            <p className="mt-3 text-white/70 font-body text-base sm:text-lg max-w-xl">
              Discover unique products from local sellers across India. List
              your items in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl text-foreground">
            🛒 Shop All Items
          </h2>
          {products && products.length > 0 && (
            <p className="text-sm text-muted-foreground font-body">
              {products.length} listing{products.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Loading */}
        {isLoading && (
          <div
            data-ocid="shop.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {Array.from({ length: 6 }, (_, i) => `skeleton-${i}`).map(
              (skeletonKey) => (
                <div
                  key={skeletonKey}
                  className="rounded-xl overflow-hidden border border-border/40"
                >
                  <Skeleton className="aspect-[4/3] w-full" />
                  <div className="p-4 space-y-3">
                    <Skeleton className="h-5 w-4/5" />
                    <Skeleton className="h-4 w-2/5" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>
              ),
            )}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div
            data-ocid="shop.error_state"
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              Something went wrong
            </h3>
            <p className="text-muted-foreground text-sm">
              Unable to load products. Please refresh the page.
            </p>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && products && products.length === 0 && (
          <div
            data-ocid="shop.empty_state"
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-5 border-2 border-primary/20">
              <ShoppingBag className="w-10 h-10 text-primary" />
            </div>
            <h3 className="font-display font-bold text-2xl text-foreground mb-2">
              No products listed yet
            </h3>
            <p className="text-muted-foreground text-base mb-6 max-w-xs">
              Be the first to sell! List your product and reach thousands of
              buyers.
            </p>
            <SellSheet />
          </div>
        )}

        {/* Product grid */}
        {!isLoading && !isError && products && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <ProductCard
                key={String(product.id)}
                product={product}
                index={index}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-primary" />
            <span className="font-display font-semibold text-foreground">
              AJ Marketplace
            </span>
            <span>— trusted by sellers across India</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      <Toaster richColors position="bottom-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MarketplaceContent />
    </QueryClientProvider>
  );
}
