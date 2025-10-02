"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function CustomerDetail() {
  const params = useParams();
  const { id } = params; // get customer id from URL
  const [customer, setCustomer] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const res = await fetch(`/api/customers/${id}`);
        if (!res.ok) throw new Error("Failed to fetch customer");
        const data = await res.json();
        setCustomer(data);
      } catch (err) {
        console.error(err);
        alert(err.message);
        router.push("/customers"); // fallback if fetch fails
      }
    };
    fetchCustomer();
  }, [id, router]);

  if (!customer) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-md mx-auto border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">{customer.name}</h1>
      <p><strong>Date of Birth:</strong> {new Date(customer.dateOfBirth).toLocaleDateString()}</p>
      <p><strong>Member Number:</strong> {customer.memberNumber}</p>
      <p><strong>Interests:</strong> {customer.interests}</p>
      <button
        onClick={() => router.push("/customers")}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Back to Customers
      </button>
    </div>
  );
}
