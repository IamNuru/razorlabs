import { db } from "@/lib/db";
import { FileText, Eye, Clock, Star } from "lucide-react";

async function getStats() {
  const [total, published, drafts, viewsResult] = await Promise.all([
    db.post.count(),
    db.post.count({ where: { published: true } }),
    db.post.count({ where: { published: false } }),
    db.post.aggregate({ _sum: { views: true } }),
  ]);
  return { total, published, drafts, views: viewsResult._sum.views || 0 };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const statCards = [
    { name: "Total Posts", value: stats.total, icon: FileText, color: "bg-blue-100 text-blue-600" },
    { name: "Published", value: stats.published, icon: Star, color: "bg-green-100 text-green-600" },
    { name: "Drafts", value: stats.drafts, icon: Clock, color: "bg-amber-100 text-amber-600" },
    { name: "Total Views", value: stats.views, icon: Eye, color: "bg-purple-100 text-purple-600" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900">Dashboard</h2>
      <p className="mt-1 text-neutral-600">Welcome to your admin dashboard.</p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <div key={stat.name} className="rounded-xl border border-neutral-200 bg-white p-6">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-neutral-600">{stat.name}</p>
                <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
