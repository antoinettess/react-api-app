import "./Tabs.css";

export type Tab = "users" | "posts" | "comments";

interface TabsProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function Tabs({ activeTab, onTabChange }: TabsProps) {
  return (
    <div className="tabs">
      <button
        className={activeTab === "users" ? "tab active" : "tab"}
        onClick={() => onTabChange("users")}
      >
        Пользователи
      </button>
      <button
        className={activeTab === "posts" ? "tab active" : "tab"}
        onClick={() => onTabChange("posts")}
      >
        Посты
      </button>
      <button
        className={activeTab === "comments" ? "tab active" : "tab"}
        onClick={() => onTabChange("comments")}
      >
        Комментарии
      </button>
    </div>
  );
}
