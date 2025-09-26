"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Spot } from "@/types";

interface AddSpotFormProps {
  onSpotAdded?: (spot: Spot) => void;
}

export default function AddSpotForm({ onSpotAdded }: AddSpotFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<string>(""); // keep as string for input
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    if (!price || isNaN(Number(price))) {
      setError("Price must be a number");
      return;
    }

    setLoading(true);

    try {
      const numericPrice = Number(price);

      const { data, error: sbError } = await supabase
        .from("spots")
        .insert([{ title: title.trim(), description: description.trim(), price: numericPrice }])
        .select("*")
        .single();

      if (sbError) {
        console.error("Supabase insert error:", sbError);
        setError(sbError.message ?? JSON.stringify(sbError));
      } else if (data) {
        setSuccess(true);
        setTitle("");
        setDescription("");
        setPrice("");
        if (onSpotAdded) onSpotAdded(data as Spot);
      }
    } catch (err: any) {
      console.error("Unexpected error:", err);
      setError(err.message ?? String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Add a New Camper Spot</h2>

      {error && <p className="text-red-500 mb-2">Error: {error}</p>}
      {success && <p className="text-green-500 mb-2">Spot added successfully!</p>}

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 mb-2 w-full rounded"
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 mb-2 w-full rounded"
      />
      <input
        type="number"
        placeholder="Price per night"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="border p-2 mb-2 w-full rounded"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add Spot"}
      </button>
    </form>
  );
}
