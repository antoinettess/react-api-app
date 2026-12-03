import { API_BASE_URL } from "../../api/constants";
import useFetch from "../../hooks/useFetch";
import DataState from "../DataState";
import PostItem from "../PostItem/PostItem";
import "./PostList.css";
import type { Post } from "../../api/types";

export default function PostList() {
  const { data, loading, error, refetch } = useFetch<Post[]>(
    `${API_BASE_URL}/posts`,
  );

  return (
    <DataState
      loading={loading}
      error={error}
      data={data}
      emptyMessage="Нет постов"
      onRetry={refetch}
      render={(posts) => (
        <div className="post-list">
          {posts.map((post) => (
            <PostItem key={post.id} post={post} />
          ))}
        </div>
      )}
    />
  );
}
