import { NextRequest, NextResponse } from 'next/server';

// Mock data - in production, would query Supabase
const products = [
  {
    id: 1,
    name: 'Organic Tomatoes',
    price: 4.99,
    farmerName: 'Emma Wilson',
    category: 'vegetables',
    inStock: true,
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 2,
    name: 'Fresh Lettuce',
    price: 3.49,
    farmerName: 'Emma Wilson',
    category: 'vegetables',
    inStock: true,
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 3,
    name: 'Fresh Apples',
    price: 5.99,
    farmerName: 'James Chen',
    category: 'fruits',
    inStock: true,
    rating: 4.8,
    reviews: 243,
  },
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let filtered = products;

    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (search) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.farmerName.toLowerCase().includes(search.toLowerCase())
      );
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      count: filtered.length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Integrate with Supabase to create product
    const newProduct = {
      id: products.length + 1,
      ...body,
      rating: 5,
      reviews: 0,
    };

    return NextResponse.json({
      success: true,
      data: newProduct,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
