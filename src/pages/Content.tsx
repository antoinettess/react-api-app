import { useState } from "react";
import Tabs, { Tab } from "../components/Tabs/Tabs";
import UserList from "../components/UserList/UserList";
import PostList from "../components/PostList/PostList";
import CommentList from "../components/CommentList/CommentList";

export default function Content() {
  const [activeTab, setActiveTab] = useState<Tab>("users");
  return (
    <div>
      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "users" && <UserList />}
      {activeTab === "posts" && <PostList />}
      {activeTab === "comments" && <CommentList />}
    </div>
  );
}
