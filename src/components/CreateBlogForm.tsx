import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCreateBlog } from "@/hooks/useCreateBlog";

const CreateBlogForm = () => {
  const { mutate, isPending, isError } = useCreateBlog();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(
      {
        title,
        description,
        content,
        category: ["TECH"],
        date: new Date().toISOString(),
      },
      {
        onSuccess: () => {
          setTitle("");
          setDescription("");
          setContent("");
        },
      },
    );
  };

  return (
    <Card className="border-slate-200 shadow-sm overflow-hidden">
      <CardHeader className="py-3 px-5 border-b bg-slate-50/50">
        <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-500">
          New Story
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Blog Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="border-slate-200 focus-visible:ring-slate-900"
          />
          <Input
            placeholder="Short Summary"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="border-slate-200 focus-visible:ring-slate-900"
          />
          <Textarea
            placeholder="Full Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            required
            className="border-slate-200 focus-visible:ring-slate-900 resize-none"
          />

          {isError && (
            <p className="text-[10px] text-red-500 text-center">
              Failed to publish post.
            </p>
          )}

          <Button
            type="submit"
            disabled={isPending}
            className="w-full font-bold bg-slate-900 hover:bg-slate-800"
          >
            {isPending ? "Publishing..." : "Publish Story"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default CreateBlogForm;
