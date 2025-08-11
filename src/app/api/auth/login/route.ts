
// This is a mock API route for admin login.
// In a real application, you would replace this with a secure authentication system.

import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, password } = body;

    // IMPORTANT: This is a mock authentication.
    // In a real-world scenario, you should use a secure authentication provider
    // and never hardcode credentials.
    if (username === "testuser" && password === "testpassword") {
      // In a real app, you would generate a JWT or session token here.
      // For this mock, we'll just return a user object.
      const user = {
        id: "1",
        username: "testuser",
        name: "Test User",
      };

      return NextResponse.json({ user }, { status: 200 });
    } else {
      return NextResponse.json({ message: "Invalid username or password" }, { status: 401 });
    }
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ message: "An unexpected error occurred during login." }, { status: 500 });
  }
}
