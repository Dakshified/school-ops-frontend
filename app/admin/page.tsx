/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";

type Issue = {
  id: number;
  locationId: string;
  text: string;
  teacherName: string;
  status: "open" | "assigned" | "resolved";
  createdAt: string;
  assignedAt: string | null;
  resolvedAt: string | null;
};

const formatTime = (iso: string | null) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
};

export default function AdminDashboard() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);

  const loadIssues = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:4000/issues");
    const data = await res.json();
    setIssues(data);
    setLoading(false);
  };

  useEffect(() => {
    loadIssues();
  }, []);

  const assignIssue = async (id: number) => {
    await fetch(`http://localhost:4000/issues/${id}/assign`, {
      method: "POST",
    });
    loadIssues();
  };

  const resolveIssue = async (id: number) => {
    await fetch(`http://localhost:4000/issues/${id}/resolve`, {
      method: "POST",
    });
    loadIssues();
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* HEADER */}
      <div className="bg-white border-b px-8 py-6">
        <h1 className="text-3xl font-semibold text-slate-900">
          Operations Dashboard
        </h1>
        <p className="text-slate-500 mt-1">
          Track, assign, and resolve operational issues with accountability
        </p>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {loading && (
          <div className="text-slate-500 text-center">
            Loading issues…
          </div>
        )}

        {!loading && issues.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center text-slate-500">
            No issues reported yet.
          </div>
        )}

        <div className="space-y-6">
          {issues.map((issue) => {
            const statusStyle =
              issue.status === "open"
                ? "bg-red-100 text-red-700"
                : issue.status === "assigned"
                ? "bg-amber-100 text-amber-700"
                : "bg-green-100 text-green-700";

            return (
              <div
                key={issue.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
              >
                {/* Top */}
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-700">
                      {issue.locationId}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle}`}
                  >
                    {issue.status.toUpperCase()}
                  </span>
                </div>

                {/* Issue */}
                <p className="mt-4 text-lg font-medium text-slate-900">
                  {issue.text}
                </p>

                {/* Reporter */}
                <p className="mt-2 text-sm text-slate-600">
                  Reported by{" "}
                  <span className="font-medium">
                    {issue.teacherName}
                  </span>
                </p>

                {/* TIMESTAMPS */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
                  <div>
                    <p className="font-medium text-slate-700">
                      Reported at
                    </p>
                    <p>{formatTime(issue.createdAt)}</p>
                  </div>

                  <div>
                    <p className="font-medium text-slate-700">
                      Assigned at
                    </p>
                    <p>{formatTime(issue.assignedAt)}</p>
                  </div>

                  <div>
                    <p className="font-medium text-slate-700">
                      Resolved at
                    </p>
                    <p>{formatTime(issue.resolvedAt)}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex gap-3">
                  {issue.status === "open" && (
                    <button
                      onClick={() => assignIssue(issue.id)}
                      className="px-4 py-2 rounded-lg bg-amber-500 text-white font-medium hover:bg-amber-600 transition"
                    >
                      Mark as Assigned
                    </button>
                  )}

                  {issue.status !== "resolved" && (
                    <button
                      onClick={() => resolveIssue(issue.id)}
                      className="px-4 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
                    >
                      Mark as Resolved
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
