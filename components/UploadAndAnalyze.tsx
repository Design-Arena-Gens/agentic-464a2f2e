\"use client\";
import React, { useMemo, useState } from \"react\";
import ResultsTable from \"@/components/ResultsTable\";

type ResultRow = {
  source: string;
  matched: boolean;
  mention: string | null;
  classification: string[];
  confidence: number;
};

export default function UploadAndAnalyze() {
  const [text, setText] = useState(\"\");
  const [fileName, setFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ResultRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    const content = await file.text();
    setFileName(file.name);
    setText(content);
  };

  const parseAsLines = useMemo(() => {
    if (!text.trim()) return [];
    // attempt CSV/TSV split into lines; if multi-column, join cells
    const lines = text.split(/\\r?\\n/).filter(Boolean);
    return lines.map((line) => {
      const cells = line.split(/[\\t,]/);
      return cells.join(\" | \");
    });
  }, [text]);

  const submit = async () => {
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const res = await fetch(\"/api/identify\", {
        method: \"POST\",
        headers: { \"Content-Type\": \"application/json\" },
        body: JSON.stringify({
          lines: parseAsLines.length ? parseAsLines : [text],
        }),
      });
      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }
      const data = await res.json();
      setResults(data.results);
    } catch (e: any) {
      setError(e.message || \"Unknown error\");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=\"grid\">
      <div>
        <div className=\"row\" style={{ justifyContent: \"space-between\" }}>
          <h3 style={{ margin: 0 }}>Input</h3>
          {fileName && <span className=\"pill\">{fileName}</span>}
        </div>
        <div className=\"spacer\" />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder=\"Paste text or CSV/TSV here...\"
        />
        <div className=\"spacer\" />
        <div className=\"row\">
          <label className=\"button secondary\" htmlFor=\"file-input\" style={{ cursor: \"pointer\" }}>
            Upload CSV/TSV
          </label>
          <input
            id=\"file-input\"
            type=\"file\"
            accept=\".csv,.tsv,.txt\"
            style={{ display: \"none\" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleFile(f);
            }}
          />
          <button className=\"button\" onClick={submit} disabled={loading || !text.trim()}>
            {loading ? \"Analyzing...\" : \"Analyze\"}
          </button>
        </div>
      </div>
      <div>
        <h3 style={{ marginTop: 0 }}>Results</h3>
        {!results && <p className=\"muted\">No results yet.</p>}
        {error && <p style={{ color: \"var(--danger)\", marginTop: 0 }}>{error}</p>}
        {results && <ResultsTable rows={results} />}
      </div>
    </div>
  );
}

