import React, { useState } from "react";
import { FaSearch, FaArrowRight } from "react-icons/fa";
import type { BlogPost } from "./BlogCard";

type BlogSidebarProps = {
  categories: { name: string; count: number }[];
  recentPosts: BlogPost[];
  onSearch?: (query: string) => void;
  onCategoryClick?: (category: string) => void;
  onPostClick?: (id: number) => void;
};

const BlogSidebar: React.FC<BlogSidebarProps> = ({
  categories,
  recentPosts,
  onSearch,
  onCategoryClick,
  onPostClick,
}) => {
  const [subscribeReady, setSubscribeReady] = useState(false);

  const submitSubscription = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email")?.toString() ?? "";
    const subject = encodeURIComponent("Health newsletter subscription");
    const body = encodeURIComponent(`Please add ${email} to the CareClinic newsletter.`);
    window.location.href = `mailto:info@careclinic.com?subject=${subject}&body=${body}`;
    setSubscribeReady(true);
  };

  return (
    <aside className="flex flex-col gap-6">
      {/* Search */}
      <div className="bg-[#ffffff] rounded-2xl p-6">
        <h3 className="text-[15px] font-bold text-slate-900 mb-4">
          Search Articles
        </h3>
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => onSearch?.(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-[13.5px] outline-none focus:border-[#2E7D5C]"
          />
          <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-[13px]" />
        </div>
      </div>

      {/* Categories */}
      <div className="bg-[#ffffff] rounded-2xl p-6">
        <h3 className="text-[15px] font-bold text-slate-900 mb-4">
          Categories
        </h3>
        <ul className="flex flex-col gap-1">
          {categories.map((cat) => (
            <li key={cat.name}>
              <button
                type="button"
                onClick={() => onCategoryClick?.(cat.name)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-[13.5px] text-slate-600 hover:bg-white hover:text-[#2E7D5C] transition-colors duration-200"
              >
                <span>{cat.name}</span>
                <span className="text-[11.5px] text-slate-400">
                  {cat.count}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Recent Posts */}
      <div className="bg-[#ffffff] rounded-2xl p-6">
        <h3 className="text-[15px] font-bold text-slate-900 mb-4">
          Recent Posts
        </h3>
        <div className="flex flex-col gap-4">
          {recentPosts.map((post) => (
            <button key={post.id} type="button" onClick={() => onPostClick?.(post.id)} className="group flex gap-3 text-left">
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                decoding="async"
                className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
              />
              <div>
                <h4 className="text-[13px] font-semibold text-slate-800 leading-snug line-clamp-2 group-hover:text-[#2E7D5C] transition-colors duration-200">
                  {post.title}
                </h4>
                <span className="text-[11.5px] text-slate-400">
                  {post.date}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="rounded-2xl p-6 bg-gradient-to-br from-green-800 to-green-900 text-white">
        <h3 className="text-[15px] font-bold mb-2">Stay Updated</h3>
        <p className="text-[13px] text-[#dddddd] leading-relaxed mb-4">
          Get the latest health tips delivered to your inbox.
        </p>
        <form onSubmit={submitSubscription}>
          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            className="mb-3 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-[13px] text-white placeholder:text-white/60 outline-none"
          />
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-[13px] font-semibold text-[#2E7D5C] transition-colors duration-200 hover:bg-[#dddddd]"
          >
            {subscribeReady ? "Email draft opened" : "Subscribe"} <FaArrowRight className="text-[11px]" />
          </button>
        </form>
      </div>
    </aside>
  );
};

export default BlogSidebar;
