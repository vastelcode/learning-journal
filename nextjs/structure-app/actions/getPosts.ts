import { Post, posts } from "../config/posts-config";

export const getPosts: () => Promise<Post[]> = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(posts);
    },3000)
  })
}