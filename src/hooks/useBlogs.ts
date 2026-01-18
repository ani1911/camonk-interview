import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "@/api/blogs";
import type { Blog } from "@/types/blog";

export const useBlogs = () => {
  return useQuery<Blog[]>({
    queryKey: ["blogs"],
    queryFn: getBlogs,
    staleTime: 1000 * 60 * 5,
  });
};
