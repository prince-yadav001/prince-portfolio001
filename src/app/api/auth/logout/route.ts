
import { NextResponse } from 'next/server';

// This is a mock API route for admin logout.
export async function POST() {
  // In a real application, you would invalidate the user's session or JWT here.
  // For this mock, we'll just return a success message.
  return NextResponse.json({ message: "Logged out successfully" }, { status: 200 });
}
