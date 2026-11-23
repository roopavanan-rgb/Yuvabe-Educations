import FeaturedPostsSwiper from "./FeaturedPostsSwiper";
import { getPublishedPosts } from "@/lib/blogs";

export default async function FeaturedPosts() {
  const allPosts = await getPublishedPosts(); // newest first
  const featuredPosts = allPosts.filter((post) => post.isfeaturedpost);
  const postsToDisplay = featuredPosts.length > 0 ? featuredPosts : allPosts.slice(0, 5);

  if (postsToDisplay.length === 0) {
    return <p>No featured posts found.</p>;
  }

  return <FeaturedPostsSwiper posts={postsToDisplay} />;
}
