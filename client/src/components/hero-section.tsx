import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/stock_images/person_running_weari_de71b9b3.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Athletic runner wearing premium sneakers"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
            New Collection 2025
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Step Into
            <br />
            <span className="text-primary">Greatness</span>
          </h1>
          <p className="text-lg text-white/80 mb-8 max-w-lg">
            Discover premium athletic footwear from the world's top brands.
            Performance, style, and comfort in every step.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/shop">
              <Button
                size="lg"
                className="rounded-lg px-8 py-6 text-base font-semibold bg-primary text-primary-foreground border border-primary-border"
                data-testid="button-hero-shop"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/shop?category=Running">
              <Button
                variant="outline"
                size="lg"
                className="rounded-lg px-8 py-6 text-base font-semibold bg-white/10 backdrop-blur-md border-white/30 text-white"
                data-testid="button-hero-running"
              >
                Explore Running
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all ${
              i === 0 ? "w-8 bg-primary" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
