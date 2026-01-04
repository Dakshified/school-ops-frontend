"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

const TEACHERS = [
  "Mr. Aarav Sharma",
  "Mrs. Aanya Patel",
  "Dr. Vihaan Singh",
  "Mrs. Diya Gupta",
  "Mr. Arjun Kumar",
  "Mrs. Kiara Reddy",
  "Mr. Rohan Mehta",
  "Mrs. Ananya Joshi",
  "Dr. Advik Yadav",
  "Mrs. Saanvi Nair",
  "Mr. Vivaan Rao",
  "Mrs. Aadhya Malhotra",
  "Mr. Reyansh Verma",
  "Mrs. Myra Kapoor",
  "Dr. Ishaan Dubey",
  "Mrs. Riya Banerjee",
  "Mr. Aryan Choudhary",
  "Mrs. Zara Khan",
  "Mr. Krish Desai",
  "Mrs. Sia Agarwal",
  "Dr. Atharv Mishra",
  "Mrs. Navya Iyer",
  "Mr. Siddharth Pillai",
  "Mrs. Prisha Saxena",
  "Mr. Kabir Jain",
  "Mrs. Tara Goel",
  "Dr. Veer Bhatia",
  "Mrs. Nitya Sinha",
  "Mr. Laksh Shah",
  "Mrs. Esha Trivedi",
];

export default function Page() {
  const params = useParams();
  const locationId = params.locationId as string;

  const [issue, setIssue] = useState("");
  const [search, setSearch] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const filteredTeachers = TEACHERS.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  const submit = async () => {
    if (!issue || !teacherName) return;

    setSubmitting(true);

    await fetch("http://localhost:4000/issues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        locationId,
        text: issue,
        teacherName,
      }),
    });

    setSubmitting(false);
    setSuccess(true);

    setIssue("");
    setSearch("");
    setTeacherName("");
    setShowDropdown(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold text-slate-900">
            Report an Issue
          </h1>
          <p className="text-slate-500 mt-2 text-sm">
            Submit classroom or facility-related issues for quick resolution
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7">
          {/* Location */}
          <div className="mb-6">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400 mb-1">
              Location
            </p>
            <div className="px-4 py-2 rounded-lg bg-slate-50 border text-slate-800 font-medium">
              {locationId}
            </div>
          </div>

          {/* Issue */}
          <div className="mb-7">
            <label className="block text-sm font-semibold text-slate-800 mb-2">
              Issue description
            </label>
            <textarea
              placeholder="Example: Marker ink finished / Fan making noise"
              className="w-full border border-slate-300 rounded-xl p-4 text-slate-800
              focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={4}
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
            />
            <p className="text-xs text-slate-500 mt-1">
              Keep it short and specific
            </p>
          </div>

          {/* Teacher */}
          <div className="mb-8 relative">
            <label className="block text-sm font-semibold text-slate-800 mb-2">
              Reporting teacher
            </label>
            <input
              placeholder="Search and select your name"
              className="w-full border border-slate-300 rounded-xl p-4
              focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
            />

            {showDropdown && (
              <div className="absolute z-20 mt-2 w-full bg-white border border-slate-300 rounded-xl shadow-xl max-h-56 overflow-y-auto">
                {filteredTeachers.length === 0 && (
                  <div className="px-4 py-3 text-sm text-slate-600">
                    No matching names
                  </div>
                )}

                {filteredTeachers.map((name, index) => (
                  <div
                    key={name}
                    onClick={() => {
                      setTeacherName(name);
                      setSearch(name);
                      setShowDropdown(false);
                    }}
                    className={`px-4 py-3 text-slate-900 font-medium cursor-pointer
                      hover:bg-indigo-600 hover:text-white transition
                      ${index !== filteredTeachers.length - 1
                        ? "border-b border-slate-200"
                        : ""}
                    `}
                  >
                    {name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            onClick={submit}
            disabled={submitting || !issue || !teacherName}
            className={`w-full py-3 rounded-xl text-base font-semibold transition
              ${
                submitting || !issue || !teacherName
                  ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
              }
            `}
          >
            {submitting ? "Submitting..." : "Submit Issue"}
          </button>

          {success && (
            <div className="mt-4 text-center text-green-600 font-medium">
              Issue submitted successfully ✔
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-6">
          School Operations Platform
        </p>
      </div>
    </div>
  );
}
