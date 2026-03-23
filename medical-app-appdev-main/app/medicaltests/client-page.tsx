"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTest, updateTest, deleteTest } from "./actions";
import { MedicalTest, Unit, Category } from "@/types";

export default function TestsClientPage({
  initialTests,
  units,
  categories,
}: {
  initialTests: MedicalTest[];
  units: Unit[];
  categories: Category[];
}) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTest, setEditingTest] = useState<MedicalTest | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    if (editingTest) {
      await updateTest(editingTest.id, formData);
    } else {
      await createTest(formData);
    }
    setIsLoading(false);
    setIsModalOpen(false);
    setEditingTest(null);
    router.refresh();
  }

  async function handleDelete(id: any) {
    if (confirm("Are you sure you want to delete this test?")) {
      setIsLoading(true);
      await deleteTest(id);
      setIsLoading(false);
      router.refresh();
    }
  }

  function openCreateModal() {
    setEditingTest(null);
    setIsModalOpen(true);
  }

  function openEditModal(test: any) {
    setEditingTest(test);
    setIsModalOpen(true);
  }

  const inputStyle = {
    border: "1px solid var(--border)",
    background: "var(--background)",
    color: "var(--foreground)",
  };

  const focusHandlers = {
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) =>
      (e.currentTarget.style.borderColor = "var(--primary)"),
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) =>
      (e.currentTarget.style.borderColor = "var(--border)"),
  };

  return (
    <>
      {/* Header */}
      <div className="mb-8 flex items-end justify-between">
        <div>
          <span
            className="inline-block text-xs font-medium tracking-widest uppercase mb-2 px-3 py-1 rounded-full"
            style={{ background: "var(--primary-light)", color: "var(--primary)" }}
          >
            Management
          </span>
          <h1
            className="text-3xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Medical Tests
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            Create and manage test definitions, reference ranges, and units.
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
          Add Test
        </button>
      </div>

      {/* Table */}
      <div
        className="rounded-2xl border overflow-hidden overflow-x-auto"
        style={{ background: "var(--card-bg)", borderColor: "var(--border)" }}
      >
        <table className="min-w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--background)" }}>
              {["Test Name", "Category", "Unit", "Min", "Max"].map((col) => (
                <th
                  key={col}
                  className="px-6 py-3 text-left text-xs font-medium tracking-widest uppercase"
                  style={{ color: "var(--text-muted)" }}
                >
                  {col}
                </th>
              ))}
              <th
                className="px-6 py-3 text-right text-xs font-medium tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {initialTests.map((test, i) => (
              <tr
                key={test.id}
                className="transition-colors duration-150 hover:bg-blue-50"
                style={{ borderTop: i !== 0 ? "1px solid var(--border)" : undefined }}
              >
                <td className="px-6 py-4 text-sm font-medium" style={{ color: "var(--foreground)" }}>
                  {test.name}
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: "var(--text-muted)" }}>
                  <span
                    className="inline-block px-2 py-0.5 rounded-md text-xs font-medium"
                    style={{ background: "var(--primary-light)", color: "var(--primary)" }}
                  >
                    {test.category?.name || "Unknown"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: "var(--text-muted)" }}>
                  {test.unit?.name || "Unknown"}
                </td>
                <td className="px-6 py-4 text-sm font-mono" style={{ color: "var(--text-muted)" }}>
                  {test.min}
                </td>
                <td className="px-6 py-4 text-sm font-mono" style={{ color: "var(--text-muted)" }}>
                  {test.max}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => openEditModal(test)}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg mr-2 transition-colors duration-150"
                    style={{ color: "var(--primary)", background: "var(--primary-light)" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(test.id)}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg transition-colors duration-150"
                    style={{ color: "#dc2626", background: "#fef2f2" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {initialTests.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-sm" style={{ color: "var(--text-muted)" }}>
                  <div className="flex flex-col items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-8 h-8 opacity-30">
                      <path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9" strokeLinecap="round" />
                      <path d="M9 3l6 6h6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 12v5M9.5 14.5h5" strokeLinecap="round" />
                    </svg>
                    No tests found.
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
                {editingTest ? "Edit Test" : "Create Test"}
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
              {/* Test Name */}
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Test Name
                </label>
                <input
                  name="name"
                  required
                  defaultValue={editingTest?.name || ""}
                  className="block w-full rounded-xl text-sm px-3 py-2.5 outline-none transition-all"
                  style={inputStyle}
                  {...focusHandlers}
                />
              </div>

              {/* Category + Unit */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                    Category
                  </label>
                  <select
                    name="categoryId"
                    required
                    defaultValue={editingTest?.categoryId || ""}
                    className="block w-full rounded-xl text-sm px-3 py-2.5 outline-none transition-all"
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")}
                  >
                    <option value="" disabled>Select</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                    Unit
                  </label>
                  <select
                    name="unitId"
                    required
                    defaultValue={editingTest?.unitId || ""}
                    className="block w-full rounded-xl text-sm px-3 py-2.5 outline-none transition-all"
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")}
                  >
                    <option value="" disabled>Select</option>
                    {units.map((u) => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Min + Max */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                    Min Value
                  </label>
                  <input
                    name="min"
                    type="number"
                    step="any"
                    required
                    defaultValue={editingTest?.min || ""}
                    className="block w-full rounded-xl text-sm px-3 py-2.5 outline-none transition-all font-mono"
                    style={inputStyle}
                    {...focusHandlers}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                    Max Value
                  </label>
                  <input
                    name="max"
                    type="number"
                    step="any"
                    required
                    defaultValue={editingTest?.max || ""}
                    className="block w-full rounded-xl text-sm px-3 py-2.5 outline-none transition-all font-mono"
                    style={inputStyle}
                    {...focusHandlers}
                  />
                </div>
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