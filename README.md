# 🌾 FieldToFork - Farm Direct Marketplace

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4)
![Status](https://img.shields.io/badge/status-production%20ready-success)

> **Connect farmers directly with buyers. Eliminate middlemen. Fair prices. Transparent supply chain.**

A modern, full-stack marketplace platform that empowers farmers to sell directly to consumers, enabling fair pricing and supporting sustainable agriculture.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Environment Setup](#environment-setup)
- [Database Schema](#database-schema)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Design System](#design-system)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

FieldToFork solves the agricultural supply chain problem:

| Problem | Solution |
|---------|----------|
| **Farmers earn 20-30% less** due to middlemen | **Direct sales** - Keep 100% of fair prices |
| **Consumers pay 40% more** for produce | **Lower prices** - No intermediary markups |
| **Limited market access** for small farms | **Wide reach** - Find buyers nationally |
| **Lack of transparency** in sourcing | **Direct connection** - Know your farmer |

### Impact
- ✅ Fair pricing for farmers and buyers
- ✅ Fresh, quality produce directly to consumers
- ✅ Transparent supply chain
- ✅ Support for sustainable farming practices
- ✅ Community-driven agriculture marketplace

---

## ✨ Features

### 🛍️ For Buyers

- **Smart Product Discovery**
  - Search by product name or farmer
  - Filter by category (Vegetables, Fruits, Grains)
  - Featured farmers showcase with ratings
  - Real-time availability status

- **Seamless Shopping**
  - Add products to cart with quantity management
  - Persistent cart across sessions
  - Real-time price and tax calculation
  - Free delivery indicator

- **Secure Checkout**
  - 3-step checkout process (Shipping → Payment → Confirmation)
  - Address validation
  - Order confirmation with unique ID
  - Secure payment processing ready

- **Order Management**
  - View all orders with detailed information
  - Real-time status tracking (Pending → In Transit → Delivered)
  - Order history with filters
  - Quick order actions (Track, Message, Review)

- **Community Features**
  - Direct messaging with farmers
  - Ask questions before purchasing
  - Leave 5-star reviews and feedback
  - Read community ratings
  - Track farmer performance

### 👨‍🌾 For Farmers

- **Business Dashboard**
  - Key metrics at a glance (Total Orders, Revenue, Customers, Rating)
  - Product inventory overview
  - Recent order notifications
  - Quick actions for order management

- **Product Management**
  - Add new products with details (name, price, quantity)
  - Edit existing listings
  - Manage availability and stock
  - Track product performance
  - Automatic image uploading

- **Sales Analytics**
  - Total revenue and sales trends
  - Monthly sales chart
  - Top performing products breakdown
  - Customer acquisition metrics
  - Date range filtering for insights

- **Order Fulfillment**
  - View incoming orders in real-time
  - Order status management
  - Customer information and contact details
  - Delivery tracking

- **Customer Communication**
  - Direct messaging system
  - Order-specific conversations
  - Response time tracking
  - Customer inquiry management

### 🌐 Platform Features

- **Authentication & Security**
  - Role-based signup (Farmer/Buyer)
  - Email verification
  - Secure password management
  - Session management
  - Row Level Security (RLS)

- **User Profiles**
  - Customizable farmer profiles with bio
  - Buyer account management
  - Avatar uploads with storage
  - Rating and review aggregation
  - Verification badges

- **Ratings & Reviews**
  - Farmer overall ratings (displayed on profiles)
  - Product-specific reviews
  - 5-star rating system
  - Comment feedback
  - Helpful vote tracking

- **Dark Mode**
  - System-aware theme detection
  - One-click theme toggle
  - Persistent theme preference
  - Optimized colors for accessibility

- **Responsive Design**
  - Mobile-first approach
  - Touch-friendly interface
  - Optimized for all screen sizes
  - Progressive enhancement

---

## 🛠 Tech Stack

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) - App Router
- **Language**: [TypeScript 5.x](https://www.typescriptlang.org/) (strict mode)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Forms**: [React Hook Form](https://react-hook-form.com/)

### Backend & Data
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage
- **Real-time**: Supabase Realtime (ready to integrate)
- **API**: Next.js API Routes

### Development
- **Package Manager**: npm
- **Build Tool**: Turbopack (Next.js 16)
- **Linter**: ESLint
- **Type Checking**: TypeScript strict
- **Testing**: Jest (ready to configure)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ ([Download](https://nodejs.org/))
- npm 9+ (comes with Node.js)
- Git ([Download](https://git-scm.com/))
- Supabase Account ([Create Free](https://supabase.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/fieldtofork.git
   cd fieldtofork
