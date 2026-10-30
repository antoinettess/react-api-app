import useFetch from "../../hooks/useFetch";
import "./CommentList.css";

interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}

interface CommentListProps {
  postId?: number;
}

export default function CommentList({ postId }: CommentListProps) {
  const url = postId
    ? `https://jsonplaceholder.typicode.com/comments?postId=${postId}`
    : "https://jsonplaceholder.typicode.com/comments";
  const { data, loading, error } = useFetch<Comment[]>(url);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>Нет данных</p>;
  return (
    <div className="comment-list">
      {data.map((comment) => (
        <div className="comment-card" key={comment.id}>
          <h3 className="comment-name">{comment.name}</h3>
          <p className="comment-email">{comment.email}</p>
          <p className="comment-body"> {comment.body}</p>
        </div>
      ))}
    </div>
  );
}
