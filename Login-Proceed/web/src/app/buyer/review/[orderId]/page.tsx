'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Leaf, Star, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ReviewPage({ params }: { params: { orderId: string } }) {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitReview = () => {
    if (rating > 0 && reviewText.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        router.push('/buyer/orders');
      }, 2000);
    }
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
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {!submitted ? (
            <Card className="p-8 border border-border/50">
              <h1 className="text-3xl font-display font-bold text-foreground mb-2">Leave a Review</h1>
              <p className="text-muted-foreground mb-8">
                Help other buyers by sharing your experience with this order.
              </p>

              {/* Rating Section */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-foreground mb-4">
                  How would you rate this order?
                </label>
                <div className="flex gap-3 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-12 h-12 ${
                          star <= (hoverRating || rating)
                            ? 'fill-primary text-primary'
                            : 'text-border'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  {rating > 0 && (
                    <>
                      {rating === 5 && 'Excellent! Your order was perfect.'}
                      {rating === 4 && 'Great experience!'}
                      {rating === 3 && 'Good, but room for improvement.'}
                      {rating === 2 && 'Could be better.'}
                      {rating === 1 && 'Not satisfied with this order.'}
                    </>
                  )}
                </div>
              </div>

              {/* Review Text */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Tell us more (optional)
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your detailed feedback about the quality, freshness, and delivery..."
                  className="w-full p-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                  rows={6}
                />
                <p className="text-xs text-muted-foreground mt-2">
                  {reviewText.length}/500 characters
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <Link href="/buyer/orders" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Skip for Now
                  </Button>
                </Link>
                <Button
                  onClick={handleSubmitReview}
                  disabled={rating === 0}
                  className="flex-1 bg-primary hover:bg-primary/90 disabled:opacity-50"
                >
                  Submit Review
                </Button>
              </div>
            </Card>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring' }}
            >
              <Card className="p-12 text-center border border-primary/50 bg-primary/5">
                <MessageSquare className="w-20 h-20 text-primary mx-auto mb-6" />
                <h2 className="text-3xl font-display font-bold text-foreground mb-3">
                  Thank You!
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Your review has been submitted and will help other buyers make informed decisions.
                </p>
                <p className="text-sm text-muted-foreground">
                  Redirecting back to your orders...
                </p>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
