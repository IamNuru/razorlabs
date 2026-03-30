"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createPostSchema, type CreatePostInput } from "@/lib/validations";
import { createPost, updatePost } from "@/actions/posts";
import type { Post } from "@prisma/client";

interface PostFormProps {
  post?: Post;
}

export function PostForm({ post }: PostFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<CreatePostInput>({
    resolver: zodResolver(createPostSchema),
    defaultValues: post ? {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || "",
      content: post.content,
      coverImage: post.coverImage || "",
      published: post.published,
      featured: post.featured,
      metaTitle: post.metaTitle || "",
      metaDescription: post.metaDescription || "",
    } : {
      published: false,
      featured: false,
    },
  });

  const onSubmit = async (data: CreatePostInput) => {
    setLoading(true);
    setError(null);
    try {
      if (post) {
        await updatePost({ ...data, id: post.id });
      } else {
        await createPost(data);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-xl border border-neutral-200 bg-white p-6">
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">{error}</div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Input label="Title" error={errors.title?.message} {...register("title")} />
        <Input label="Slug" placeholder="auto-generated-from-title" error={errors.slug?.message} {...register("slug")} />
      </div>

      <Input label="Cover Image URL" placeholder="https://..." error={errors.coverImage?.message} {...register("coverImage")} />

      <Textarea label="Excerpt" placeholder="Brief summary of the post..." error={errors.excerpt?.message} {...register("excerpt")} />

      <Textarea label="Content (HTML)" className="min-h-[300px] font-mono text-sm" error={errors.content?.message} {...register("content")} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Input label="Meta Title" placeholder="SEO title" error={errors.metaTitle?.message} {...register("metaTitle")} />
        <Input label="Meta Description" placeholder="SEO description" error={errors.metaDescription?.message} {...register("metaDescription")} />
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4 rounded border-neutral-300" {...register("published")} />
          <span className="text-sm font-medium text-neutral-700">Published</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4 rounded border-neutral-300" {...register("featured")} />
          <span className="text-sm font-medium text-neutral-700">Featured</span>
        </label>
      </div>

      <div className="flex justify-end">
        <Button type="submit" isLoading={loading}>
          <Save className="mr-2 h-4 w-4" />
          {post ? "Update Post" : "Create Post"}
        </Button>
      </div>
    </form>
  );
}
