import { useEffect, useState } from "react";
import API from "../api/axios";

function Home() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");

  const fetchPosts = async () => {
    try {
      const { data } = await API.get("/posts");
      setPosts(data);
    } catch (error) {
      console.error(
        "Error fetching posts:",
        error.response?.data || error.message,
      );
    }
  };

  const createPost = async () => {
    if (!content.trim()) return;

    try {
      // ✅ CHANGED HERE
      await API.post("/posts/create", { content });

      setContent("");
      fetchPosts();
    } catch (error) {
      console.error(
        "Error creating post:",
        error.response?.data || error.message,
      );
    }
  };

  const likePost = async (id) => {
    try {
      await API.put(`/posts/like/${id}`);
      fetchPosts();
    } catch (error) {
      console.error(
        "Error liking post:",
        error.response?.data || error.message,
      );
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="page-container">
      <h2>Social Feed</h2>

      <div className="feed-input">
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
        />
        <button onClick={createPost}>Post</button>
      </div>

      {posts.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "10px", color: "#666" }}>
          No posts yet. Be the first to post!
        </p>
      ) : (
        posts.map((post) => (
          <div className="post-card" key={post._id}>
            <h4>@{post.user?.username}</h4>
            <p>{post.content}</p>
            <button onClick={() => likePost(post._id)}>
              ❤️ Like ({post.likes.length})
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
