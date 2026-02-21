'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Leaf, Search, ShoppingCart, Star, Filter, X } from 'lucide-react';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  price: number;
  farmer: string;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  inStock: boolean;
}

interface Farmer {
  id: number;
  name: string;
  farm: string;
  rating: number;
  image: string;
}

export default function BuyerDiscover() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState<number[]>([]);

  const products: Product[] = [
    { id: 1, name: 'Organic Tomatoes', price: 4.99, farmer: 'Emma Wilson', rating: 4.9, reviews: 156, image: '🍅', category: 'vegetables', inStock: true },
    { id: 2, name: 'Fresh Lettuce', price: 3.49, farmer: 'Emma Wilson', rating: 4.9, reviews: 156, image: '🥬', category: 'vegetables', inStock: true },
    { id: 3, name: 'Carrots', price: 2.99, farmer: 'Emma Wilson', rating: 4.9, reviews: 156, image: '🥕', category: 'vegetables', inStock: true },
    { id: 4, name: 'Fresh Apples', price: 5.99, farmer: 'James Chen', rating: 4.8, reviews: 243, image: '🍎', category: 'fruits', inStock: true },
    { id: 5, name: 'Strawberries', price: 6.99, farmer: 'James Chen', rating: 4.8, reviews: 243, image: '🍓', category: 'fruits', inStock: true },
    { id: 6, name: 'Blueberries', price: 7.99, farmer: 'James Chen', rating: 4.8, reviews: 243, image: '🫐', category: 'fruits', inStock: true },
    { id: 7, name: 'Wheat Bread', price: 4.49, farmer: 'Sarah Martinez', rating: 4.9, reviews: 189, image: '🌾', category: 'grains', inStock: true },
    { id: 8, name: 'Whole Grain Flour', price: 3.99, farmer: 'Sarah Martinez', rating: 4.9, reviews: 189, image: '🌾', category: 'grains', inStock: true },
  ];

  const farmers: Farmer[] = [
    { id: 1, name: 'Emma Wilson', farm: 'Meadowbrook Farm', rating: 4.9, image: '🥬' },
    { id: 2, name: 'James Chen', farm: 'Sunrise Orchards', rating: 4.8, image: '🍎' },
    { id: 3, name: 'Sarah Martinez', farm: 'Heritage Grains', rating: 4.9, image: '🌾' },
  ];

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'vegetables', label: 'Vegetables' },
    { id: 'fruits', label: 'Fruits' },
    { id: 'grains', label: 'Grains & Bread' },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.farmer.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleAddToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  const handleRemoveFromCart = (productId: number) => {
    setCart(cart.filter(id => id !== productId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-primary" />
              <span className="text-2xl font-display font-bold text-foreground">FieldToFork</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/buyer/cart">
                <Button variant="outline" className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {cart.length}
                    </span>
                  )}
                </Button>
              </Link>
              <Button variant="outline" onClick={() => {
                localStorage.removeItem('fieldtofork_user');
                window.location.href = '/';
              }}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            Discover Fresh From Local Farmers
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Browse products from verified farmers in your area. Direct to your table.
          </p>

          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search products or farmers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-3 text-lg"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-4">
            {categories.map(category => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                className={selectedCategory === category.id ? 'bg-primary hover:bg-primary/90' : ''}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Featured Farmers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-display font-bold text-foreground mb-6">Featured Farmers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {farmers.map(farmer => (
              <Card key={farmer.id} className="p-6 border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg cursor-pointer">
                <div className="text-5xl mb-4">{farmer.image}</div>
                <h3 className="text-lg font-display font-bold text-foreground mb-1">{farmer.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{farmer.farm}</p>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(farmer.rating) ? 'fill-primary text-primary' : 'text-border'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{farmer.rating}</span>
                </div>
                <Button variant="outline" className="w-full">View Farm</Button>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-display font-bold text-foreground">
              Products ({filteredProducts.length})
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <Card className="p-12 text-center border border-border/50">
              <p className="text-lg text-muted-foreground mb-4">No products found matching your search.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Clear Filters
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer"
                >
                  <Card className="p-4 border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg h-full flex flex-col">
                    <div className="text-5xl mb-3 text-center">{product.image}</div>
                    <h3 className="font-display font-bold text-foreground mb-2 line-clamp-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{product.farmer}</p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-border'}`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">({product.reviews})</span>
                    </div>

                    {/* Price */}
                    <p className="text-xl font-display font-bold text-primary mb-4">${product.price.toFixed(2)}</p>

                    {/* Add to Cart */}
                    {cart.includes(product.id) ? (
                      <Button
                        onClick={() => handleRemoveFromCart(product.id)}
                        variant="outline"
                        className="w-full text-destructive hover:text-destructive"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    ) : (
                      <Button
                        onClick={() => handleAddToCart(product.id)}
                        className="w-full bg-primary hover:bg-primary/90 gap-2 mt-auto"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </Button>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
