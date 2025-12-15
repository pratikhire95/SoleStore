import { Link } from "wouter";
import runningImage from "@assets/stock_images/person_running_weari_de71b9b3.jpg";
import basketballImage from "@assets/stock_images/basketball_player_sh_81dcdca7.jpg";
import lifestyleImage from "@assets/stock_images/lifestyle_casual_sne_d7c90797.jpg";

const categories = [
  {
    name: "Running",
    description: "Built for speed and endurance",
    image: runningImage,
    href: "/shop?category=Running",
  },
  {
    name: "Basketball",
    description: "Court-ready performance",
    image: basketballImage,
    href: "/shop?category=Basketball",
  },
  {
    name: "Lifestyle",
    description: "Everyday style and comfort",
    image: lifestyleImage,
    href: "/shop?category=Lifestyle",
  },
];

export function CategorySection() {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold">Shop By Category</h2>
          <p className="text-muted-foreground mt-2">
            Find the perfect shoes for your lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href}>
              <div
                className="group relative h-80 overflow-hidden rounded-2xl cursor-pointer"
                data-testid={`link-category-${category.name.toLowerCase()}`}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white">{category.name}</h3>
                  <p className="text-white/80 text-sm mt-1">{category.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
