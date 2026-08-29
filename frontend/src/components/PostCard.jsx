import { Link } from "react-router-dom";

function PostCard({ post }) {
  const plainText = post.content.replace(/<[^>]*>/g, "");

  return (
    <article className="post-card">
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="post-image"
        />
      )}

      <div className="post-content">
        <h2>{post.title}</h2>

        <p className="post-author">
          By {post.author?.name || "Unknown Author"}
        </p>

        <p className="post-preview">
          {plainText.substring(0, 150)}
          {plainText.length > 150 ? "..." : ""}
        </p>

        <Link
          to={`/posts/${post._id}`}
          className="read-more"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}

export default PostCard;