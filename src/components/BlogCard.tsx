import type { Blog } from "@/types/blog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatRelativeDate } from "@/lib/formatDate";

type BlogCardProps = {
  blog: Blog;
  isActive?: boolean;
  onSelect: (id: number) => void;
};

const BlogCard = ({ blog, isActive = false, onSelect }: BlogCardProps) => {
  return (
    <Card
      onClick={() => onSelect(blog.id)}
      className={cn(
        "relative cursor-pointer transition-all duration-200 border-slate-200 shadow-none hover:border-slate-300 active:scale-[0.98]",
        isActive
          ? "bg-slate-50 border-slate-900 ring-1 ring-slate-900"
          : "bg-white hover:bg-slate-50/50",
      )}
    >
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex gap-1">
            {blog.category.map((cat) => (
              <Badge
                key={cat}
                variant="secondary"
                className="text-[9px] font-bold uppercase py-0 px-1.5 h-4 rounded-sm"
              >
                {cat}
              </Badge>
            ))}
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            {formatRelativeDate(blog.date)}
          </span>
        </div>

        <div>
          <h3 className="text-sm font-bold leading-tight text-slate-900 line-clamp-2">
            {blog.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
            {blog.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogCard;
