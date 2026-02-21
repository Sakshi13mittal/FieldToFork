'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Leaf, TrendingUp, Users, Shield, ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">FieldToFork</span>
          </div>
          <div className="flex gap-4 items-center">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="initial"
          animate="animate"
        >
          {/* Hero Content */}
          <motion.div variants={fadeInUp} className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-display font-bold text-foreground leading-tight">
                Farm to Table,{' '}
                <span className="text-primary">Direct & Fair</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Connect directly with local farmers. Skip the middlemen, get fresher produce, and support your community with transparent, fair pricing.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg group">
                  Find Fresh Produce
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                  Sell Your Harvest
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Fair Pricing</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">Direct</p>
                <p className="text-sm text-muted-foreground">No Middlemen</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">Fresh</p>
                <p className="text-sm text-muted-foreground">Verified Farmers</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            variants={fadeInUp}
            className="relative h-96 lg:h-full min-h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/10"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-6xl"
              >
                🌾
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Value Proposition Section */}
      <section className="bg-card/50 backdrop-blur-sm border-t border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-foreground mb-4">
              Why Choose FieldToFork?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're solving the agricultural supply chain problem that hurts farmers and consumers alike.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                icon: TrendingUp,
                title: 'Fair Pricing',
                description: 'Eliminate middlemen fees. Farmers earn more, buyers save money.',
              },
              {
                icon: Leaf,
                title: 'Fresh Produce',
                description: 'Buy directly from local farmers. No warehouses, no delays.',
              },
              {
                icon: Users,
                title: 'Direct Connection',
                description: 'Chat with farmers, ask questions, build trust directly.',
              },
              {
                icon: Shield,
                title: 'Transparent & Safe',
                description: 'Verified farmers, ratings, reviews, and secure payments.',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-6 rounded-xl bg-background border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10"
              >
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Farmers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold text-foreground mb-4">
            Meet Our Farmers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real farmers, real stories, real produce. Join a community of sustainable agriculture.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {[
            {
              name: 'Emma Wilson',
              farm: 'Meadowbrook Farm',
              crops: 'Organic Vegetables',
              rating: 4.9,
              emoji: '🥬',
            },
            {
              name: 'James Chen',
              farm: 'Sunrise Orchards',
              crops: 'Fresh Fruits',
              rating: 4.8,
              emoji: '🍎',
            },
            {
              name: 'Sarah Martinez',
              farm: 'Heritage Grains',
              crops: 'Wheat & Grains',
              rating: 4.9,
              emoji: '🌾',
            },
          ].map((farmer, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10 hover:scale-105"
            >
              <div className="text-5xl mb-4">{farmer.emoji}</div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                {farmer.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">{farmer.farm}</p>
              <p className="text-xs text-secondary-foreground mb-4">{farmer.crops}</p>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(farmer.rating) ? 'fill-primary text-primary' : 'text-border'
                    }`}
                  />
                ))}
                <span className="text-xs text-muted-foreground ml-2">{farmer.rating}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl border border-primary/20 p-12 sm:p-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-6">
            Ready to Change How You Buy & Sell?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of farmers and buyers transforming the agricultural supply chain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg">
                Start Buying Fresh
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                Start Selling
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition">Browse Farmers</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Sell Products</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition">About</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition">Privacy</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Terms</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition">Twitter</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Instagram</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 FieldToFork. Direct from farm to your table.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
