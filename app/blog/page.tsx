import { getBlogList } from "../lib/blogApi";
import BlogListingClient from "./BlogListingClient";

export default async function BlogPage() {
  const posts = await getBlogList();
  return <BlogListingClient posts={posts} />;
}
