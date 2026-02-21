'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Leaf, Plus, TrendingUp, Users, ShoppingBag, Star } from 'lucide-react';
import Link from 'next/link';

export default function FarmerDashboard() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Organic Tomatoes', price: 4.99, quantity: 50, image: '🍅' },
    { id: 2, name: 'Fresh Lettuce', price: 3.49, quantity: 100, image: '🥬' },
    { id: 3, name: 'Carrots', price: 2.99, quantity: 75, image: '🥕' },
  ]);

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', quantity: '' });

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.quantity) {
      setProducts([...products, {
        id: products.length + 1,
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        quantity: parseInt(newProduct.quantity),
        image: '🌾',
      }]);
      setNewProduct({ name: '', price: '', quantity: '' });
      setShowAddProduct(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">Farmer Dashboard</span>
          </div>
          <Button variant="outline" onClick={() => {
            localStorage.removeItem('fieldtofork_user');
            window.location.href = '/';
          }}>
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-display font-bold text-foreground mb-2">
            Welcome back, Farmer!
          </h1>
          <p className="text-lg text-muted-foreground">
            Manage your products, track orders, and grow your business.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { icon: ShoppingBag, label: 'Total Products', value: '3', color: 'text-primary' },
            { icon: Users, label: 'Total Buyers', value: '24', color: 'text-primary' },
            { icon: TrendingUp, label: 'Total Sales', value: '$1,243', color: 'text-primary' },
            { icon: Star, label: 'Your Rating', value: '4.9', color: 'text-primary' },
          ].map((stat, idx) => (
            <Card key={idx} className="p-6 border border-border/50 hover:border-primary/30 transition-all">
              <stat.icon className={`w-8 h-8 ${stat.color} mb-4`} />
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
            </Card>
          ))}
        </motion.div>

        {/* Products Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-display font-bold text-foreground">Your Products</h2>
            <Button
              onClick={() => setShowAddProduct(!showAddProduct)}
              className="bg-primary hover:bg-primary/90 gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </Button>
          </div>

          {/* Add Product Form */}
          {showAddProduct && (
            <Card className="p-6 mb-6 border border-primary/30 bg-primary/5">
              <h3 className="text-lg font-display font-bold text-foreground mb-4">Add New Product</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Product Name</label>
                  <Input
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="e.g., Organic Apples"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Price (per unit)</label>
                  <Input
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Quantity Available</label>
                  <Input
                    type="number"
                    value={newProduct.quantity}
                    onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
                    placeholder="0"
                  />
                </div>
                <div className="flex items-end gap-2">
                  <Button onClick={handleAddProduct} className="flex-1 bg-primary hover:bg-primary/90">
                    Add
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowAddProduct(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="p-6 border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg">
                <div className="text-4xl mb-4">{product.image}</div>
                <h3 className="text-lg font-display font-bold text-foreground mb-2">{product.name}</h3>
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Price:</span> ${product.price.toFixed(2)}/unit
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Available:</span> {product.quantity} units
                  </p>
                </div>
                <Button variant="outline" className="w-full">
                  Edit Product
                </Button>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-display font-bold text-foreground mb-6">Recent Orders</h2>
          <Card className="border border-border/50">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Order ID</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Buyer</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Product</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: '#1001', buyer: 'John Doe', product: 'Tomatoes', amount: '$24.95', status: 'Delivered' },
                    { id: '#1002', buyer: 'Jane Smith', product: 'Lettuce', amount: '$10.47', status: 'Pending' },
                    { id: '#1003', buyer: 'Bob Johnson', product: 'Carrots', amount: '$14.95', status: 'In Transit' },
                  ].map((order, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{order.buyer}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{order.product}</td>
                      <td className="px-6 py-4 text-sm text-foreground font-medium">{order.amount}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          order.status === 'Delivered' ? 'bg-green-500/20 text-green-700 dark:text-green-400' :
                          order.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400' :
                          'bg-blue-500/20 text-blue-700 dark:text-blue-400'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 pb-12"
        >
          <Card className="p-6 border border-border/50 hover:border-primary/30 transition-all">
            <h3 className="text-lg font-display font-bold text-foreground mb-2">Messages</h3>
            <p className="text-muted-foreground mb-4">Communicate directly with buyers about their orders.</p>
            <Link href="/farmer/messages">
              <Button variant="outline" className="w-full">View Messages</Button>
            </Link>
          </Card>
          <Card className="p-6 border border-border/50 hover:border-primary/30 transition-all">
            <h3 className="text-lg font-display font-bold text-foreground mb-2">Profile & Settings</h3>
            <p className="text-muted-foreground mb-4">Update your farm info, location, and contact details.</p>
            <Link href="/farmer/profile">
              <Button variant="outline" className="w-full">Edit Profile</Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
