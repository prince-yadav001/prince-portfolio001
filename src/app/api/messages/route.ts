import { NextResponse } from 'next/server';
import { insertMessageSchema, type Message } from '@/shared/schema';

// This is a mock in-memory store for messages.
// In a real application, you would use a database.
const messages: Message[] = [];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = insertMessageSchema.parse(body);

    const newMessage: Message = {
      id: (messages.length + 1).toString(),
      ...validatedData,
      read: false,
      createdAt: new Date().toISOString(),
    };

    messages.push(newMessage);
    
    return NextResponse.json(newMessage, { status: 201 });
  } catch (error) {
    console.error("Failed to create message:", error);
    return NextResponse.json({ message: "Failed to send message" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
}
