"use client";

import React, { useEffect, useState } from "react";

// Types
type Dish = {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
};

type CurrentUserResponse = unknown; // placeholder if needed elsewhere

// Helper to generate id
const uid = (): string => Math.random().toString(36).slice(2, 9);

// Initial 10 dishes
const initialDishes: Dish[] = [
  { id: uid(), name: "Paneer Butter Masala", price: 220, category: "Main", description: "Creamy paneer curry with butter and spices." },
  { id: uid(), name: "Chole Bhature", price: 140, category: "Combo", description: "Spicy chole served with fluffy bhature." },
  { id: uid(), name: "Aloo Paratha", price: 80, category: "Breakfast", description: "Stuffed potato paratha with curd and pickle." },
  { id: uid(), name: "Masala Dosa", price: 110, category: "Breakfast", description: "Crispy dosa with spiced potato filling." },
  { id: uid(), name: "Butter Naan", price: 30, category: "Bread", description: "Soft tandoori naan brushed with butter." },
  { id: uid(), name: "Samosa (2 pcs)", price: 60, category: "Snack", description: "Crispy pastry stuffed with spiced potatoes." },
  { id: uid(), name: "Veg Biryani", price: 180, category: "Main", description: "Aromatic basmati rice with mixed vegetables." },
  { id: uid(), name: "Rasgulla (2 pcs)", price: 90, category: "Dessert", description: "Soft cottage cheese balls in sugar syrup." },
  { id: uid(), name: "Tandoori Chicken", price: 260, category: "Main", description: "Charred, spiced and juicy chicken cooked in tandoor." },
  { id: uid(), name: "Mango Lassi", price: 70, category: "Beverage", description: "Sweet mango yogurt drink." },
];

export default function MenuManager(){
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [editing, setEditing] = useState<Dish | null>(null);
  const [showForm, setShowForm] = useState(false);

  // load from localStorage or initial
  useEffect(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem("hotel_menu_dishes") : null;
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Dish[];
        setDishes(initialDishes);
      } catch (e) {
        setDishes(initialDishes);
      }
    } else {
      setDishes(initialDishes);
    }
  }, []);

  // persist
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("hotel_menu_dishes", JSON.stringify(dishes));
  }, [dishes]);

  const handleDelete = (id: string) => {
    if (!confirm("Delete this dish?")) return;
    setDishes((prev) => prev.filter((d) => d.id !== id));
  };

  const handleEdit = (dish: Dish) => {
    setEditing(dish);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditing(null);
    setShowForm(true);
  };

  const handleSave = (dish: Dish) => {
    if (editing) {
      // update
      setDishes((prev) => prev.map((d) => (d.id === dish.id ? dish : d)));
    } else {
      // add
      setDishes((prev) => [{ ...dish, id: uid() }, ...prev]);
    }

    setShowForm(false);
    setEditing(null);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto bg-background shadow-md rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Hotel Menu Manager</h2>
          <div className="space-x-2">
            <button
              onClick={() => {
                if (typeof window !== "undefined") {
                  localStorage.removeItem("hotel_menu_dishes");
                }
                setDishes(initialDishes);
              }}
              className="px-3 py-1 bg-red-100 text-red-700 rounded-md text-sm"
            >
              Reset
            </button>

            <button
              onClick={handleAddNew}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              + Add Dish
            </button>
          </div>
        </div>

        <div className="overflow-x-auto bg-background">
          <table className="w-full table-auto bg-background border-collapse">
            <thead>
              <tr className="text-left text-sm text-gray-600 border-b bg-background">
                <th className="py-2 px-3">Name</th>
                <th className="py-2 px-3">Category</th>
                <th className="py-2 px-3">Price (₹)</th>
                <th className="py-2 px-3">Description</th>
                <th className="py-2 px-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {dishes.map((dish) => (
                <tr key={dish.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-3 w-48">{dish.name}</td>
                  <td className="py-3 px-3 w-32">{dish.category}</td>
                  <td className="py-3 px-3 w-24">{dish.price}</td>
                  <td className="py-3 px-3">{dish.description}</td>
                  <td className="py-3 px-3 w-40">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(dish)}
                        className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-md text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(dish.id)}
                        className="px-3 py-1 bg-red-100 text-red-700 rounded-md text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Drawer / Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg w-full max-w-lg p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">
                {editing ? "Edit Dish" : "Add New Dish"}
              </h3>

              <DishForm initial={editing} onCancel={() => { setShowForm(false); setEditing(null); }} onSave={handleSave} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// DishForm component
function DishForm({ initial, onSave, onCancel }: { initial: Dish | null; onSave: (d: Dish) => void; onCancel: () => void; }) {
  const [name, setName] = useState<string>(initial?.name ?? "");
  const [price, setPrice] = useState<number>(initial?.price ?? 0);
  const [category, setCategory] = useState<string>(initial?.category ?? "Main");
  const [description, setDescription] = useState<string>(initial?.description ?? "");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return alert("Name is required");
    const dish: Dish = {
      id: initial?.id ?? uid(),
      name: name.trim(),
      price: Number(price),
      category,
      description: description.trim(),
    };

    onSave(dish);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-3 bg-background ">
        <label className="text-sm">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="border p-2 rounded bg-background" />

        <label className="text-sm">Price (₹)</label>
        <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="border p-2 rounded" />

        <label className="text-sm">Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
          <option>Breakfast</option>
          <option>Main</option>
          <option>Snack</option>
          <option>Dessert</option>
          <option>Beverage</option>
          <option>Combo</option>
          <option>Bread</option>
        </select>

        <label className="text-sm">Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2 rounded" />

        <div className="flex justify-end gap-2 mt-2">
          <button type="button" onClick={onCancel} className="px-3 py-2 bg-background rounded">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
        </div>
      </div>
    </form>
  );
}
