import { PostForm } from "@/components/admin/post-form";

export default function NewPostPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900">Create New Post</h2>
      <p className="mt-1 text-neutral-600">Write a new blog post.</p>
      <div className="mt-8">
        <PostForm />
      </div>
    </div>
  );
}
