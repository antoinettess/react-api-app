import { API_BASE_URL } from "../../api/constants";
import useFetch from "../../hooks/useFetch";
import DataState from "../DataState";
import "./CommentList.css";
import type { Comment } from "../../api/types";

interface CommentListProps {
  postId?: number;
}

export default function CommentList({ postId }: CommentListProps) {
  const url = postId
    ? `${API_BASE_URL}/comments?postId=${postId}`
    : `${API_BASE_URL}/comments`;

  const { data, loading, error, refetch } = useFetch<Comment[]>(url);

  return (
    <DataState
      loading={loading}
      error={error}
      data={data}
      emptyMessage="Нет комментариев"
      onRetry={refetch}
      render={(comments) => (
        <div className="comment-list">
          {comments.map((comment) => (
            <div className="comment-card" key={comment.id}>
              <h3 className="comment-name">{comment.name}</h3>
              <p className="comment-email">{comment.email}</p>
              <p className="comment-body">{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    />
  );
}
