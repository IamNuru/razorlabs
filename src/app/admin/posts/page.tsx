import Link from "next/link";
import { Plus, Edit, Eye, EyeOff } from "lucide-react";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

async function getPosts() {
  return db.post.findMany({
    include: { author: { select: { firstName: true, lastName: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export default async function AdminPostsPage() {
  const posts = await getPosts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900">Posts</h2>
          <p className="mt-1 text-neutral-600">Manage your blog posts.</p>
        </div>
        <Link href="/admin/posts/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Button>
        </Link>
      </div>

      <div className="mt-8 rounded-xl border border-neutral-200 bg-white">
        {posts.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-neutral-600">No posts yet. Create your first post!</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 text-left text-sm text-neutral-500">
                <th className="px-6 py-4 font-medium">Title</th>
                <th className="px-6 py-4 font-medium">Author</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Views</th>
                <th className="px-6 py-4 font-medium">Created</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-neutral-100 last:border-0">
                  <td className="px-6 py-4">
                    <div className="font-medium text-neutral-900">{post.title}</div>
                    <div className="text-sm text-neutral-500">/blog/{post.slug}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-600">
                    {post.author.firstName} {post.author.lastName}
                  </td>
                  <td className="px-6 py-4">
                    {post.published ? (
                      <Badge variant="success">
                        <Eye className="mr-1 h-3 w-3" />
                        Published
                      </Badge>
                    ) : (
                      <Badge variant="secondary">
                        <EyeOff className="mr-1 h-3 w-3" />
                        Draft
                      </Badge>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-600">{post.views}</td>
                  <td className="px-6 py-4 text-sm text-neutral-600">{formatDate(post.createdAt)}</td>
                  <td className="px-6 py-4">
                    <Link href={`/admin/posts/${post.id}/edit`}>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
