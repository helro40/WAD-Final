"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddCustomer() {
  const [form, setForm] = useState({
    name: "",
    dateOfBirth: "",
    memberNumber: "",
    interests: "",
  });
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.push("/customers");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Add Customer</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="dateOfBirth"
          type="date"
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="memberNumber"
          type="number"
          placeholder="Member Number"
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="interests"
          placeholder="Interests"
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Save
        </button>
      </form>
    </div>
  );
}
