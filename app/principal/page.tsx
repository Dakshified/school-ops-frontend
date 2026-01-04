"use client";

import { useEffect, useState } from "react";

type Issue = {
  id: number;
  locationId: string;
  text: string;
  status: "open" | "assigned" | "resolved";
  escalated: boolean;
  createdAt: string;
  assignedAt?: string | null;
  resolvedAt?: string | null;
};

const formatTime = (iso?: string | null) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
};

export default function PrincipalDashboard() {
  const [issues, setIssues] = useState<Issue[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/issues")
      .then((res) => res.json())
      .then(setIssues);
  }, []);

  const total = issues.length;
  const open = issues.filter(i => i.status === "open").length;
  const assigned = issues.filter(i => i.status === "assigned").length;
  const resolved = issues.filter(i => i.status === "resolved").length;
  const escalated = issues.filter(
    i => i.escalated && i.status !== "resolved"
  ).length;

  // Avg resolution time (minutes)
  const resolvedIssues = issues.filter(
    i => i.resolvedAt && i.createdAt
  );
  const avgResolution =
    resolvedIssues.length === 0
      ? "—"
      : Math.round(
          resolvedIssues.reduce((sum, i) => {
            return (
              sum +
              (new Date(i.resolvedAt!).getTime() -
                new Date(i.createdAt).getTime())
            );
          }, 0) /
            resolvedIssues.length /
            60000
        ) + " min";

  // Location heatmap
  const locationCount: Record<string, number> = {};
  issues.forEach(i => {
    locationCount[i.locationId] =
      (locationCount[i.locationId] || 0) + 1;
  });

  const problemLocations = Object.entries(locationCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      {/* HEADER */}
      <div className="bg-white/80 backdrop-blur border-b px-10 py-8">
        <h1 className="text-4xl font-semibold text-slate-900">
          Principal Command Center
        </h1>
        <p className="text-slate-600 mt-2 max-w-3xl">
          Live operational intelligence across classrooms, infrastructure,
          hygiene, and safety — with SLA accountability.
        </p>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-8 py-10 space-y-12">

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          <KPI title="Total Issues" value={total} />
          <KPI title="Open" value={open} tone="danger" />
          <KPI title="Assigned" value={assigned} tone="warning" />
          <KPI title="Resolved" value={resolved} tone="success" />
          <KPI title="Escalated" value={escalated} tone="danger" />
          <KPI title="Avg Resolution" value={avgResolution} />
        </div>

        {/* ESCALATIONS */}
        <div className="bg-white rounded-3xl border border-red-200 shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-red-700 mb-6">
            🚨 SLA Breaches & Critical Issues
          </h2>

          {escalated === 0 ? (
            <p className="text-slate-600">
              No unresolved escalations. Operations are within SLA.
            </p>
          ) : (
            <div className="space-y-5">
              {issues
                .filter(i => i.escalated && i.status !== "resolved")
                .map(i => (
                  <div
                    key={i.id}
                    className="rounded-2xl border border-red-300 bg-red-50 p-5"
                  >
                    <p className="text-lg font-medium text-slate-900">
                      {i.text}
                    </p>
                    <div className="mt-2 text-sm text-slate-700">
                      <p>📍 {i.locationId}</p>
                      <p>⏱ Reported: {formatTime(i.createdAt)}</p>
                      <p>Status: {i.status.toUpperCase()}</p>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* HOTSPOTS */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">
            📍 Infrastructure Hotspots
          </h2>

          {problemLocations.length === 0 ? (
            <p className="text-slate-600">
              No recurring problem areas identified yet.
            </p>
          ) : (
            <div className="space-y-4">
              {problemLocations.map(([loc, count], idx) => (
                <div
                  key={loc}
                  className="flex items-center justify-between bg-slate-50 rounded-xl px-6 py-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xl font-bold text-slate-400">
                      #{idx + 1}
                    </span>
                    <span className="text-slate-900 font-medium">
                      {loc}
                    </span>
                  </div>
                  <span className="text-slate-700">
                    {count} issues
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

function KPI({
  title,
  value,
  tone,
}: {
  title: string;
  value: number | string;
  tone?: "danger" | "warning" | "success";
}) {
  const toneStyles =
    tone === "danger"
      ? "text-red-600"
      : tone === "warning"
      ? "text-amber-600"
      : tone === "success"
      ? "text-green-600"
      : "text-slate-900";

  return (
    <div className="bg-white/90 backdrop-blur rounded-3xl border border-slate-200 shadow-md p-6">
      <p className="text-xs uppercase tracking-wide text-slate-500">
        {title}
      </p>
      <p className={`text-3xl font-semibold mt-3 ${toneStyles}`}>
        {value}
      </p>
    </div>
  );
}
