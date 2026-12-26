import Link from "next/link";

import { metaData } from "@/config/site";
import { formatDate, getAllBlogsMetadata } from "@/lib/utils";
import Paper from "@/components/layout/paper";
import { RunningHead } from "@/components/newspaper/typeset";

export const metadata = {
  title: "Blogs",
  description: "Some of my writings about stuffs",
  metadataBase: new URL(metaData.baseUrl),
  openGraph: {
    images: "/og?title=Blogs&font=vt323",
  },
};

export default async function BlogsPage() {
  const blogs = await getAllBlogsMetadata();

  return (
    <>
      <div data-press="blogs">
        <Paper />
        <div className="mx-auto max-w-[1900px] px-4 pb-24 font-slab text-lg text-black/80">
          <RunningHead title="Essays" />
          <div className="ink">
            <h1 className="main-heading py-4 text-center font-gloucester">
              ESSAYS &amp; OPINION
            </h1>
            <div className="mx-auto max-w-4xl">
              {blogs.map((blog) => (
                <article
                  key={blog.href}
                  className="border-t border-black py-4 last:border-b"
                >
                  <Link
                    href={blog.href}
                    className="sec-heading font-gloucester hover:underline"
                  >
                    {blog.title}
                  </Link>
                  <p className="pt-2 text-sm uppercase">
                    By Dharmesh, {formatDate(blog.publishedAt)}
                  </p>
                  <p className="pt-2">{blog.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div data-press-off="blogs">
        <h2 className="text-2xl">My Blogs</h2>
        <ul className="pl-6 pt-5">
          {blogs.map((blog, index) => (
            <li
              key={index}
              className="text-md list-disc pl-3 font-medium underline"
            >
              <Link href={`${blog.href}`}>{blog.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
