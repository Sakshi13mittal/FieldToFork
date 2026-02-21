# FieldToFork - Farm Direct Marketplace

A modern web application connecting farmers directly with buyers, eliminating middlemen and enabling fair, transparent agricultural commerce.

## 🌾 Project Overview

FieldToFork solves the agricultural supply chain problem by:
- **Farmers**: Sell directly to buyers, set own prices, manage inventory, track sales
- **Buyers**: Discover fresh local produce, chat with farmers, support sustainable agriculture
- **Platform**: Transparent pricing, secure payments, real-time messaging, community ratings

## 🎨 Design & Aesthetic

**Theme**: Organic & Earthy
- **Colors**: Sage green (#7FAA63) accents on warm earth tones, cream backgrounds
- **Typography**: Playfair Display (elegant headlines) + Outfit (readable body text)
- **Mood**: Trustworthy, authentic, community-focused
- **Key Element**: Direct farmer-buyer connection with transparent supply chain

## 🚀 Features Implemented

### For Buyers
- ✅ Product discovery with search and category filters
- ✅ Featured farmers showcase with ratings
- ✅ Shopping cart with quantity management
- ✅ Secure checkout flow (3-step: shipping → payment → confirmation)
- ✅ Order tracking and history
- ✅ Direct messaging with farmers
- ✅ Product reviews and ratings system
- ✅ Responsive design (mobile-first)

### For Farmers
- ✅ Farmer dashboard with key metrics
- ✅ Product management (add/edit/delete)
- ✅ Sales analytics with trends
- ✅ Order management and fulfillment tracking
- ✅ Customer messaging
- ✅ Performance metrics and ratings

### Core Platform Features
- ✅ Role-based authentication (Farmer/Buyer signup flow)
- ✅ User profiles and avatars
- ✅ Real-time messaging system
- ✅ Order management
- ✅ Reviews and rating system
- ✅ API routes for all major functionality

## 📁 Project Structure

```
/workspace/web/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home page
│   │   ├── login/                # Login page
│   │   ├── signup/               # Signup with role selection
│   │   ├── buyer/
│   │   │   ├── discover/         # Product discovery
│   │   │   ├── cart/             # Shopping cart
│   │   │   ├── checkout/         # Checkout flow
│   │   │   ├── orders/           # Order history
│   │   │   ├── messages/         # Messaging
│   │   │   └── review/[orderId]/ # Reviews
│   │   ├── farmer/
│   │   │   ├── dashboard/        # Farmer dashboard
│   │   │   ├── analytics/        # Sales analytics
│   │   │   └── messages/         # Messaging
│   │   ├── api/
│   │   │   ├── health/           # Health check
│   │   │   ├── products/         # Product API
│   │   │   ├── orders/           # Order API
│   │   │   ├── reviews/          # Review API
│   │   │   └── messages/         # Message API
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles
│   │   └── theme.css             # Theme variables
│   ├── components/
│   │   ├── ui/                   # shadcn UI components
│   │   ├── theme-switcher.tsx    # Dark/light toggle
│   │   └── auth-provider.tsx     # Auth context
│   ├── hooks/                    # Custom React hooks
│   ├── lib/
│   │   ├── supabase/             # Supabase client
│   │   └── utils.ts              # Utility functions
│   └── config/                   # Site configuration
├── DATABASE_SCHEMA.md            # Database setup guide
├── package.json
└── next.config.ts

```

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5.x (strict mode)
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui + Radix UI primitives
- **Animation**: Framer Motion
- **Forms**: React Hook Form
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (for backend)

### Installation

```bash
cd /workspace/web
npm install
```

### Environment Setup

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
SUPABASE_STORAGE_BUCKET=fieldtofork-uploads
```

### Database Setup

1. Execute SQL queries from `DATABASE_SCHEMA.md` in your Supabase SQL Editor
2. Create storage bucket `fieldtofork-uploads` with folders: `products/`, `avatars/`, `farms/`

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage Guide

### For Buyers

1. **Sign Up**: Click "Get Started" → Select "I'm a Buyer" → Enter details
2. **Discover Products**: Browse farmers and products on the discovery page
3. **Add to Cart**: Click "Add to Cart" on products
4. **Checkout**: Review cart → Enter shipping → Payment → Confirmation
5. **Track Orders**: View order history and status
6. **Message Farmers**: Ask questions directly
7. **Leave Reviews**: Rate products after delivery

### For Farmers

1. **Sign Up**: Click "Get Started" → Select "I'm a Farmer" → Enter details
2. **Add Products**: Go to Dashboard → Click "Add Product" → Enter details
3. **View Orders**: See incoming orders and manage fulfillment
4. **Track Analytics**: Visit Analytics page for sales trends and top products
5. **Message Buyers**: Respond to inquiries and provide updates
6. **Monitor Ratings**: Track your farm rating and reviews

## 🔐 Security

- ✅ Row Level Security (RLS) enabled on all database tables
- ✅ Role-based access control (Farmer/Buyer)
- ✅ Secure authentication with Supabase Auth
- ✅ Password hashing and email verification
- ✅ HTTPS-only communication
- ✅ Environment variables for sensitive data

## 📊 API Routes

### Public Routes
- `GET /api/health` - Health check
- `GET /api/products?category=vegetables&search=tomato` - Get products
- `GET /api/reviews?farmerId=123` - Get reviews

### Authenticated Routes
- `POST /api/products` - Create product (Farmers only)
- `POST /api/orders` - Create order (Buyers only)
- `POST /api/messages` - Send message
- `GET /api/orders?userId=123` - Get user orders
- `GET /api/messages?conversationId=123` - Get messages

## 🎯 Key Pages

| Page | Route | Users |
|------|-------|-------|
| Home | `/` | Public |
| Sign Up | `/signup` | Public |
| Login | `/login` | Public |
| Product Discovery | `/buyer/discover` | Buyers |
| Shopping Cart | `/buyer/cart` | Buyers |
| Checkout | `/buyer/checkout` | Buyers |
| Orders | `/buyer/orders` | Buyers |
| Messages | `/buyer/messages` | Both |
| Farmer Dashboard | `/farmer/dashboard` | Farmers |
| Analytics | `/farmer/analytics` | Farmers |

## 🌙 Dark Mode

Toggle between light and dark mode using the theme switcher in the header. Theme preference is saved to localStorage.

## 📱 Responsive Design

- Mobile-first approach
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly buttons and interactions
- Optimized for all screen sizes

## 🧪 Testing

Run lint checks:
```bash
npm run lint
```

Build for production:
```bash
npm run build
```

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

```bash
docker build -t fieldtofork .
docker run -p 3000:3000 fieldtofork
```

### Environment Variables for Production

Set these in your hosting platform:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_STORAGE_BUCKET`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🆘 Support

- **Email**: support@fieldtofork.local
- **Issues**: GitHub Issues
- **Documentation**: Check `/docs` folder

## 🗺 Roadmap

### Phase 2
- Real-time notifications
- Advanced search filters
- Map-based farmer discovery
- Subscription management
- Admin dashboard
- Analytics for farmers

### Phase 3
- Mobile app (React Native)
- Live chat support
- Farmer training resources
- Quality certification system
- Seasonal product calendar

### Phase 4
- B2B wholesale ordering
- Bulk discounts
- Logistics optimization
- Supply chain transparency NFT
- Carbon tracking

## 🎉 Credits

Built with ❤️ by Raccoon AI using modern web technologies.

---

**FieldToFork**: Connecting Farmers Directly to Buyers. Fresh. Fair. Transparent.
