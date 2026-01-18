import type { Blog } from "@/types/blog";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { formatFullDate } from "@/lib/formatDate";

type BlogDetailProps = {
  blog?: Blog;
  isLoading: boolean;
};

const BlogDetail = ({ blog, isLoading }: BlogDetailProps) => {
  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <Skeleton className="h-64 w-full rounded-xl" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-1/4" />
          <div className="space-y-2 pt-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!blog) return null;

  return (
    <article className="animate-in fade-in duration-700">
      {blog.coverImage && (
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="h-72 w-full rounded-xl object-cover mb-8 border shadow-sm"
        />
      )}

      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              {blog.category.map((cat) => (
                <Badge
                  key={cat}
                  variant="outline"
                  className="text-[10px] font-bold uppercase tracking-wider"
                >
                  {cat}
                </Badge>
              ))}
            </div>
            <span className="text-xs text-slate-400 font-medium">
              {formatFullDate(blog.date)}
            </span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
            {blog.title}
          </h1>
        </div>

        <p className="text-xl text-slate-500 leading-relaxed font-medium">
          {blog.description}
        </p>

        <div className="h-px bg-slate-100 w-full" />

        <div className="text-slate-700 leading-relaxed text-lg whitespace-pre-line">
          {blog.content}
        </div>
      </div>
    </article>
  );
};

export default BlogDetail;
