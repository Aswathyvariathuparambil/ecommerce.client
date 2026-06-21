import { useEffect, useState } from "react";
import type { User } from "../../types/user";

function Profile() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Assuming you store user in localStorage after login
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center text-white">
        No user found. Please login.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 text-white">
      <h1 className="mb-6 text-3xl font-bold">
        Profile
      </h1>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-400">
              Name
            </p>
            <p className="text-lg font-semibold">
              {user.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Email
            </p>
            <p className="text-lg font-semibold">
              {user.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Role
            </p>
            <p className="text-lg font-semibold">
              {user.role}
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="mt-6 w-full rounded-xl bg-red-500 py-3 font-semibold text-white hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;