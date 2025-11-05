import { getPosts } from "@actions/getPosts";
import { Post } from "@components/Post";

export default async function Blog() {

  const posts = await getPosts();


  return (
    <div className="flex flex-col gap-10">
      {posts.map((post) => (
        <Post
        post={post}
        key={post.id}
        />
      ) )}
    </div>
  );
}
