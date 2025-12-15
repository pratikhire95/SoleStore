import { Link } from "wouter";
import type { Brand } from "@shared/schema";

const brandData: { name: Brand; logo: string; color: string }[] = [
  { name: "Nike", logo: "NIKE", color: "hover:text-orange-500" },
  { name: "Adidas", logo: "ADIDAS", color: "hover:text-blue-500" },
  { name: "New Balance", logo: "NEW BALANCE", color: "hover:text-red-500" },
  { name: "Sketchers", logo: "SKETCHERS", color: "hover:text-blue-600" },
  { name: "Puma", logo: "PUMA", color: "hover:text-green-500" },
];

export function BrandShowcase() {
  return (
    <section className="py-12 bg-card">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">
          Shop By Brand
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {brandData.map((brand) => (
            <Link key={brand.name} href={`/shop?brand=${encodeURIComponent(brand.name)}`}>
              <div
                className={`flex items-center justify-center h-24 rounded-xl bg-background border border-border transition-all duration-200 hover-elevate active-elevate-2 cursor-pointer ${brand.color}`}
                data-testid={`link-brand-${brand.name.toLowerCase().replace(" ", "-")}`}
              >
                <span className="text-lg md:text-xl font-bold tracking-tight text-muted-foreground transition-colors">
                  {brand.logo}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
