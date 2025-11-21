import React from "react";

type ResultRow = {
  source: string;
  matched: boolean;
  mention: string | null;
  classification: string[];
  confidence: number;
};

export default function ResultsTable({ rows }: { rows: ResultRow[] }) {
  if (!rows.length) return <p className="muted">No rows.</p>;
  return (
    <div style={{ overflowX: "auto" }}>
      <table>
        <thead>
          <tr>
            <th style={{ width: 56 }}>#</th>
            <th>Source</th>
            <th>Matched</th>
            <th>Mention</th>
            <th>Classification</th>
            <th>Confidence</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="muted">{i + 1}</td>
              <td>{r.source}</td>
              <td>{r.matched ? "Yes" : "No"}</td>
              <td>{r.mention ?? "-"}</td>
              <td>
                <div className="row" style={{ flexWrap: "wrap" }}>
                  {r.classification.map((c, j) => (
                    <span key={j} className="pill">
                      {c}
                    </span>
                  ))}
                </div>
              </td>
              <td>{Math.round(r.confidence * 100)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

