import { useEffect, useState } from "react";
import type { User } from "../../types/user";

function EditProfile() {
  const [form, setForm] = useState<User>({
    id: 0,
    name: "",
    email: "",
    role: "USER",
  });

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setForm(JSON.parse(saved));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(form));

    alert("Profile updated!");
  };

  return (
    <div className="mx-auto max-w-xl p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">
        Edit Profile
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded border p-3 text-black"
          placeholder="Name"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full rounded border p-3 text-black"
          placeholder="Email"
        />

        <button className="w-full rounded bg-blue-600 py-3">
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditProfile;