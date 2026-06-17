import { useAuthStore } from "../store/auth.store";

export function Navbar() {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="h-16 border-b border-zinc-800 bg-[#171717] px-6 flex items-center justify-between">
      <h1 className="font-semibold">AI Document Assistant</h1>

      <div className="text-sm text-zinc-400">{user?.email}</div>
    </header>
  );
}
