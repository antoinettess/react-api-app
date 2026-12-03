import "./Tabs.css";

export type Tab = "users" | "posts" | "comments";

const TABS: { key: Tab; label: string }[] = [
  { key: "users", label: "Пользователи" },
  { key: "posts", label: "Посты" },
  { key: "comments", label: "Комментарии" },
];

interface TabsProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function Tabs({ activeTab, onTabChange }: TabsProps) {
  return (
    <div className="tabs">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          className={activeTab === tab.key ? "tab active" : "tab"}
          onClick={() => onTabChange(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
