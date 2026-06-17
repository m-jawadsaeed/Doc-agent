import { Link, useLocation } from "react-router-dom";

const items = [
  {
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    label: "Documents",
    path: "/documents",
  },
  {
    label: "Chat",
    path: "/chat",
  },
  {
    label: "Profile",
    path: "/profile",
  },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside
      className="
      w-64
      border-r
      bg-white
      min-h-screen
      "
    >
      <div className="p-4">
        <h2 className="font-bold text-xl">AI Assistant</h2>
      </div>

      <nav className="p-2">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`
            block
            p-3
            rounded
            mb-2
            ${location.pathname === item.path ? "bg-gray-100" : ""}
          `}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
