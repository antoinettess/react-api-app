import { useState } from "react";
import CommentList from "../CommentList/CommentList";
import "./PostItem.css";
import type { Post } from "../../api/types";

interface PostItemProps {
  post: Post;
}

export default function PostItem({ post }: PostItemProps) {
  const [showComments, setShowComments] = useState(false);
  return (
    <div className="post-card">
      <button
        onClick={() => setShowComments((prev) => !prev)}
        style={{
          display: "block",
          width: "100%",
          textAlign: "left",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
      >
        <span className="post-title">{post.title}</span>
        <span className="post-body">{post.body}</span>
      </button>
      <div className="post-comments">
        {showComments && <CommentList postId={post.id} />}
      </div>
    </div>
  );
}
