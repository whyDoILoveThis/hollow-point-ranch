"use client";

import { useEffect, useState } from "react";
import { Trash2, Plus, ChevronUp, ChevronDown } from "lucide-react";
import type { Breed } from "@/lib/types";

export default function BreedsAdmin() {
  const [breeds, setBreeds] = useState<Breed[]>([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchBreeds();
  }, []);

  async function fetchBreeds() {
    try {
      const res = await fetch("/api/breeds");
      const data = await res.json();
      setBreeds(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching breeds:", error);
    } finally {
      setLoading(false);
    }
  }

  async function addBreed() {
    if (!newName.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/breeds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName.trim(),
          order: breeds.length,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        console.error("API error:", err);
        alert("Failed to add breed. Check console for details.");
        return;
      }
      const doc = await res.json();
      setBreeds([...breeds, doc]);
      setNewName("");
    } catch (error) {
      console.error("Error adding breed:", error);
      alert("Failed to add breed. Check console for details.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteBreed(id: string) {
    if (
      !confirm(
        "Delete this breed tab? Photos under it won't be deleted but will be hidden.",
      )
    )
      return;
    try {
      await fetch(`/api/breeds/${id}`, { method: "DELETE" });
      setBreeds(breeds.filter((b) => b.$id !== id));
    } catch (error) {
      console.error("Error deleting breed:", error);
    }
  }

  async function updateBreedName(id: string, name: string) {
    try {
      await fetch(`/api/breeds/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      setBreeds(breeds.map((b) => (b.$id === id ? { ...b, name } : b)));
    } catch (error) {
      console.error("Error updating breed:", error);
    }
  }

  async function moveBreed(index: number, direction: "up" | "down") {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= breeds.length) return;

    const updated = [...breeds];
    const [moved] = updated.splice(index, 1);
    updated.splice(newIndex, 0, moved);

    // Update order values
    const reordered = updated.map((b, i) => ({ ...b, order: i }));
    setBreeds(reordered);

    // Persist both changed items
    try {
      await Promise.all(
        reordered.map((b, i) =>
          fetch(`/api/breeds/${b.$id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ order: i }),
          }),
        ),
      );
    } catch (error) {
      console.error("Error reordering breeds:", error);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
        Manage Breeds / Tabs
      </h1>
      <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">
        Each breed becomes a tab on the public site. Photos are organized under
        these tabs.
      </p>

      {/* Add New Breed */}
      <div className="flex gap-3 mb-8">
        <input
          type="text"
          placeholder="e.g. Nigerian Dwarf, Silkie Chickens..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addBreed()}
          className="flex-1 px-4 py-2 border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
        <button
          onClick={addBreed}
          disabled={saving || !newName.trim()}
          className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Tab
        </button>
      </div>

      {/* Breed List */}
      {breeds.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
          <p className="text-zinc-500 dark:text-zinc-400">
            No breeds yet. Add your first one above!
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 divide-y divide-zinc-100 dark:divide-zinc-700">
          {breeds.map((breed, index) => (
            <div
              key={breed.$id ?? `breed-${index}`}
              className="flex items-center gap-3 px-4 py-3 group"
            >
              <div className="flex flex-col">
                <button
                  onClick={() => moveBreed(index, "up")}
                  disabled={index === 0}
                  className="p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 disabled:opacity-20 disabled:cursor-not-allowed"
                  title="Move up"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => moveBreed(index, "down")}
                  disabled={index === breeds.length - 1}
                  className="p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 disabled:opacity-20 disabled:cursor-not-allowed"
                  title="Move down"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                defaultValue={breed.name}
                onBlur={(e) => {
                  if (e.target.value !== breed.name) {
                    updateBreedName(breed.$id, e.target.value);
                  }
                }}
                className="flex-1 px-3 py-1.5 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-600 focus:border-amber-400 rounded-md text-sm dark:text-zinc-100 dark:bg-transparent focus:outline-none focus:ring-1 focus:ring-amber-400 transition-colors"
              />
              <button
                onClick={() => deleteBreed(breed.$id)}
                className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-md opacity-0 group-hover:opacity-100 transition-all"
                title="Delete breed"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
