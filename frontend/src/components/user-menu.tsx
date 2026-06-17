import { useNavigate } from "react-router-dom";
import { useLogout } from "../hooks/useLogout";
import { useAuthStore } from "../store/auth.store";

export function UserMenu() {
  const navigate = useNavigate();

  const logout = useLogout();

  const user = useAuthStore((state) => state.user);

  async function handleLogout() {
    await logout.mutateAsync();

    navigate("/login");
  }

  return (
    <div className="flex items-center gap-3">
      <div className="text-sm text-zinc-400">{user?.email}</div>

      <button
        onClick={handleLogout}
        className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700"
      >
        Logout
      </button>
    </div>
  );
}
