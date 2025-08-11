import { NextResponse } from 'next/server';

// Mock data for blog posts
const mockBlogPosts = [
  {
    id: '1',
    title: 'Building a Next.js App with ShadCN UI',
    excerpt: 'A step-by-step guide to creating a modern web app using the latest technologies.',
    content: 'Full content goes here...',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'laptop code',
    tags: ['Next.js', 'React', 'ShadCN'],
    readTime: 10,
    published: true,
    createdAt: new Date('2023-10-01').toISOString(),
  },
  {
    id: '2',
    title: 'The Power of Tailwind CSS',
    excerpt: 'Discover how utility-first CSS can speed up your development workflow.',
    content: 'Full content goes here...',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'css code',
    tags: ['Tailwind CSS', 'CSS', 'Frontend'],
    readTime: 7,
    published: true,
    createdAt: new Date('2023-09-15').toISOString(),
  },
    {
    id: '3',
    title: 'Getting Started with Genkit',
    excerpt: 'An introduction to using Genkit for building AI-powered features in your applications.',
    content: 'Full content goes here...',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'ai robot',
    tags: ['AI', 'Genkit', 'TypeScript'],
    readTime: 12,
    published: true,
    createdAt: new Date('2023-08-20').toISOString(),
  },
    {
    id: '4',
    title: 'My Journey into Backend Development (Draft)',
    excerpt: 'Exploring the world of Node.js, databases, and server-side logic.',
    content: 'Full content goes here...',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'server room',
    tags: ['Node.js', 'Backend', 'Databases'],
    readTime: 15,
    published: false,
    createdAt: new Date('2023-11-01').toISOString(),
  }
];

export async function GET() {
  // Return all posts (published and drafts), sorted by date
  const allPosts = mockBlogPosts
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return NextResponse.json(allPosts);
}
