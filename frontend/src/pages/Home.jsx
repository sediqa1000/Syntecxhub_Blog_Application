import { useEffect, useState } from "react";
import API from "../api";
import PostCard from "../components/PostCard";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      const response = await API.get("/posts");
      setPosts(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load posts. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to BlogSpace</h1>
        <p>
          Share your ideas, stories, knowledge and experiences
          with the world.
        </p>
      </section>

      <section className="posts-section">
        <h2>Latest Posts</h2>

        {loading && <p className="message">Loading posts...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && posts.length === 0 && (
          <p className="message">
            No posts yet. Be the first to create one!
          </p>
        )}

        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;