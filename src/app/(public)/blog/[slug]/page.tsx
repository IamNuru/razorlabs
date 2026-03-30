import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Eye } from "lucide-react";
import { db } from "@/lib/db";
import { formatDate, readingTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

async function getPost(slug: string) {
  const post = await db.post.findUnique({
    where: { slug, published: true },
    include: {
      author: { select: { firstName: true, lastName: true, imageUrl: true } },
      categories: { include: { category: true } },
      tags: { include: { tag: true } },
    },
  });

  if (post) {
    await db.post.update({ where: { id: post.id }, data: { views: { increment: 1 } } });
  }

  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      type: "article",
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <Link
          href="/blog"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-brand-600"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Blog
        </Link>

        <header className="mb-10">
          <div className="mb-4 flex flex-wrap gap-2">
            {post.categories.map(({ category }) => (
              <Badge key={category.id}>{category.name}</Badge>
            ))}
            {post.featured && <Badge variant="warning">Featured</Badge>}
          </div>

          <h1 className="text-3xl font-bold text-neutral-900 sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-4 text-xl text-neutral-600">{post.excerpt}</p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-neutral-200 pt-6">
            <div className="flex items-center gap-3">
              {post.author.imageUrl && (
                <img src={post.author.imageUrl} alt="" className="h-10 w-10 rounded-full" />
              )}
              <div>
                <p className="text-sm font-medium text-neutral-900">
                  {post.author.firstName} {post.author.lastName}
                </p>
                <p className="text-xs text-neutral-500">Author</p>
              </div>
            </div>
            <div className="h-8 w-px bg-neutral-200" />
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Calendar className="h-4 w-4" />
              {post.publishedAt && formatDate(post.publishedAt)}
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Eye className="h-4 w-4" />
              {post.views} views
            </div>
          </div>
        </header>

        {post.coverImage && (
          <div className="mb-10 overflow-hidden rounded-2xl">
            <img src={post.coverImage} alt={post.title} className="w-full object-cover" />
          </div>
        )}

        <div
          className="prose prose-lg prose-neutral max-w-none prose-headings:font-bold prose-a:text-brand-600"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-neutral-200 pt-6">
            <span className="text-sm font-medium text-neutral-500">Tags:</span>
            {post.tags.map(({ tag }) => (
              <Badge key={tag.id} variant="secondary">#{tag.name}</Badge>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
