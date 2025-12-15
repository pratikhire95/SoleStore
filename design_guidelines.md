# eCommerce Shoe Store - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium athletic eCommerce sites (Nike.com, Adidas.com, GOAT) with modern product showcase patterns and conversion-focused layouts.

## Core Design Principles
- **Visual-First Product Display**: Large, high-quality product imagery drives engagement
- **Brand Confidence**: Bold typography and generous whitespace convey premium quality
- **Conversion-Optimized**: Clear CTAs and streamlined shopping flows
- **Performance**: Fast loading with optimized images and animations

## Typography System
- **Headings**: Bold, contemporary sans-serif (Inter, Work Sans weight 600-800)
- **Product Names**: Medium weight (500-600), slightly larger for prominence
- **Body Text**: Regular weight (400), optimized for readability
- **Prices**: Bold (700), larger than surrounding text
- **CTAs**: Uppercase tracking, medium weight (600)

## Layout & Spacing
**Spacing Units**: Consistently use Tailwind units of 3, 4, 6, 8, 12, 16, 20, 24 for rhythm
- Container max-width: max-w-7xl
- Section padding: py-12 (mobile), py-20 (desktop)
- Card padding: p-4 to p-6
- Grid gaps: gap-4 to gap-8

## Page Structure

### Homepage Layout
1. **Hero Section** (80vh):
   - Full-width hero image featuring lifestyle shot of athletic shoes
   - Centered headline + subheadline overlay
   - Primary CTA button with blurred background (backdrop-blur-md)
   - No hover/active states on hero buttons

2. **Brand Showcase** (grid-cols-2 md:grid-cols-5):
   - Logo tiles for Nike, Adidas, New Balance, Sketchers, Puma
   - Clickable brand filters

3. **Featured Products Grid** (grid-cols-2 lg:grid-cols-4):
   - Product cards with hover lift effect
   - Image, brand, name, price layout

4. **New Arrivals Section**:
   - Horizontal scroll carousel (mobile)
   - 4-column grid (desktop)

5. **Shop by Category**:
   - 3-column grid with category images (Running, Basketball, Lifestyle)

### Product Listing Page
- **Sidebar Filters** (desktop): 280px fixed width with brand checkboxes, size selector, price range slider
- **Product Grid**: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 with gap-6
- **Sticky Filter Button** (mobile): Bottom-fixed filter toggle
- **Sort Dropdown**: Top-right alignment

### Product Detail Page
- **Two-Column Layout** (lg:grid-cols-2):
  - Left: Image gallery with thumbnails
  - Right: Product info, size selector, add to cart
- **Sticky Add to Cart** (mobile): Fixed bottom bar

### Shopping Cart
- **Slide-out Drawer** (fixed right-side, w-96 on desktop)
- Cart items list with quantity controls
- Sticky checkout button at bottom

## Component Library

### Product Card
- Image container: aspect-square with object-cover
- Hover: scale-105 transition
- Quick view button appears on hover (desktop)
- Brand badge in top-left corner

### Navigation
- **Sticky header** with backdrop-blur
- Logo left, search center, cart/account right
- Category mega-menu on hover (desktop)
- Hamburger menu (mobile)

### Buttons
- Primary CTA: Large padding (px-8 py-3), rounded-lg
- Secondary: Outlined variant
- Icon buttons: Circular, p-2 to p-3

### Forms
- Size selector: Grid of size buttons (outline + selected state)
- Search: Prominent with icon, rounded-full on desktop
- Filter checkboxes: Custom styled with brand accent on check

### Cards & Containers
- Product cards: rounded-xl with subtle shadow on hover
- Content containers: rounded-2xl for featured sections

## Images Strategy

### Required Images
1. **Hero Image**: Full-width lifestyle shot of person wearing athletic shoes in urban/athletic setting (1920x1080)
2. **Product Images**: Clean white background product shots, square format (800x800)
3. **Category Headers**: Action shots for Running (800x600), Basketball (800x600), Lifestyle (800x600)
4. **Brand Logos**: Nike swoosh, Adidas stripes, New Balance N, Sketchers S, Puma cat
5. **About/Footer**: Optional team or store interior (1200x800)

### Image Placement
- Hero: Full viewport width, object-cover with focus on shoes
- Products: Consistent square aspect ratio throughout
- Categories: Wide aspect ratio (4:3) with text overlay
- Thumbnails: Small square format (120x120)

## Animations
- **Product Cards**: Subtle scale on hover (scale-105, duration-200)
- **Cart Drawer**: Slide-in from right
- **Hero CTA**: Gentle pulse on load (once only)
- **Search**: Expand width on focus
- Avoid: Excessive scroll animations, parallax effects

## Accessibility
- Focus states: Clear 2px outline with offset
- Alt text: Descriptive product names + brand
- Keyboard navigation: Tab order follows visual hierarchy
- ARIA labels: Cart count, filter status, search

## Responsive Breakpoints
- Mobile: Full-width stacked layouts, bottom navigation
- Tablet (md): 2-3 column grids, visible filters
- Desktop (lg): 4-column grids, mega menus, sticky sidebars

**Production Note**: All images should use lazy loading, product images optimized to ~50-80KB, hero ~150KB max.