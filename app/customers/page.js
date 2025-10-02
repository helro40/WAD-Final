"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

export default function CustomersPage() {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";
  const { register, handleSubmit } = useForm();
  const [customers, setCustomers] = useState([]);

  const fetchCustomers = async () => {
    const res = await fetch(`${API_BASE}/customers`);
    const data = await res.json();
    setCustomers(data);
  };

  const createCustomer = (data) => {
    fetch(`${API_BASE}/customers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(() => fetchCustomers());
  };

  const deleteById = (id) => async () => {
    if (!confirm("Are you sure?")) return;
    await fetch(`${API_BASE}/customers/${id}`, { method: "DELETE" });
    fetchCustomers();
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="flex flex-row gap-4">
      {/* Form */}
      <div className="flex-1 w-64 border p-4 m-4 bg-white">
        <h1 className="text-2xl font-bold mb-4">Add Customer</h1>
        <form onSubmit={handleSubmit(createCustomer)} className="space-y-3">
          <div>
            <label>Name:</label>
            <input
              {...register("name", { required: true })}
              className="border border-black w-full p-1 rounded"
            />
          </div>
          <div>
            <label>Date of Birth:</label>
            <input
              type="date"
              {...register("dateOfBirth", { required: true })}
              className="border border-black w-full p-1 rounded"
            />
          </div>
          <div>
            <label>Member Number:</label>
            <input
              type="number"
              {...register("memberNumber", { required: true })}
              className="border border-black w-full p-1 rounded"
            />
          </div>
          <div>
            <label>Interests:</label>
            <input
              {...register("interests")}
              className="border border-black w-full p-1 rounded"
            />
          </div>
          <input
            type="submit"
            value="Add"
            className="bg-blue-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full w-full mt-2"
          />
        </form>
      </div>

      {/* Customer List */}
      <div className="flex-1 w-64 border m-4 p-4 bg-slate-200">
        <h1 className="text-2xl font-bold">Customers ({customers.length})</h1>
        <ul className="list-disc ml-6">
          {customers.map((c) => (
            <li key={c._id} className="mb-2">
              <button
                className="border p-1 mr-2 rounded"
                onClick={deleteById(c._id)}
              >
                ❌
              </button>
              <Link
                href={`/customers/${c._id}`}
                className="font-bold underline"
              >
                {c.name}
              </Link>{" "}
              - DOB: {new Date(c.dateOfBirth).toLocaleDateString()}, Member #
              {c.memberNumber}, Interests: {c.interests}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
