import { type User, type InsertUser, type Product, type CartItem, type InsertCartItem, type ProductFilter } from "@shared/schema";
import { randomUUID } from "crypto";

const productImages = [
  "/attached_assets/stock_images/athletic_running_sho_46884027.jpg",
  "/attached_assets/stock_images/athletic_running_sho_d53ad53b.jpg",
  "/attached_assets/stock_images/athletic_running_sho_b6c554af.jpg",
  "/attached_assets/stock_images/athletic_running_sho_3e146174.jpg",
  "/attached_assets/stock_images/athletic_running_sho_252f1dec.jpg",
  "/attached_assets/stock_images/athletic_running_sho_7af4309a.jpg",
  "/attached_assets/stock_images/athletic_running_sho_8c6c50ca.jpg",
  "/attached_assets/stock_images/athletic_running_sho_ce7a73c0.jpg",
  "/attached_assets/stock_images/athletic_running_sho_7ca6b44f.jpg",
  "/attached_assets/stock_images/athletic_running_sho_78b762db.jpg",
];

const products: Product[] = [
  {
    id: "1",
    name: "Air Max 270 React",
    brand: "Nike",
    category: "Lifestyle",
    price: 149.99,
    originalPrice: 189.99,
    description: "Combining two of Nike's most revolutionary technologies, the Air Max 270 React delivers an impossibly soft ride with a striking design.",
    images: [productImages[0], productImages[1], productImages[2]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Black", "White", "Red"],
    featured: true,
    newArrival: false,
    rating: 4.7,
    reviewCount: 324,
  },
  {
    id: "2",
    name: "Ultraboost 22",
    brand: "Adidas",
    category: "Running",
    price: 189.99,
    description: "Experience incredible energy return with every stride. The Ultraboost 22 features a Linear Energy Push system and Continental rubber outsole.",
    images: [productImages[1], productImages[0], productImages[3]],
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colors: ["Black", "White", "Blue"],
    featured: true,
    newArrival: true,
    rating: 4.8,
    reviewCount: 512,
  },
  {
    id: "3",
    name: "Fresh Foam 1080v12",
    brand: "New Balance",
    category: "Running",
    price: 164.99,
    description: "Plush comfort meets responsive performance. The 1080v12 features Fresh Foam X midsole cushioning and Hypoknit upper.",
    images: [productImages[2], productImages[4], productImages[5]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13],
    colors: ["Grey", "White", "Blue"],
    featured: true,
    newArrival: false,
    rating: 4.6,
    reviewCount: 287,
  },
  {
    id: "4",
    name: "Go Walk 6",
    brand: "Sketchers",
    category: "Walking",
    price: 79.99,
    originalPrice: 99.99,
    description: "Ultimate walking comfort with Goga Max insole technology. Lightweight and breathable design for all-day wear.",
    images: [productImages[3], productImages[6], productImages[7]],
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Black", "White", "Grey"],
    featured: false,
    newArrival: false,
    rating: 4.5,
    reviewCount: 1203,
  },
  {
    id: "5",
    name: "RS-X Reinvention",
    brand: "Puma",
    category: "Lifestyle",
    price: 109.99,
    description: "Bold chunky sneaker with retro-futuristic design. Features RS cushioning technology for superior comfort.",
    images: [productImages[4], productImages[8], productImages[9]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colors: ["Multi", "Black", "White"],
    featured: true,
    newArrival: true,
    rating: 4.4,
    reviewCount: 178,
  },
  {
    id: "6",
    name: "ZoomX Vaporfly Next% 2",
    brand: "Nike",
    category: "Running",
    price: 249.99,
    description: "The racing shoe that changed the game. ZoomX foam and carbon fiber plate deliver unprecedented energy return.",
    images: [productImages[5], productImages[0], productImages[1]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Green", "Orange", "Black"],
    featured: true,
    newArrival: true,
    rating: 4.9,
    reviewCount: 156,
  },
  {
    id: "7",
    name: "Forum Low",
    brand: "Adidas",
    category: "Lifestyle",
    price: 99.99,
    description: "A basketball icon returns. The Forum Low brings heritage style with modern comfort.",
    images: [productImages[6], productImages[2], productImages[3]],
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colors: ["White", "Blue", "Red"],
    featured: false,
    newArrival: false,
    rating: 4.6,
    reviewCount: 423,
  },
  {
    id: "8",
    name: "574 Classic",
    brand: "New Balance",
    category: "Lifestyle",
    price: 89.99,
    description: "The iconic 574 silhouette with ENCAP midsole technology. A timeless classic that pairs with everything.",
    images: [productImages[7], productImages[4], productImages[5]],
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
    colors: ["Grey", "Black", "Blue"],
    featured: true,
    newArrival: false,
    rating: 4.7,
    reviewCount: 892,
  },
  {
    id: "9",
    name: "LeBron XX",
    brand: "Nike",
    category: "Basketball",
    price: 199.99,
    description: "LeBron's 20th signature shoe delivers Zoom Air cushioning and a locked-in fit for explosive performance.",
    images: [productImages[8], productImages[6], productImages[7]],
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13],
    colors: ["Black", "Red", "White"],
    featured: true,
    newArrival: true,
    rating: 4.8,
    reviewCount: 234,
  },
  {
    id: "10",
    name: "Harden Vol. 7",
    brand: "Adidas",
    category: "Basketball",
    price: 159.99,
    originalPrice: 179.99,
    description: "Step-back ready with Lightstrike cushioning and full-length Boost.",
    images: [productImages[9], productImages[8], productImages[0]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colors: ["Red", "Black", "White"],
    featured: false,
    newArrival: true,
    rating: 4.5,
    reviewCount: 167,
  },
  {
    id: "11",
    name: "Max Cushioning Elite",
    brand: "Sketchers",
    category: "Running",
    price: 139.99,
    description: "Maximum cushioning meets high-performance design. Goodyear rubber outsole for exceptional durability.",
    images: [productImages[0], productImages[9], productImages[1]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Black", "Blue", "Grey"],
    featured: false,
    newArrival: false,
    rating: 4.4,
    reviewCount: 345,
  },
  {
    id: "12",
    name: "Suede Classic XXI",
    brand: "Puma",
    category: "Lifestyle",
    price: 74.99,
    description: "The legendary Suede, updated for modern times. Premium suede upper with the iconic Formstrip.",
    images: [productImages[1], productImages[2], productImages[3]],
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Black", "Red", "Blue"],
    featured: false,
    newArrival: false,
    rating: 4.6,
    reviewCount: 678,
  },
  {
    id: "13",
    name: "Air Jordan 1 Retro High",
    brand: "Nike",
    category: "Basketball",
    price: 179.99,
    description: "The shoe that started it all. Premium leather construction and Air cushioning for iconic style.",
    images: [productImages[2], productImages[4], productImages[6]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13],
    colors: ["Red", "Black", "White"],
    featured: true,
    newArrival: false,
    rating: 4.9,
    reviewCount: 1567,
  },
  {
    id: "14",
    name: "NMD_R1",
    brand: "Adidas",
    category: "Lifestyle",
    price: 149.99,
    description: "Street-ready style with Boost cushioning. The NMD_R1 combines heritage design with modern technology.",
    images: [productImages[3], productImages[5], productImages[7]],
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colors: ["Black", "White", "Grey"],
    featured: false,
    newArrival: true,
    rating: 4.5,
    reviewCount: 567,
  },
  {
    id: "15",
    name: "FuelCell Rebel v3",
    brand: "New Balance",
    category: "Running",
    price: 139.99,
    description: "Lightweight speed demon with FuelCell midsole. Perfect for tempo runs and race day performance.",
    images: [productImages[4], productImages[6], productImages[8]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Orange", "Black", "White"],
    featured: false,
    newArrival: true,
    rating: 4.7,
    reviewCount: 234,
  },
  {
    id: "16",
    name: "Velocity Nitro 2",
    brand: "Puma",
    category: "Running",
    price: 129.99,
    description: "Nitrogen-infused NITRO foam for responsive cushioning. A versatile running shoe for training and racing.",
    images: [productImages[5], productImages[7], productImages[9]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colors: ["Blue", "Black", "Green"],
    featured: false,
    newArrival: false,
    rating: 4.5,
    reviewCount: 189,
  },
  {
    id: "17",
    name: "D'Lites Fresh Start",
    brand: "Sketchers",
    category: "Lifestyle",
    price: 69.99,
    description: "The chunky sneaker that defined a generation. Memory foam comfort with iconic styling.",
    images: [productImages[6], productImages[0], productImages[2]],
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11],
    colors: ["White", "Black", "Pink"],
    featured: false,
    newArrival: false,
    rating: 4.3,
    reviewCount: 2341,
  },
  {
    id: "18",
    name: "Pegasus 40",
    brand: "Nike",
    category: "Running",
    price: 129.99,
    description: "The workhorse running shoe, perfected. React foam and Zoom Air deliver responsive cushioning mile after mile.",
    images: [productImages[7], productImages[1], productImages[3]],
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13],
    colors: ["Black", "White", "Blue"],
    featured: true,
    newArrival: false,
    rating: 4.8,
    reviewCount: 789,
  },
  {
    id: "19",
    name: "Metcon 8",
    brand: "Nike",
    category: "Training",
    price: 129.99,
    description: "Built for the toughest training sessions. Stable platform, durable construction, and React foam.",
    images: [productImages[8], productImages[2], productImages[4]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Black", "White", "Red"],
    featured: false,
    newArrival: false,
    rating: 4.7,
    reviewCount: 456,
  },
  {
    id: "20",
    name: "Dropset Trainer",
    brand: "Adidas",
    category: "Training",
    price: 119.99,
    description: "Versatile training shoe with Bounce cushioning. Designed for lifting, HIIT, and everything in between.",
    images: [productImages[9], productImages[3], productImages[5]],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colors: ["Black", "Grey", "Blue"],
    featured: false,
    newArrival: true,
    rating: 4.4,
    reviewCount: 234,
  },
];

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getFeaturedProducts(): Promise<Product[]>;
  getNewArrivals(): Promise<Product[]>;
  filterProducts(filter: ProductFilter): Promise<Product[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    
    products.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.featured);
  }

  async getNewArrivals(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.newArrival);
  }

  async filterProducts(filter: ProductFilter): Promise<Product[]> {
    let result = Array.from(this.products.values());

    if (filter.brands?.length) {
      result = result.filter(p => filter.brands!.includes(p.brand));
    }

    if (filter.categories?.length) {
      result = result.filter(p => filter.categories!.includes(p.category));
    }

    if (filter.sizes?.length) {
      result = result.filter(p => p.sizes.some(s => filter.sizes!.includes(s)));
    }

    if (filter.colors?.length) {
      result = result.filter(p => p.colors.some(c => filter.colors!.includes(c)));
    }

    if (filter.minPrice !== undefined) {
      result = result.filter(p => p.price >= filter.minPrice!);
    }

    if (filter.maxPrice !== undefined) {
      result = result.filter(p => p.price <= filter.maxPrice!);
    }

    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.brand.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }
}

export const storage = new MemStorage();
