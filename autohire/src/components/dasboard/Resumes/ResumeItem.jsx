
import React from "react";

/**
 * ResumeItem
 * Props:
 *  - docId
 *  - fileName
 *  - match (number|null)  // rounded percent or null
 *  - score (number|null)  // raw score from ranking
 *  - uploadedBy
 *  - preview
 *  - parsed: { name, email, phone, skills }
 */

export default function ResumeItem({
  docId,
  fileName,
  match,
  score,
  uploadedBy,
  preview = "",
  parsed = null,
}) {
  const name = parsed?.name || fileName || "Unknown";
  const email = parsed?.email || null;
  const phone = parsed?.phone || null;
  const skills = parsed?.skills || [];

  return (
    <div className="flex items-start gap-4 p-4 bg-gray-800 rounded-lg border border-gray-700">
      <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold">
        {name ? name.charAt(0).toUpperCase() : "U"}
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-white font-semibold">{name}</div>
            <div className="text-sm text-gray-400">{fileName}</div>
            <div className="text-xs text-gray-500">Uploaded by: {uploadedBy}</div>
          </div>

          <div className="text-right">
            <div className="text-sm font-medium text-white">
              {match !== null && match !== undefined ? `${match}%` : score ? `Score ${score}` : "—"}
            </div>
            <div className="text-xs text-gray-400">Doc: {docId.slice(0, 8)}</div>
          </div>
        </div>

        <div className="mt-2 text-sm text-gray-300">
          {preview ? (
            <div className="line-clamp-3">{preview.substring(0, 280)}{preview.length > 280 ? "…" : ""}</div>
          ) : (
            <div className="text-gray-500">No preview available</div>
          )}
        </div>

        <div className="mt-3 flex items-center gap-2">
          {skills.length > 0 ? (
            skills.slice(0, 5).map((s, i) => (
              <span key={i} className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-200">{s}</span>
            ))
          ) : (
            <span className="text-xs text-gray-500">No extracted skills</span>
          )}
        </div>
      </div>
    </div>
  );
}
