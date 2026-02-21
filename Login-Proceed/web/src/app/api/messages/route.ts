import { NextRequest, NextResponse } from 'next/server';

// Mock messages data
const messages = [
  {
    id: 1,
    conversationId: 'conv-1',
    senderId: 'user1',
    receiverId: 'farmer1',
    content: 'When can I expect my tomatoes?',
    createdAt: '2026-02-21T14:30:00Z',
    read: true,
  },
  {
    id: 2,
    conversationId: 'conv-1',
    senderId: 'farmer1',
    receiverId: 'user1',
    content: 'Your order will arrive tomorrow!',
    createdAt: '2026-02-21T14:35:00Z',
    read: true,
  },
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const conversationId = searchParams.get('conversationId');
    const userId = searchParams.get('userId');

    let filtered = messages;

    if (conversationId) {
      filtered = filtered.filter(m => m.conversationId === conversationId);
    }

    if (userId) {
      filtered = filtered.filter(
        m => m.senderId === userId || m.receiverId === userId
      );
    }

    return NextResponse.json({
      success: true,
      data: filtered.sort((a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      ),
      count: filtered.length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Integrate with Supabase to create message
    const newMessage = {
      id: messages.length + 1,
      ...body,
      createdAt: new Date().toISOString(),
      read: false,
    };

    return NextResponse.json({
      success: true,
      data: newMessage,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
