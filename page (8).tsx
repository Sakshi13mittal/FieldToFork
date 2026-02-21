'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Leaf, TrendingUp, Users, ShoppingBag, DollarSign, BarChart3, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function AnalyticsPage() {
  const stats = [
    { icon: ShoppingBag, label: 'Total Orders', value: '248', change: '+12% this month' },
    { icon: DollarSign, label: 'Total Revenue', value: '$6,840', change: '+23% this month' },
    { icon: Users, label: 'Total Customers', value: '156', change: '+8 new this week' },
    { icon: TrendingUp, label: 'Avg. Rating', value: '4.87/5', change: '+0.15 this month' },
  ];

  const topProducts = [
    { name: 'Organic Tomatoes', sales: 156, revenue: '$778.44', rating: 4.9 },
    { name: 'Fresh Lettuce', sales: 132, revenue: '$460.68', rating: 4.8 },
    { name: 'Carrots', sales: 98, revenue: '$292.02', rating: 4.7 },
    { name: 'Spinach', sales: 85, revenue: '$382.50', rating: 4.9 },
  ];

  const monthlyData = [
    { month: 'Jan', sales: 2400, revenue: 2210 },
    { month: 'Feb', sales: 3200, revenue: 2950 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">Analytics</span>
          </div>
          <Link href="/farmer/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, idx) => (
            <Card key={idx} className="p-6 border border-border/50 hover:border-primary/30 transition-all">
              <stat.icon className="w-8 h-8 text-primary mb-4" />
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-3xl font-display font-bold text-foreground mb-2">{stat.value}</p>
              <p className="text-xs text-primary font-medium">{stat.change}</p>
            </Card>
          ))}
        </motion.div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
        >
          {/* Sales Trend */}
          <Card className="p-6 border border-border/50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-display font-bold text-foreground flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Sales Trend
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">This Month</Button>
              </div>
            </div>
            <div className="space-y-4">
              {monthlyData.map((data, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-foreground">{data.month}</span>
                    <span className="text-sm text-muted-foreground">{data.sales} orders</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full"
                      style={{ width: `${(data.sales / 3200) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Time Filter */}
          <Card className="p-6 border border-border/50">
            <h2 className="text-lg font-display font-bold text-foreground mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Filter by Date
            </h2>
            <div className="space-y-4">
              {['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'All Time'].map((period, idx) => (
                <Button
                  key={idx}
                  variant={idx === 1 ? 'default' : 'outline'}
                  className={idx === 1 ? 'w-full bg-primary hover:bg-primary/90' : 'w-full'}
                >
                  {period}
                </Button>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-display font-bold text-foreground mb-6">Top Performing Products</h2>
          <Card className="border border-border/50">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Product</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Sales</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Revenue</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((product, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-foreground">{product.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{product.sales} units</td>
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{product.revenue}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="flex items-center gap-1">
                          {'★'.repeat(Math.floor(product.rating))}
                          <span className="text-muted-foreground">{product.rating}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
