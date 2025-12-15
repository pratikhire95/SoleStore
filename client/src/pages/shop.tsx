import { useState, useMemo, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ProductGrid } from "@/components/product-grid";
import { ProductFilters } from "@/components/product-filters";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Product, ProductFilter } from "@shared/schema";

export default function Shop() {
  const searchString = useSearch();
  const [, setLocation] = useLocation();

  const parseFiltersFromUrl = (): ProductFilter => {
    const params = new URLSearchParams(searchString);
    const filters: ProductFilter = {};

    const brand = params.get("brand");
    if (brand) filters.brands = [brand as ProductFilter["brands"][number][number]];

    const category = params.get("category");
    if (category) filters.categories = [category as ProductFilter["categories"][number][number]];

    const search = params.get("search");
    if (search) filters.search = search;

    return filters;
  };

  const [filters, setFilters] = useState<ProductFilter>(parseFiltersFromUrl);
  const [sortBy, setSortBy] = useState<ProductFilter["sortBy"]>("popular");

  useEffect(() => {
    setFilters(parseFiltersFromUrl());
  }, [searchString]);

  const { data: allProducts, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = useMemo(() => {
    if (!allProducts) return [];

    let result = [...allProducts];

    if (filters.brands?.length) {
      result = result.filter((p) => filters.brands!.includes(p.brand));
    }

    if (filters.categories?.length) {
      result = result.filter((p) => filters.categories!.includes(p.category));
    }

    if (filters.sizes?.length) {
      result = result.filter((p) => p.sizes.some((s) => filters.sizes!.includes(s)));
    }

    if (filters.colors?.length) {
      result = result.filter((p) => p.colors.some((c) => filters.colors!.includes(c)));
    }

    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= filters.maxPrice!);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.brand.toLowerCase().includes(searchLower) ||
          p.category.toLowerCase().includes(searchLower)
      );
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
        break;
      case "popular":
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return result;
  }, [allProducts, filters, sortBy]);

  const pageTitle = useMemo(() => {
    if (filters.brands?.length === 1) return filters.brands[0];
    if (filters.categories?.length === 1) return filters.categories[0];
    if (filters.search) return `Search: "${filters.search}"`;
    return "All Shoes";
  }, [filters]);

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">{pageTitle}</h1>
          <p className="text-muted-foreground mt-1">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex gap-8">
          <ProductFilters filters={filters} onFiltersChange={setFilters} />

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div className="hidden lg:block" />
              <Select
                value={sortBy || "popular"}
                onValueChange={(value) => setSortBy(value as ProductFilter["sortBy"])}
              >
                <SelectTrigger className="w-[180px]" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <ProductGrid
              products={filteredProducts}
              isLoading={isLoading}
              emptyMessage={
                filters.search
                  ? `No results for "${filters.search}"`
                  : "No products match your filters"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
