import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "@/api/blogs";
import type { Blog } from "@/types/blog";

export const useBlog = (blogId: number | null) => {
  return useQuery<Blog>({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId as number),
    enabled: !!blogId,
  });
};
