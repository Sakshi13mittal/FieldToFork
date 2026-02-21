'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Leaf, User, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<'farmer' | 'buyer' | null>(null);
  const [step, setStep] = useState<'role' | 'details'>('role');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleRoleSelect = (selectedRole: 'farmer' | 'buyer') => {
    setRole(selectedRole);
    setStep('details');
    setError('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required');
      return false;
    }
    if (!formData.email.includes('@')) {
      setError('Valid email is required');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      // TODO: Integrate with Supabase auth
      // For now, store in localStorage for demo
      const userData = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role,
        createdAt: new Date().toISOString(),
      };
      
      localStorage.setItem('fieldtofork_user', JSON.stringify(userData));
      
      // Redirect based on role
      if (role === 'farmer') {
        router.push('/farmer/dashboard');
      } else {
        router.push('/buyer/discover');
      }
    } catch (err) {
      setError('Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border backdrop-blur-md bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">FieldToFork</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {step === 'role' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">
              Join FieldToFork
            </h1>
            <p className="text-lg text-muted-foreground mb-12">
              Are you a farmer looking to sell directly, or a buyer seeking fresh produce?
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Farmer Card */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => handleRoleSelect('farmer')}
                className="cursor-pointer"
              >
                <Card className="p-8 h-full border-2 border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                  <User className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h2 className="text-2xl font-display font-bold text-foreground mb-3">
                    I'm a Farmer
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Sell your harvest directly to buyers. Set your own prices and manage your inventory.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground text-left mb-8">
                    <li>✓ Direct sales to buyers</li>
                    <li>✓ Fair pricing control</li>
                    <li>✓ Sales analytics</li>
                    <li>✓ Customer messaging</li>
                  </ul>
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Continue as Farmer
                  </Button>
                </Card>
              </motion.div>

              {/* Buyer Card */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => handleRoleSelect('buyer')}
                className="cursor-pointer"
              >
                <Card className="p-8 h-full border-2 border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                  <ShoppingCart className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h2 className="text-2xl font-display font-bold text-foreground mb-3">
                    I'm a Buyer
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Discover fresh produce from local farmers. Support sustainable agriculture.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground text-left mb-8">
                    <li>✓ Browse local farmers</li>
                    <li>✓ Fresh produce selection</li>
                    <li>✓ Direct communication</li>
                    <li>✓ Secure checkout</li>
                  </ul>
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Continue as Buyer
                  </Button>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto"
          >
            <Card className="p-8">
              <Button
                variant="ghost"
                onClick={() => setStep('role')}
                className="mb-6 text-muted-foreground hover:text-foreground"
              >
                ← Back to role selection
              </Button>

              <h1 className="text-3xl font-display font-bold text-foreground mb-2">
                Create Your Account
              </h1>
              <p className="text-muted-foreground mb-6">
                {role === 'farmer' ? 'As a Farmer' : 'As a Buyer'}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/50 text-destructive text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Password
                  </label>
                  <Input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="At least 6 characters"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Confirm Password
                  </label>
                  <Input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Confirm your password"
                    disabled={loading}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 mt-6"
                  disabled={loading}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
              </form>

              <p className="text-sm text-muted-foreground text-center mt-4">
                Already have an account?{' '}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
