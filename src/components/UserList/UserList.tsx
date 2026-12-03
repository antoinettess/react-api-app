import { API_BASE_URL } from "../../api/constants";
import useFetch from "../../hooks/useFetch";
import DataState from "../DataState";
import "./UserList.css";
import type { User } from "../../api/types";

export default function UserList() {
  const { data, loading, error, refetch } = useFetch<User[]>(
    `${API_BASE_URL}/users`,
  );

  return (
    <DataState
      loading={loading}
      error={error}
      data={data}
      emptyMessage="Нет пользователей"
      onRetry={refetch}
      render={(users) => (
        <div className="user-list">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p>{user.phone}</p>
              <p className="company">{user.company.name}</p>
            </div>
          ))}
        </div>
      )}
    />
  );
}
