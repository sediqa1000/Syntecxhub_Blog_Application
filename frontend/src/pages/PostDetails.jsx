import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../api";

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  const fetchPost = async () => {
    try {
      const response = await API.get(`/posts/${id}`);
      setPost(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load this post."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/posts/${id}`);
      navigate("/");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to delete post."
      );
    }
  };

  if (loading) {
    return <p className="message">Loading post...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!post) {
    return <p className="message">Post not found.</p>;
  }

  const isAuthor =
    currentUser &&
    post.author?._id === currentUser.id;

  return (
    <article className="post-details">
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="details-image"
        />
      )}

      <div className="details-content">
        <Link to="/" className="back-link">
          ← Back to Posts
        </Link>

        <h1>{post.title}</h1>

        <p className="details-author">
          By {post.author?.name || "Unknown Author"}
        </p>

        <p className="details-date">
          {new Date(post.createdAt).toLocaleDateString()}
        </p>

        <div
          className="rich-content"
          dangerouslySetInnerHTML={{
            __html: post.content,
          }}
        />

        {isAuthor && (
          <div className="post-actions">
            <Link
              to={`/edit/${post._id}`}
              className="edit-btn"
            >
              Edit Post
            </Link>

            <button
              onClick={handleDelete}
              className="delete-btn"
            >
              Delete Post
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default PostDetails;