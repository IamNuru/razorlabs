"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { createPostSchema, updatePostSchema, type CreatePostInput, type UpdatePostInput } from "@/lib/validations";
import { slugify } from "@/lib/utils";

export async function createPost(input: CreatePostInput) {
  const user = await requireAdmin();
  const data = createPostSchema.parse(input);
  const slug = data.slug || slugify(data.title);

  const exists = await db.post.findUnique({ where: { slug } });
  if (exists) throw new Error("Slug already exists");

  await db.post.create({
    data: {
      title: data.title,
      slug,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage,
      published: data.published,
      publishedAt: data.published ? new Date() : null,
      featured: data.featured,
      metaTitle: data.metaTitle,
      metaDescription: data.metaDescription,
      authorId: user.id,
    },
  });

  revalidatePath("/blog");
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function updatePost(input: UpdatePostInput) {
  await requireAdmin();
  const data = updatePostSchema.parse(input);

  const post = await db.post.findUnique({ where: { id: data.id } });
  if (!post) throw new Error("Post not found");

  await db.post.update({
    where: { id: data.id },
    data: {
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage,
      published: data.published,
      publishedAt: data.published && !post.publishedAt ? new Date() : post.publishedAt,
      featured: data.featured,
      metaTitle: data.metaTitle,
      metaDescription: data.metaDescription,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  await requireAdmin();
  await db.post.delete({ where: { id } });
  revalidatePath("/blog");
  revalidatePath("/admin/posts");
}
