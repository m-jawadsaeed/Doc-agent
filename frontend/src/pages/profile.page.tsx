import { useAuthStore } from "../store/auth.store";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Profile</h1>

      <div className="bg-[#171717] border border-zinc-800 rounded-3xl p-8 max-w-xl">
        <div className="space-y-4">
          <div>
            <label className="text-zinc-500">User ID</label>

            <p>{user?.id}</p>
          </div>

          <div>
            <label className="text-zinc-500">Email</label>

            <p>{user?.email}</p>
          </div>

          <div>
            <label className="text-zinc-500">Role</label>

            <p>
              <p>{user?.role ?? "USER"}</p>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
