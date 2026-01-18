import { useState } from "react";
import CreateBlogForm from "./components/CreateBlogForm";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";
import { useBlogs } from "./hooks/useBlogs";
import { useBlog } from "@/hooks/useBlog";

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  const { data: blogs, isLoading, isError } = useBlogs();
  const { data: selectedBlog, isLoading: isBlogLoading } =
    useBlog(selectedBlogId);

  if (isError) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center p-8 bg-white rounded-xl border shadow-sm">
          <p className="text-destructive font-bold">Server Connection Failed</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 text-sm underline text-slate-500"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9fafb] text-slate-900 antialiased selection:bg-slate-200">
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
         
          <div className="lg:col-span-4 space-y-8">
            <section className="space-y-6">
              <CreateBlogForm />

              <div className="space-y-3">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 px-1">
                  Latest Stories
                </h2>
                <div className="max-h-[65vh] overflow-y-auto pr-1 custom-scrollbar">
                  <BlogList
                    blogs={blogs ?? []}
                    selectedBlogId={selectedBlogId}
                    isLoading={isLoading}
                    onSelect={setSelectedBlogId}
                  />
                </div>
              </div>
            </section>
          </div>

       
          <div className="lg:col-span-8">
            <div className="sticky top-10 rounded-2xl border border-slate-200 bg-white shadow-sm min-h-[80vh] overflow-hidden">
              {selectedBlogId ? (
                <div className="p-8 md:p-12">
                  <BlogDetail blog={selectedBlog} isLoading={isBlogLoading} />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[75vh] text-center p-12">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 border border-slate-100">
                    <span className="text-2xl">📖</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Select a story to read
                  </h3>
                  <p className="text-slate-500 text-sm max-w-[240px] mt-2">
                    Choose a post from the feed on the left to view the full
                    content here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
