import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PostForm } from "@/components/admin/post-form";

type Props = { params: Promise<{ id: string }> };

async function getPost(id: string) {
  return db.post.findUnique({ where: { id } });
}

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900">Edit Post</h2>
      <p className="mt-1 text-neutral-600">Update your blog post.</p>
      <div className="mt-8">
        <PostForm post={post} />
      </div>
    </div>
  );
}
