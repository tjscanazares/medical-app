"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUnit, updateUnit, deleteUnit } from "./actions";
import { Unit } from "@/types";

export default function UnitsClientPage({
  initialUnits,
}: {
  initialUnits: Unit[];
}) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<Unit | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    if (editingUnit) {
      await updateUnit(editingUnit.id, formData);
    } else {
      await createUnit(formData);
    }
    setIsLoading(false);
    setIsModalOpen(false);
    setEditingUnit(null);
    router.refresh();
  }

  async function handleDelete(id: any) {
    if (confirm("Are you sure you want to delete this unit?")) {
      setIsLoading(true);
      await deleteUnit(id);
      setIsLoading(false);
      router.refresh();
    }
  }

  function openCreateModal() {
    setEditingUnit(null);
    setIsModalOpen(true);
  }

  function openEditModal(unit: Unit) {
    setEditingUnit(unit);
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
            Configuration
          </span>
          <h1
            className="text-3xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Units of Measure
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            Manage standard measurement units for medical tests.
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
          Add Unit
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
              <th className="px-6 py-3 text-left text-xs font-medium tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}>
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}>
                Description
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {initialUnits.map((unit, i) => (
              <tr
                key={unit.id}
                className="transition-colors duration-150 hover:bg-blue-50"
                style={{ borderTop: i !== 0 ? "1px solid var(--border)" : undefined }}
              >
                <td className="px-6 py-4 text-sm font-medium" style={{ color: "var(--foreground)" }}>
                  {unit.name}
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: "var(--text-muted)" }}>
                  {unit.description}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => openEditModal(unit)}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg mr-2 transition-colors duration-150"
                    style={{ color: "var(--primary)", background: "var(--primary-light)" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(unit.id)}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg transition-colors duration-150"
                    style={{ color: "#dc2626", background: "#fef2f2" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {initialUnits.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-sm" style={{ color: "var(--text-muted)" }}>
                  <div className="flex flex-col items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-8 h-8 opacity-30">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 9h18M9 21V9" strokeLinecap="round" />
                    </svg>
                    No units found.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(15, 31, 46, 0.4)", backdropFilter: "blur(4px)" }}>
          <div
            className="rounded-2xl p-6 w-full max-w-md shadow-xl border"
            style={{ background: "var(--card-bg)", borderColor: "var(--border)" }}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
                {editingUnit ? "Edit Unit" : "Create Unit"}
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
                  defaultValue={editingUnit?.name || ""}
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
                  defaultValue={editingUnit?.description || ""}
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