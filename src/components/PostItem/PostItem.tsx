import { useState } from "react";
import CommentList from "../CommentList/CommentList";
import "./PostItem.css";
import { Post } from "../PostList/PostList";

interface PostItemProps {
  post: Post;
}

export default function PostItem({ post }: PostItemProps) {
  const [showComments, setShowComments] = useState(false);
  return (
    <div className="post-card">
      <div onClick={() => setShowComments(!showComments)}>
        <h3 className="post-title">{post.title}</h3>
        <p className="post-body">{post.body}</p>
      </div>
      <div className="post-comments">
        {showComments && <CommentList postId={post.id} />}
      </div>
    </div>
  );
}
