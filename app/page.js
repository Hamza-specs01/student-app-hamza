"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "../lib/supabaseClient";

const emptyForm = {
  id: null,
  name: "",
  roll_number: "",
  email: "",
  class: "",
  phone: "",
};

export default function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const isEditing = Boolean(form.id);

  const fetchStudents = useCallback(async (term = "") => {
    setLoading(true);
    setErrorMsg("");

    let query = supabase
      .from("students")
      .select("*")
      .order("created_at", { ascending: false });

    if (term.trim()) {
      query = query.or(
        `name.ilike.%${term}%,roll_number.ilike.%${term}%,email.ilike.%${term}%,class.ilike.%${term}%`
      );
    }

    const { data, error } = await query;

    if (error) {
      setErrorMsg(error.message);
      setStudents([]);
    } else {
      setStudents(data || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  useEffect(() => {
    const t = setTimeout(() => fetchStudents(searchTerm), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const openAddForm = () => {
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEditForm = (student) => {
    setForm(student);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setForm(emptyForm);
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");

    const payload = {
      name: form.name.trim(),
      roll_number: form.roll_number.trim(),
      email: form.email.trim(),
      class: form.class.trim(),
      phone: form.phone.trim(),
    };

    let error;
    if (isEditing) {
      ({ error } = await supabase
        .from("students")
        .update(payload)
        .eq("id", form.id));
    } else {
      ({ error } = await supabase.from("students").insert([payload]));
    }

    setSaving(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    closeForm();
    fetchStudents(searchTerm);
  };

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Delete ${student.name}? This cannot be undone.`
    );
    if (!confirmed) return;

    const { error } = await supabase
      .from("students")
      .delete()
      .eq("id", student.id);

    if (error) {
      setErrorMsg(error.message);
      return;
    }
    fetchStudents(searchTerm);
  };

  return (
    <main className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">Student Manager</h1>
            <p className="text-sm text-muted">
              {loading ? "Loading…" : `${students.length} student${students.length === 1 ? "" : "s"}`}
            </p>
          </div>
          <button
            onClick={openAddForm}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primaryDark transition-colors"
          >
            + Add student
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-6">
        <div className="mb-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, roll number, email, or class"
            className="w-full rounded-md border border-line bg-white px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-md border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
            {errorMsg}
          </div>
        )}

        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line bg-page text-left text-muted">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Roll No.</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Class</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted">
                    Loading students…
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted">
                    {searchTerm
                      ? "No students match your search."
                      : "No students yet. Add your first one."}
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 font-medium text-ink">{s.name}</td>
                    <td className="px-4 py-3 text-muted">{s.roll_number}</td>
                    <td className="px-4 py-3 text-muted">{s.email}</td>
                    <td className="px-4 py-3 text-muted">{s.class}</td>
                    <td className="px-4 py-3 text-muted">{s.phone}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => openEditForm(s)}
                        className="mr-3 text-primary hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s)}
                        className="text-danger hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">
                {isEditing ? "Update student" : "Add student"}
              </h2>
              <button
                onClick={closeForm}
                className="text-muted hover:text-ink"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <Field label="Full name" required>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  className="input"
                />
              </Field>
              <Field label="Roll number" required>
                <input
                  required
                  type="text"
                  value={form.roll_number}
                  onChange={handleChange("roll_number")}
                  className="input"
                />
              </Field>
              <Field label="Email">
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  className="input"
                />
              </Field>
              <Field label="Class">
                <input
                  type="text"
                  value={form.class}
                  onChange={handleChange("class")}
                  className="input"
                />
              </Field>
              <Field label="Phone">
                <input
                  type="text"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className="input"
                />
              </Field>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-md border border-line px-4 py-2 text-sm font-medium text-muted hover:bg-page"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primaryDark disabled:opacity-60"
                >
                  {saving ? "Saving…" : isEditing ? "Save changes" : "Add student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx global>{`
        .input {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 8px 12px;
          font-size: 14px;
          outline: none;
        }
        .input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 1px #2563eb;
        }
      `}</style>
    </main>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted">
        {label}
        {required && <span className="text-danger"> *</span>}
      </span>
      {children}
    </label>
  );
}
