import useFetch from "../../hooks/useFetch";
import "./UserList.css";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: {
    name: string;
  };
}
export default function UserList() {
  const { data, loading, error } = useFetch<User[]>(
    "https://jsonplaceholder.typicode.com/users",
  );
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>Нет данных</p>;
  return (
    <div className="user-list">
      {data.map((user) => (
        <div key={user.id} className="user-card">
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.phone}</p>
          <p className="company">{user.company.name}</p>
        </div>
      ))}
    </div>
  );
}
