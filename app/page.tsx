import React from "react";
import ResultsTable from "@/components/ResultsTable";
import UploadAndAnalyze from "@/components/UploadAndAnalyze";

export default function Page() {
  return (
    <div className="container">
      <div className="card">
        <h1 className="title">HPRT1 Identifier Agent</h1>
        <p className="subtitle">
          Paste text or upload CSV/TSV; the agent identifies HPRT1 mentions and classifies database entries.
        </p>
        <UploadAndAnalyze />
      </div>
      <div className="spacer" />
      <div className="card">
        <h3 style={{ marginTop: 0 }}>About HPRT1</h3>
        <p className="muted">
          HPRT1 (hypoxanthine phosphoribosyltransferase 1) is located at Xq26.1 and is associated with Lesch?Nyhan syndrome.
          Common synonyms include HPRT, HGPRT, and hypoxanthine-guanine phosphoribosyltransferase.
        </p>
        <div className="row" style={{ gap: 12, flexWrap: "wrap" }}>
          <span className="pill">Gene ID: 3251 (NCBI)</span>
          <span className="pill">Ensembl: ENSG00000165704</span>
          <span className="pill">UniProt: P00492</span>
          <span className="pill">Location: Xq26.1</span>
        </div>
      </div>
    </div>
  );
}

