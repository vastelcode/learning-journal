import { Post as PostType } from "@config/posts-config";

interface PostProps {
  post: PostType;
}

export const Post = ({ post }: PostProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition-shadow">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h2>
      
      <p className="text-gray-600 mb-3">{post.content}</p>
      
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {post.tags.map((tag : string) => (
            <span 
              key={tag}
              className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <span className="text-gray-500 text-sm">
          {new Date(post.date).toLocaleDateString('ru-RU')}
        </span>
      </div>
    </div>
  );
};