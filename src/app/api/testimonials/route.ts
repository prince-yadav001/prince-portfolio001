
import { NextResponse } from 'next/server';
import { insertTestimonialSchema, type Testimonial } from '@/shared/schema';
import { portfolioData } from '@/lib/data';

// This is a mock in-memory store for testimonials.
// It's initialized once with the static data and then modified in memory.
// In a real application, you would use a database.
const testimonials: Testimonial[] = [...portfolioData.testimonials];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = insertTestimonialSchema.parse(body);

    const newTestimonial: Testimonial = {
      id: (testimonials.length + 1).toString(),
      ...validatedData,
      // Set default values for fields not in the public form
      featured: false,
      imageUrl: validatedData.imageUrl || '',
    };

    // Add to the beginning of the array to show it first
    testimonials.unshift(newTestimonial);
    
    return NextResponse.json(newTestimonial, { status: 201 });
  } catch (error) {
    console.error("Failed to create testimonial:", error);
    return NextResponse.json({ message: "Failed to submit feedback." }, { status: 500 });
  }
}

// This GET handler is new. It ensures that when the frontend asks for testimonials,
// it gets the complete, updated list from our in-memory store, not just the initial static data.
export async function GET() {
  return NextResponse.json(testimonials);
}
