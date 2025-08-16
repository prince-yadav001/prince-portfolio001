
import { notFound } from "next/navigation";
import type { Metadata } from 'next'
import { apiRequest } from "@/lib/queryClient";
import type { BlogPost } from "@/shared/schema";
import { Footer } from "@/components/footer";
import { Clock, Calendar, Tag } from "lucide-react";


// This function fetches all posts to generate the static paths
export async function generateStaticParams() {
  try {
    const posts: BlogPost[] = await apiRequest("GET", "http://localhost:9002/api/blog/all").then(r => r.json());
    return posts.map((post) => ({
      id: post.id.toString(),
    }));
  } catch (error) {
    console.error("Failed to generate static params for blog posts:", error);
    return [];
  }
}

// This function generates the metadata for a specific post
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const { id } = params;
  try {
    const post: BlogPost = await apiRequest("GET", `http://localhost:9002/api/blog/all`).then(r => r.json()).then(posts => posts.find(p => p.id === id));
    
    if (!post) {
      return {
        title: "Post Not Found",
        description: "This blog post could not be found.",
      };
    }

    return {
      title: `${post.title} | Prince's Blog`,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: 'article',
        images: [post.imageUrl || 'https://i.postimg.cc/DwZ0sQWH/IMG-20250130-WA0002-removebg-preview-1.png'],
      },
    };
  } catch (error) {
    console.error("Failed to generate metadata for blog post:", error);
    return {
        title: "Error",
        description: "There was an error loading this blog post.",
    }
  }
}

async function getPost(id: string): Promise<BlogPost | null> {
    try {
        const post = await apiRequest("GET", `http://localhost:9002/api/blog/all`).then(r => r.json()).then(posts => posts.find(p => p.id === id));
        return post || null;
    } catch (error) {
        console.error("Failed to fetch post:", error);
        return null;
    }
}

export default async function BlogPostPage({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
      <main className="flex-grow">
        <article className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-20">
          <header className="mb-8">
            {post.imageUrl && (
              <img 
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-64 object-cover rounded-xl mb-6 shadow-lg"
              />
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(post.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{post.readTime} min read</span>
              </div>
              {post.tags && post.tags.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <Tag className="h-4 w-4" />
                  <span>{post.tags.join(', ')}</span>
                </div>
              )}
            </div>
          </header>
          
          <div className="prose prose-lg dark:prose-invert max-w-none prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-headings:text-gray-900 dark:prose-headings:text-white prose-a:text-primary hover:prose-a:underline">
            {post.content}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
