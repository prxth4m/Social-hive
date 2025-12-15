import { getPosts } from "@/actions/post.action";
import CreatePost from "@/components/post/create-post";
import FollowSuggestions from "@/components/follow/follow-suggestions";
import PostCard from "@/components/post/post-card";
import { currentUser } from "@clerk/nextjs/server";

export default async function Home() {
  const user = await currentUser();
  const posts = await getPosts();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
      <div className="lg:col-span-6">
        {/*Create Post*/}
        {user ? <CreatePost /> : null}
        {/*Posts*/}
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} userId={post.id} post={post} />
          ))}
        </div>
      </div>
      {/*Follow suggestions*/}
      <div className="hidden lg:block lg:col-span-4 sticky top-20">
        <FollowSuggestions />
      </div>
    </div>
  );
}
