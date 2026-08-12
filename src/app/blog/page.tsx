import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog | Teste Petrobras",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Artigos de exemplo, cada um em uma rota dinâmica (
        <code>/blog/[slug]</code>).
      </p>
      <ul className="mt-10 space-y-6">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="text-lg font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              {post.title}
            </Link>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {post.excerpt}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
