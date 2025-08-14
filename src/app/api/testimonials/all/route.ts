import { NextResponse } from 'next/server';
import { portfolioData } from '@/lib/data';

// This is a mock in-memory store for testimonials.
// It's initialized once with the static data and then modified in memory.
// In a real application, you would use a database.
const testimonials = [...portfolioData.testimonials];


export async function GET() {
  return NextResponse.json(testimonials);
}
