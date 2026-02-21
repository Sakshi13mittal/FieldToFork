'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Leaf, MessageSquare, Star, Package } from 'lucide-react';
import Link from 'next/link';

interface Order {
  id: string;
  farmer: string;
  items: string;
  total: number;
  status: 'delivered' | 'in-transit' | 'pending';
  date: string;
  rating?: number;
}

export default function OrdersPage() {
  const orders: Order[] = [
    {
      id: '#ORD-2026-00142',
      farmer: 'Emma Wilson',
      items: 'Organic Tomatoes, Fresh Lettuce',
      total: 26.95,
      status: 'delivered',
      date: 'Feb 19, 2026',
      rating: 5,
    },
    {
      id: '#ORD-2026-00141',
      farmer: 'James Chen',
      items: 'Fresh Apples',
      total: 5.99,
      status: 'delivered',
      date: 'Feb 15, 2026',
    },
    {
      id: '#ORD-2026-00140',
      farmer: 'Sarah Martinez',
      items: 'Whole Grain Flour, Wheat Bread',
      total: 8.48,
      status: 'in-transit',
      date: 'Feb 20, 2026',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-500/20 text-green-700 dark:text-green-400';
      case 'in-transit':
        return 'bg-blue-500/20 text-blue-700 dark:text-blue-400';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400';
      default:
        return 'bg-gray-500/20 text-gray-700 dark:text-gray-400';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">FieldToFork</span>
          </Link>
          <div className="flex gap-4">
            <Link href="/buyer/discover">
              <Button variant="outline">Continue Shopping</Button>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-display font-bold text-foreground mb-2">Your Orders</h1>
          <p className="text-lg text-muted-foreground">
            Track your orders and manage your purchases from local farmers.
          </p>
        </motion.div>

        <div className="space-y-6">
          {orders.map((order, idx) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="p-6 border border-border/50 hover:border-primary/30 transition-all">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-center mb-6">
                  {/* Order ID */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                    <p className="font-display font-bold text-foreground">{order.id}</p>
                  </div>

                  {/* Farmer */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">From</p>
                    <p className="font-medium text-foreground">{order.farmer}</p>
                  </div>

                  {/* Items */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Items</p>
                    <p className="text-sm text-foreground line-clamp-1">{order.items}</p>
                  </div>

                  {/* Total */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total</p>
                    <p className="font-display font-bold text-primary text-lg">${order.total.toFixed(2)}</p>
                  </div>

                  {/* Status */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <span className={`inline-block px-3 py-1 rounded text-xs font-medium ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-6 border-t border-border">
                  <Link href={`/buyer/orders/${order.id}`}>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Package className="w-4 h-4" />
                      Track Order
                    </Button>
                  </Link>
                  <Link href={`/buyer/messages?farmer=${order.farmer}`}>
                    <Button variant="outline" size="sm" className="gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Message Farmer
                    </Button>
                  </Link>
                  {order.status === 'delivered' && !order.rating && (
                    <Link href={`/buyer/review/${order.id}`}>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Star className="w-4 h-4" />
                        Leave Review
                      </Button>
                    </Link>
                  )}
                  {order.rating && (
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < order.rating! ? 'fill-primary text-primary' : 'text-border'}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
