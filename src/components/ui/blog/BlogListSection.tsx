import React, { useMemo, useState } from "react";
import BlogCard, { type BlogPost } from "./BlogCard";
import BlogSidebar from "./BlogSidebar";

type BlogListSectionProps = {
  posts: BlogPost[];
  postsPerPage?: number;
  initialSearchQuery?: string;
  onPostClick?: (id: number) => void;
};

const BlogListSection: React.FC<BlogListSectionProps> = ({
  posts,
  postsPerPage = 4,
  initialSearchQuery = "",
  onPostClick,
}) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [page, setPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return [
      { name: "All", count: posts.length },
      ...unique.map((name) => ({
        name,
        count: posts.filter((p) => p.category === name).length,
      })),
    ];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;
      const matchesSearch = p.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (page - 1) * postsPerPage,
    page * postsPerPage
  );

  const recentPosts = posts.slice(0, 3);
  const openPost = (id: number) => {
    const post = posts.find((item) => item.id === id);
    if (post) setSelectedPost(post);
    onPostClick?.(id);
  };

  return (
    <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="max-w-[1320px] mx-auto">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => {
                setActiveCategory(cat.name);
                setPage(1);
              }}
              className={`px-5 py-2.5 rounded-full text-[13px] font-semibold border transition-colors duration-200 ${
                activeCategory === cat.name
                  ? "bg-[#2E7D5C] text-white border-[#2E7D5C]"
                  : "bg-white text-slate-600 border-slate-200 hover:border-[#2E7D5C] hover:text-[#2E7D5C]"
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr] lg:gap-10">
          {/* Main Grid */}
          <div>
            {paginatedPosts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {paginatedPosts.map((post) => (
                  <BlogCard key={post.id} post={post} onClick={openPost} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-slate-400 text-[14px]">
                No articles found.
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPage(i + 1)}
                    className={`w-10 h-10 rounded-full text-[13px] font-semibold transition-colors duration-200 ${
                      page === i + 1
                        ? "bg-[#2E7D5C] text-white"
                        : "bg-[#ffffff] text-slate-600 hover:bg-[#dddddd]"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <BlogSidebar  
            categories={categories.filter((c) => c.name !== "All")}
            recentPosts={recentPosts}
            onSearch={setSearchQuery}
            onPostClick={openPost}
            onCategoryClick={(cat) => {
              setActiveCategory(cat);
              setPage(1);
            }}
          />
        </div>
      </div>
      {selectedPost && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4" onClick={() => setSelectedPost(null)}>
          <section role="dialog" aria-modal="true" aria-labelledby="article-dialog-title" onClick={(event) => event.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button type="button" onClick={() => setSelectedPost(null)} aria-label="Close article" className="float-right rounded-full px-3 py-1 text-slate-600 hover:bg-slate-100">Close</button>
            <img src={selectedPost.image} alt="" className="mb-5 aspect-[16/8] w-full rounded-xl object-cover" />
            <p className="mb-2 text-sm font-semibold text-[#2E7D5C]">{selectedPost.category} · {selectedPost.date} · {selectedPost.readTime}</p>
            <h2 id="article-dialog-title" className="mb-4 text-2xl font-bold text-slate-900">{selectedPost.title}</h2>
            <p className="leading-7 text-slate-600">{selectedPost.excerpt}</p>
            <p className="mt-5 text-sm text-slate-500">By {selectedPost.author}</p>
          </section>
        </div>
      )}
    </section>
  );
};

export default BlogListSection;
