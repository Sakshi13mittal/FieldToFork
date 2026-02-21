'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Leaf, CheckCircle, Truck, Shield } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const router = useRouter();
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const [shippingData, setShippingData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });
  const [paymentData, setPaymentData] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingData(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPaymentData(prev => ({ ...prev, [name]: value }));
  };

  const handleContinueToPayment = () => {
    if (shippingData.fullName && shippingData.email && shippingData.address) {
      setStep('payment');
    }
  };

  const handleCompleteOrder = () => {
    setStep('confirmation');
    setTimeout(() => {
      router.push('/buyer/orders');
    }, 3000);
  };

  const orderTotal = 26.95;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">FieldToFork</span>
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        {step !== 'confirmation' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex justify-between items-center mb-8">
              {[
                { num: 1, label: 'Shipping', key: 'shipping' },
                { num: 2, label: 'Payment', key: 'payment' },
                { num: 3, label: 'Confirmation', key: 'confirmation' },
              ].map((s, idx) => (
                <div key={s.key} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold ${
                      step === s.key
                        ? 'bg-primary text-white'
                        : idx < (step === 'payment' ? 1 : 0)
                        ? 'bg-primary text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {s.num}
                  </div>
                  <span
                    className={`ml-2 font-medium ${
                      step === s.key ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {s.label}
                  </span>
                  {idx < 2 && (
                    <div
                      className={`w-16 h-1 mx-4 ${
                        step === 'payment' && idx === 0 ? 'bg-primary' : 'bg-border'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            {step === 'shipping' && (
              <Card className="p-8 border border-border/50">
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">Shipping Address</h2>
                <div className="space-y-4">
                  <Input
                    name="fullName"
                    placeholder="Full Name"
                    value={shippingData.fullName}
                    onChange={handleShippingChange}
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={shippingData.email}
                    onChange={handleShippingChange}
                  />
                  <Input
                    name="phone"
                    placeholder="Phone Number"
                    value={shippingData.phone}
                    onChange={handleShippingChange}
                  />
                  <Input
                    name="address"
                    placeholder="Street Address"
                    value={shippingData.address}
                    onChange={handleShippingChange}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="city"
                      placeholder="City"
                      value={shippingData.city}
                      onChange={handleShippingChange}
                    />
                    <Input
                      name="state"
                      placeholder="State"
                      value={shippingData.state}
                      onChange={handleShippingChange}
                    />
                  </div>
                  <Input
                    name="zipCode"
                    placeholder="ZIP Code"
                    value={shippingData.zipCode}
                    onChange={handleShippingChange}
                  />
                </div>
                <Button
                  onClick={handleContinueToPayment}
                  className="w-full mt-8 bg-primary hover:bg-primary/90 py-6 text-lg"
                >
                  Continue to Payment
                </Button>
              </Card>
            )}

            {step === 'payment' && (
              <Card className="p-8 border border-border/50">
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">Payment Method</h2>
                <div className="space-y-4">
                  <Input
                    name="cardName"
                    placeholder="Cardholder Name"
                    value={paymentData.cardName}
                    onChange={handlePaymentChange}
                  />
                  <Input
                    name="cardNumber"
                    placeholder="Card Number"
                    value={paymentData.cardNumber}
                    onChange={handlePaymentChange}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="expiry"
                      placeholder="MM/YY"
                      value={paymentData.expiry}
                      onChange={handlePaymentChange}
                    />
                    <Input
                      name="cvv"
                      placeholder="CVV"
                      value={paymentData.cvv}
                      onChange={handlePaymentChange}
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <Button
                    onClick={() => setStep('shipping')}
                    variant="outline"
                    className="flex-1 py-6 text-lg"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleCompleteOrder}
                    className="flex-1 bg-primary hover:bg-primary/90 py-6 text-lg"
                  >
                    Complete Order
                  </Button>
                </div>
              </Card>
            )}

            {step === 'confirmation' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring' }}
              >
                <Card className="p-12 text-center border border-primary/50 bg-primary/5">
                  <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
                  <h2 className="text-3xl font-display font-bold text-foreground mb-3">Order Confirmed!</h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    Thank you for your order. Your fresh produce will arrive soon.
                  </p>
                  <div className="bg-background border border-border rounded-lg p-6 mb-6 text-left">
                    <p className="text-sm text-muted-foreground mb-2">Order ID</p>
                    <p className="text-2xl font-display font-bold text-foreground">#ORD-2026-00142</p>
                  </div>
                  <p className="text-sm text-muted-foreground">Redirecting to your orders...</p>
                </Card>
              </motion.div>
            )}
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-6 border border-border/50 sticky top-24 h-fit">
              <h3 className="font-display font-bold text-foreground mb-6 text-lg">Order Summary</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${(orderTotal - (orderTotal * 0.08)).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium">${(orderTotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Delivery
                  </span>
                  <span className="font-medium text-primary">FREE</span>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <span className="font-display font-bold text-lg text-foreground">Total</span>
                <span className="font-display font-bold text-xl text-primary">${orderTotal.toFixed(2)}</span>
              </div>

              {/* Trust Indicators */}
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Secure Payment</p>
                    <p className="text-xs text-muted-foreground">SSL encrypted</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <Truck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Fast Delivery</p>
                    <p className="text-xs text-muted-foreground">3-5 business days</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
