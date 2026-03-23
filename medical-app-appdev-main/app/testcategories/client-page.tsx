"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCategory, updateCategory, deleteCategory } from "./actions";
import { Category } from "@/types";

export default function CategoriesClientPage({
  initialCategories,
}: {
  initialCategories: Category[];
}) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    if (editingCategory) {
      await updateCategory(editingCategory.id, formData);
    } else {
      await createCategory(formData);
    }
    setIsLoading(false);
    setIsModalOpen(false);
    setEditingCategory(null);
    router.refresh();
  }

  async function handleDelete(id: any) {
    if (confirm("Are you sure you want to delete this category?")) {
      setIsLoading(true);
      await deleteCategory(id);
      setIsLoading(false);
      router.refresh();
    }
  }

  function openCreateModal() {
    setEditingCategory(null);
    setIsModalOpen(true);
  }

  function openEditModal(category: Category) {
    setEditingCategory(category);
    setIsModalOpen(true);
  }

  return (
    <>
      {/* Header */}
      <div className="mb-8 flex items-end justify-between">
        <div>
          <span
            className="inline-block text-xs font-medium tracking-widest uppercase mb-2 px-3 py-1 rounded-full"
            style={{ background: "var(--primary-light)", color: "var(--primary)" }}
          >
            Organization
          </span>
          <h1
            className="text-3xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Test Categories
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            Organize medical tests into categories like CBC, LFT, and more.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          style={{ background: "var(--primary)", color: "#fff" }}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M8 3v10M3 8h10" strokeLinecap="round" />
          </svg>
          Add Category
        </button>
      </div>

      {/* Table */}
      <div
        className="rounded-2xl border overflow-hidden"
        style={{ background: "var(--card-bg)", borderColor: "var(--border)" }}
      >
        <table className="min-w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--background)" }}>
              <th
                className="px-6 py-3 text-left text-xs font-medium tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                Name
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                Description
              </th>
              <th
                className="px-6 py-3 text-right text-xs font-medium tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {initialCategories.map((category, i) => (
              <tr
                key={category.id}
                className="transition-colors duration-150 hover:bg-blue-50"
                style={{ borderTop: i !== 0 ? "1px solid var(--border)" : undefined }}
              >
                <td className="px-6 py-4 text-sm font-medium" style={{ color: "var(--foreground)" }}>
                  {category.name}
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: "var(--text-muted)" }}>
                  {category.description}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => openEditModal(category)}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg mr-2 transition-colors duration-150"
                    style={{ color: "var(--primary)", background: "var(--primary-light)" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg transition-colors duration-150"
                    style={{ color: "#dc2626", background: "#fef2f2" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {initialCategories.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-sm" style={{ color: "var(--text-muted)" }}>
                  <div className="flex flex-col items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-8 h-8 opacity-30">
                      <rect x="3" y="3" width="8" height="8" rx="1.5" />
                      <rect x="13" y="3" width="8" height="8" rx="1.5" />
                      <rect x="3" y="13" width="8" height="8" rx="1.5" />
                      <path d="M13 17h8M17 13v8" strokeLinecap="round" />
                    </svg>
                    No categories found.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(15, 31, 46, 0.4)", backdropFilter: "blur(4px)" }}
        >
          <div
            className="rounded-2xl p-6 w-full max-w-md shadow-xl border"
            style={{ background: "var(--card-bg)", borderColor: "var(--border)" }}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
                {editingCategory ? "Edit Category" : "Create Category"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
                style={{ color: "var(--text-muted)", background: "var(--background)" }}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Name
                </label>
                <input
                  name="name"
                  required
                  defaultValue={editingCategory?.name || ""}
                  className="block w-full rounded-xl text-sm px-3 py-2.5 outline-none transition-all"
                  style={{
                    border: "1px solid var(--border)",
                    background: "var(--background)",
                    color: "var(--foreground)",
                  }}
                  onFocus={e => e.currentTarget.style.borderColor = "var(--primary)"}
                  onBlur={e => e.currentTarget.style.borderColor = "var(--border)"}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Description
                </label>
                <textarea
                  name="description"
                  defaultValue={editingCategory?.description || ""}
                  rows={3}
                  className="block w-full rounded-xl text-sm px-3 py-2.5 outline-none transition-all resize-none"
                  style={{
                    border: "1px solid var(--border)",
                    background: "var(--background)",
                    color: "var(--foreground)",
                  }}
                  onFocus={e => e.currentTarget.style.borderColor = "var(--primary)"}
                  onBlur={e => e.currentTarget.style.borderColor = "var(--border)"}
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                  style={{ background: "var(--background)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-4 py-2 rounded-xl text-sm font-medium transition-all hover:-translate-y-0.5 disabled:opacity-50"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  {isLoading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}