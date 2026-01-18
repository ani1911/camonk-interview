import type { Blog } from "@/types/blog";
import BlogCard from "./BlogCard";
import { Skeleton } from "@/components/ui/skeleton";

type BlogListProps = {
  blogs: Blog[];
  selectedBlogId: number | null;
  isLoading: boolean;
  onSelect: (id: number) => void;
};

const BlogList = ({
  blogs,
  selectedBlogId,
  isLoading,
  onSelect,
}: BlogListProps) => {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="border border-dashed p-6 text-center text-sm text-muted-foreground">
        No blogs available. Create one!
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          isActive={blog.id === selectedBlogId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default BlogList;
