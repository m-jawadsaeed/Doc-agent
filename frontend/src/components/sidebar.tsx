import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  User,
  Plus,
  LogOut
} from "lucide-react";
import axios from "axios";
import { useAuthStore } from "../store/auth.store";


const items = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Documents",
    path: "/documents",
    icon: FileText,
  },
  {
    label: "Chat",
    path: "/chat",
    icon: MessageSquare,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: User,
  },
];

export function Sidebar() {
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const token = useAuthStore((state) => state.accessToken);

  async function createChat() {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/conversations`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    navigate(`/chat?id=${response.data.id}`);
  }

  return (
    <aside className="w-72 border-r border-zinc-800 bg-[#171717] flex flex-col">
      <div className="p-4">
        <button
          onClick={createChat}
          className="w-full bg-white text-black rounded-xl py-3 font-medium flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <nav className="flex-1 px-3">
        {items.map((item) => {
          const Icon = item.icon;

          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition
              ${
                active
                  ? "bg-zinc-800 text-white"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="text-sm text-zinc-400">AI Document Assistant</div>
      </div>
      <div className="p-4 border-t border-zinc-800">
        <button
          onClick={handleLogout}
          className="
          w-full
          flex
          items-center
          gap-2
          rounded-xl
          px-4
          py-3
          text-red-400
          hover:bg-zinc-800
          transition
        "
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
