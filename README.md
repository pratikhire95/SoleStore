# Sole Haven - E-commerce Shoe Store

A modern, full-stack e-commerce application for shoes built with React, TypeScript, Express, and PostgreSQL.

## Features

- 🛍️ Product catalog with filtering and search
- 🛒 Shopping cart functionality
- 📱 Responsive design with dark/light theme
- 🔍 Advanced product filtering (brand, category, size, color, price)
- ⭐ Product ratings and reviews
- 🎨 Modern UI with Tailwind CSS and Radix UI components
- Added testing commit

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Radix UI for components
- Wouter for routing
- TanStack Query for data fetching
- Framer Motion for animations

### Backend
- Node.js with Express
- TypeScript
- Drizzle ORM with PostgreSQL
- Session-based authentication
- RESTful API design

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd sole-haven
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/sole_haven
SESSION_SECRET=your-session-secret-key
NODE_ENV=development
```

4. Set up the database:
```bash
npm run db:push
```

5. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Deployment

### Building for Production

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

### Deployment Platforms

This application is ready to deploy on various platforms:

#### Vercel
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

#### Railway/Render
1. Connect your GitHub repository
2. Set environment variables
3. Use the build command: `npm run build`
4. Use the start command: `npm start`

#### Heroku
1. Create a Heroku app
2. Set environment variables
3. Deploy using Git or GitHub integration

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── lib/            # Utilities and context
│   │   └── hooks/          # Custom React hooks
├── server/                 # Backend Express application
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Database operations
├── shared/                 # Shared TypeScript types
└── script/                # Build scripts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - Run TypeScript type checking
- `npm run db:push` - Push database schema changes

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Secret key for session encryption
- `NODE_ENV` - Environment (development/production)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and type checking
5. Submit a pull request

## License

MIT License - see LICENSE file for details

# SoleStore