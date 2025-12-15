import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/hero-section";
import { BrandShowcase } from "@/components/brand-showcase";
import { CategorySection } from "@/components/category-section";
import { ProductGrid } from "@/components/product-grid";
import type { Product } from "@shared/schema";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: featuredProducts, isLoading: featuredLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/featured"],
  });

  const { data: newArrivals, isLoading: arrivalsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/new"],
  });

  return (
    <div className="min-h-screen">
      <HeroSection />
      <BrandShowcase />

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2>
              <p className="text-muted-foreground mt-1">
                Our most popular styles this season
              </p>
            </div>
            <Link href="/shop">
              <Button variant="ghost" className="hidden md:flex" data-testid="link-view-all-featured">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <ProductGrid
            products={featuredProducts?.slice(0, 8) || []}
            isLoading={featuredLoading}
          />
          <div className="mt-8 text-center md:hidden">
            <Link href="/shop">
              <Button variant="outline" data-testid="link-view-all-featured-mobile">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <CategorySection />

      <section className="py-16 md:py-20 bg-card">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">New Arrivals</h2>
              <p className="text-muted-foreground mt-1">
                Fresh drops you don't want to miss
              </p>
            </div>
            <Link href="/shop?new=true">
              <Button variant="ghost" className="hidden md:flex" data-testid="link-view-all-new">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <ProductGrid
            products={newArrivals?.slice(0, 4) || []}
            isLoading={arrivalsLoading}
          />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-primary to-primary/80 p-8 md:p-12">
            <div className="relative z-10 max-w-lg">
              <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Get 15% Off Your First Order
              </h2>
              <p className="text-primary-foreground/80 mb-6">
                Sign up for our newsletter and receive exclusive access to sales, new arrivals, and member-only deals.
              </p>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  data-testid="input-promo-email"
                />
                <Button
                  variant="secondary"
                  size="lg"
                  className="px-6"
                  data-testid="button-promo-signup"
                >
                  Sign Up
                </Button>
              </div>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10">
              <svg viewBox="0 0 200 200" className="h-full w-full">
                <circle cx="150" cy="100" r="80" fill="currentColor" />
                <circle cx="50" cy="150" r="50" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
