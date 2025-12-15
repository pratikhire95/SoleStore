import { useState } from "react";
import { Filter, X, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { brands, categories, sizes, colors, type ProductFilter } from "@shared/schema";

interface ProductFiltersProps {
  filters: ProductFilter;
  onFiltersChange: (filters: ProductFilter) => void;
}

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="flex w-full items-center justify-between py-3">
        <span className="text-sm font-semibold">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-4">{children}</CollapsibleContent>
    </Collapsible>
  );
}

function FilterContent({
  filters,
  onFiltersChange,
}: ProductFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.minPrice || 0,
    filters.maxPrice || 500,
  ]);

  const handleBrandChange = (brand: (typeof brands)[number], checked: boolean) => {
    const currentBrands = filters.brands || [];
    const newBrands = checked
      ? [...currentBrands, brand]
      : currentBrands.filter((b) => b !== brand);
    onFiltersChange({ ...filters, brands: newBrands.length ? newBrands : undefined });
  };

  const handleCategoryChange = (category: (typeof categories)[number], checked: boolean) => {
    const currentCategories = filters.categories || [];
    const newCategories = checked
      ? [...currentCategories, category]
      : currentCategories.filter((c) => c !== category);
    onFiltersChange({ ...filters, categories: newCategories.length ? newCategories : undefined });
  };

  const handleSizeChange = (size: number, checked: boolean) => {
    const currentSizes = filters.sizes || [];
    const newSizes = checked
      ? [...currentSizes, size]
      : currentSizes.filter((s) => s !== size);
    onFiltersChange({ ...filters, sizes: newSizes.length ? newSizes : undefined });
  };

  const handleColorChange = (color: (typeof colors)[number], checked: boolean) => {
    const currentColors = filters.colors || [];
    const newColors = checked
      ? [...currentColors, color]
      : currentColors.filter((c) => c !== color);
    onFiltersChange({ ...filters, colors: newColors.length ? newColors : undefined });
  };

  const handlePriceChange = (values: number[]) => {
    setPriceRange([values[0], values[1]]);
  };

  const handlePriceCommit = () => {
    onFiltersChange({
      ...filters,
      minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
      maxPrice: priceRange[1] < 500 ? priceRange[1] : undefined,
    });
  };

  const clearFilters = () => {
    setPriceRange([0, 500]);
    onFiltersChange({});
  };

  const activeFilterCount =
    (filters.brands?.length || 0) +
    (filters.categories?.length || 0) +
    (filters.sizes?.length || 0) +
    (filters.colors?.length || 0) +
    (filters.minPrice ? 1 : 0) +
    (filters.maxPrice ? 1 : 0);

  return (
    <div className="space-y-2">
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between pb-2">
          <span className="text-sm text-muted-foreground">
            {activeFilterCount} active filter{activeFilterCount !== 1 ? "s" : ""}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-auto p-0 text-primary"
            data-testid="button-clear-filters"
          >
            Clear all
          </Button>
        </div>
      )}

      <Separator />

      <FilterSection title="Brand">
        <div className="space-y-2">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brands?.includes(brand) || false}
                onCheckedChange={(checked) => handleBrandChange(brand, !!checked)}
                data-testid={`checkbox-brand-${brand.toLowerCase().replace(" ", "-")}`}
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>

      <Separator />

      <FilterSection title="Category">
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center gap-2">
              <Checkbox
                id={`category-${category}`}
                checked={filters.categories?.includes(category) || false}
                onCheckedChange={(checked) => handleCategoryChange(category, !!checked)}
                data-testid={`checkbox-category-${category.toLowerCase()}`}
              />
              <Label htmlFor={`category-${category}`} className="text-sm cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>

      <Separator />

      <FilterSection title="Size">
        <div className="grid grid-cols-4 gap-2">
          {sizes.map((size) => (
            <Button
              key={size}
              variant={filters.sizes?.includes(size) ? "default" : "outline"}
              size="sm"
              className="h-9"
              onClick={() => handleSizeChange(size, !filters.sizes?.includes(size))}
              data-testid={`button-size-${size}`}
            >
              {size}
            </Button>
          ))}
        </div>
      </FilterSection>

      <Separator />

      <FilterSection title="Color">
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <Badge
              key={color}
              variant={filters.colors?.includes(color) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => handleColorChange(color, !filters.colors?.includes(color))}
              data-testid={`badge-color-${color.toLowerCase()}`}
            >
              {color}
            </Badge>
          ))}
        </div>
      </FilterSection>

      <Separator />

      <FilterSection title="Price Range">
        <div className="space-y-4 pt-2">
          <Slider
            value={priceRange}
            onValueChange={handlePriceChange}
            onValueCommit={handlePriceCommit}
            min={0}
            max={500}
            step={10}
            className="w-full"
            data-testid="slider-price"
          />
          <div className="flex items-center justify-between text-sm">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>
    </div>
  );
}

export function ProductFilters({ filters, onFiltersChange }: ProductFiltersProps) {
  const activeFilterCount =
    (filters.brands?.length || 0) +
    (filters.categories?.length || 0) +
    (filters.sizes?.length || 0) +
    (filters.colors?.length || 0) +
    (filters.minPrice ? 1 : 0) +
    (filters.maxPrice ? 1 : 0);

  return (
    <>
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-20">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          <FilterContent filters={filters} onFiltersChange={onFiltersChange} />
        </div>
      </div>

      <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="w-full" size="lg" data-testid="button-mobile-filters">
              <Filter className="mr-2 h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl">
            <SheetHeader className="mb-4">
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto h-[calc(100%-60px)]">
              <FilterContent filters={filters} onFiltersChange={onFiltersChange} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
