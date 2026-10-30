import useFetch from "../../hooks/useFetch";
import PostItem from "../PostItem/PostItem";
import "./PostList.css";

export interface Post {
  id: number;
  title: string;
  body: string;
}
export default function PostList() {
  const { data, loading, error } = useFetch<Post[]>(
    "https://jsonplaceholder.typicode.com/posts",
  );
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>Нет данных</p>;
  return (
    <div className="post-list">
      {data.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}
