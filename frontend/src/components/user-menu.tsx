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
    <div className="flex items-center gap-4">
      <span>{user?.email}</span>

      <button
        onClick={handleLogout}
        className="
        border
        px-3
        py-1
        rounded
        "
      >
        Logout
      </button>
    </div>
  );
}
