export default function PostCard({ post }) {
  return (
    <div className="bg-gray-900 rounded-2xl p-5 shadow-lg hover:scale-105 transition">
      <h2 className="text-lg font-semibold text-blue-400 mb-2">
        {post.title}
      </h2>

      <p className="text-gray-300 text-sm mb-4">
        {post.content.slice(0, 100)}...
      </p>

      <div className="flex justify-between text-gray-400 text-xs">
        <span>👍 {post.likes || 0}</span>
        <span>💬 {post.comments?.length || 0}</span>
      </div>
    </div>
  );
}