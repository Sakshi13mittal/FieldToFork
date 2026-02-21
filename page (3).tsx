'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Leaf, ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import Link from 'next/link';

interface CartItem {
  id: number;
  name: string;
  price: number;
  farmer: string;
  image: string;
  quantity: number;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: 'Organic Tomatoes', price: 4.99, farmer: 'Emma Wilson', image: '🍅', quantity: 2 },
    { id: 4, name: 'Fresh Apples', price: 5.99, farmer: 'James Chen', image: '🍎', quantity: 1 },
  ]);

  const handleUpdateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">FieldToFork</span>
          </Link>
          <Button variant="outline" onClick={() => {
            localStorage.removeItem('fieldtofork_user');
            window.location.href = '/';
          }}>
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/buyer/discover" className="flex items-center gap-2 text-primary hover:underline w-fit">
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <h1 className="text-3xl font-display font-bold text-foreground mb-6">
              Shopping Cart ({cartItems.length} items)
            </h1>

            {cartItems.length === 0 ? (
              <Card className="p-12 text-center border border-border/50">
                <p className="text-lg text-muted-foreground mb-4">Your cart is empty</p>
                <Link href="/buyer/discover">
                  <Button className="bg-primary hover:bg-primary/90">Start Shopping</Button>
                </Link>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="p-6 border border-border/50 hover:border-primary/30 transition-all">
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 items-center">
                        {/* Product Info */}
                        <div className="flex items-center gap-4">
                          <div className="text-4xl">{item.image}</div>
                          <div>
                            <h3 className="font-display font-bold text-foreground">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">by {item.farmer}</p>
                            <p className="text-lg font-display font-bold text-primary mt-1">
                              ${item.price.toFixed(2)}/unit
                            </p>
                          </div>
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateQuantity(item.id, -1)}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-12 text-center font-display font-bold text-foreground">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateQuantity(item.id, 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Total & Actions */}
                        <div className="flex items-center justify-between">
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground mb-1">Subtotal</p>
                            <p className="text-2xl font-display font-bold text-primary">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Order Summary */}
          {cartItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6 border border-border/50 sticky top-24 h-fit">
                <h2 className="text-xl font-display font-bold text-foreground mb-6">Order Summary</h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (8%)</span>
                    <span className="font-medium text-foreground">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="font-medium text-primary">FREE</span>
                  </div>
                </div>

                <div className="flex justify-between mb-8">
                  <span className="text-lg font-display font-bold text-foreground">Total</span>
                  <span className="text-2xl font-display font-bold text-primary">${total.toFixed(2)}</span>
                </div>

                <Link href="/buyer/checkout">
                  <Button className="w-full bg-primary hover:bg-primary/90 py-6 text-lg">
                    Proceed to Checkout
                  </Button>
                </Link>

                <Button variant="outline" className="w-full mt-3">
                  Continue Shopping
                </Button>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
