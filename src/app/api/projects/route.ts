import { NextResponse } from 'next/server';
import { portfolioData } from '@/lib/data';

export async function GET() {
  // In a real app, this would fetch from a database.
  // For now, we'll return the static data.
  const projects = portfolioData.projects.map((p, i) => ({ ...p, id: (i + 1).toString() }));
  return NextResponse.json(projects);
}
