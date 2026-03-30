import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: "Blog",
  description: "Read the latest articles and updates from our team.",
};

async function getPosts() {
  return db.post.findMany({
    where: { published: true },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      coverImage: true,
      publishedAt: true,
      featured: true,
      author: { select: { firstName: true, lastName: true, imageUrl: true } },
      categories: { select: { category: { select: { name: true, slug: true } } } },
    },
    orderBy: { publishedAt: "desc" },
  });
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-neutral-900 sm:text-5xl">Blog</h1>
          <p className="mt-4 text-lg text-neutral-600">
            Insights, tutorials, and updates from our team.
          </p>
        </div>

        <div className="mt-16">
          {posts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-lg text-neutral-500">No posts yet. Check back later!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all hover:border-brand-200 hover:shadow-xl">
                    {post.coverImage ? (
                      <div className="aspect-[16/9] overflow-hidden bg-neutral-100">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/9] bg-gradient-to-br from-brand-100 to-brand-200" />
                    )}

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3 text-xs">
                        {post.categories[0] && (
                          <span className="font-medium uppercase tracking-wider text-brand-600">
                            {post.categories[0].category.name}
                          </span>
                        )}
                        {post.featured && <Badge variant="warning">Featured</Badge>}
                      </div>

                      <h2 className="mt-3 text-xl font-semibold text-neutral-900 group-hover:text-brand-600">
                        {post.title}
                      </h2>

                      {post.excerpt && (
                        <p className="mt-2 flex-1 text-sm text-neutral-600 line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}

                      <div className="mt-6 flex items-center gap-3 border-t border-neutral-100 pt-4">
                        {post.author.imageUrl && (
                          <img src={post.author.imageUrl} alt="" className="h-9 w-9 rounded-full" />
                        )}
                        <div className="text-sm">
                          <p className="font-medium text-neutral-900">
                            {post.author.firstName} {post.author.lastName}
                          </p>
                          <p className="text-neutral-500">
                            {post.publishedAt && formatDate(post.publishedAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
