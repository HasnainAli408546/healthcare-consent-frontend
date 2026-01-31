"use client";

import React, { useState } from "react";

const API_URL = "https://healthcare-consent-llm.onrender.com/analyze-consent";

type ExtractResponse = {
  document_type: string | null;
  procedure: Record<string, any>;
  risks_and_complications: string[];
  alternatives_to_treatment: string[];
  authorization: Record<string, any>;
  signature: Record<string, any>;
};

type TabKey = "overview" | "risks" | "alternatives" | "authorization" | "signature";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ExtractResponse | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setError(null);
    setResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || loading) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error(`Analysis failed (Status ${res.status})`);
      }

      const data = (await res.json()) as ExtractResponse;
      setResult(data);
      setActiveTab("overview");
    } catch (err: any) {
      setError(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      color: "#1e293b",
      fontFamily: "Inter, system-ui, sans-serif",
      padding: "3rem 1rem",
      backgroundImage: "radial-gradient(at 0% 0%, #e0e7ff 0, transparent 50%), radial-gradient(at 100% 0%, #f1f5f9 0, transparent 50%)"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        
        {/* Header Section */}
        <header style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ 
            display: "inline-block", 
            padding: "0.5rem 1rem", 
            backgroundColor: "#e0e7ff", 
            color: "#4338ca", 
            borderRadius: "99px", 
            fontSize: "0.75rem", 
            fontWeight: 700, 
            textTransform: "uppercase", 
            letterSpacing: "0.1em",
            marginBottom: "1rem"
          }}>
            AI-Powered Medical Review
          </div>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem", letterSpacing: "-0.025em" }}>
            Consent Intelligence
          </h1>
          <p style={{ color: "#64748b", fontSize: "1.1rem", maxWidth: "500px", margin: "0 auto" }}>
            Upload complex medical documents and get a simplified, structured analysis in seconds.
          </p>
        </header>

        {/* Upload Card */}
        <section style={{
          backgroundColor: "#fff",
          borderRadius: "24px",
          padding: "2rem",
          boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.05)",
          border: "1px solid #f1f5f9",
          marginBottom: "2rem"
        }}>
          <form onSubmit={handleSubmit}>
            <div style={{
              position: "relative",
              border: "2px dashed #cbd5e1",
              borderRadius: "16px",
              padding: "3rem 2rem",
              textAlign: "center",
              transition: "all 0.2s ease",
              backgroundColor: file ? "#f8fafc" : "transparent"
            }}>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  opacity: 0,
                  cursor: "pointer"
                }}
              />
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>📄</div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                {file ? file.name : "Select Consent PDF"}
              </h3>
              <p style={{ color: "#94a3b8", fontSize: "0.875rem" }}>
                Click to browse or drag and drop your file here
              </p>
            </div>

            <button
              disabled={!file || loading}
              style={{
                marginTop: "1.5rem",
                width: "100%",
                padding: "1rem",
                borderRadius: "12px",
                backgroundColor: !file || loading ? "#94a3b8" : "#4338ca",
                color: "white",
                fontSize: "1rem",
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                transition: "transform 0.1s ease",
                boxShadow: "0 4px 6px -1px rgba(67, 56, 202, 0.2)"
              }}
            >
              {loading ? "Processing Document..." : "Analyze Now"}
            </button>
          </form>

          {error && (
            <div style={{ marginTop: "1rem", color: "#e11d48", fontSize: "0.875rem", textAlign: "center" }}>
              ⚠️ {error}
            </div>
          )}
        </section>

        {/* Results Section */}
        {result && (
          <section style={{
            backgroundColor: "#fff",
            borderRadius: "24px",
            padding: "2rem",
            boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
            border: "1px solid #f1f5f9",
            animation: "fadeIn 0.5s ease-out"
          }}>
            {/* Custom Tab Bar */}
            <div style={{ 
              display: "flex", 
              gap: "0.5rem", 
              overflowX: "auto", 
              paddingBottom: "1rem",
              marginBottom: "1.5rem",
              borderBottom: "1px solid #f1f5f9"
            }}>
              {(["overview", "risks", "alternatives", "authorization", "signature"] as TabKey[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: "0.6rem 1.2rem",
                    borderRadius: "10px",
                    border: "none",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    textTransform: "capitalize",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    backgroundColor: activeTab === tab ? "#4338ca" : "transparent",
                    color: activeTab === tab ? "#fff" : "#64748b",
                    transition: "all 0.2s ease"
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div style={{ minHeight: "300px" }}>
              <ResultContent activeTab={activeTab} result={result} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// Sub-component for Cleaner Content Rendering
function ResultContent({ activeTab, result }: { activeTab: TabKey, result: ExtractResponse }) {
  const TitleStyle = { fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem", color: "#0f172a" };
  const BoxStyle = { padding: "1.25rem", backgroundColor: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0" };

  switch (activeTab) {
    case "overview":
      return (
        <div>
          <h2 style={TitleStyle}>Document Overview</h2>
          <div style={{ ...BoxStyle, marginBottom: "1.5rem" }}>
            <span style={{ color: "#64748b", fontSize: "0.875rem" }}>Identified As:</span>
            <div style={{ fontWeight: 600, fontSize: "1.1rem", marginTop: "0.25rem" }}>
              {result.document_type || "General Healthcare Form"}
            </div>
          </div>
          <h3 style={{ ...TitleStyle, fontSize: "1rem" }}>Procedure Details</h3>
          <pre style={{ ...BoxStyle, fontSize: "0.875rem", overflowX: "auto" }}>
            {JSON.stringify(result.procedure, null, 2)}
          </pre>
        </div>
      );
    case "risks":
    case "alternatives":
      const list = activeTab === "risks" ? result.risks_and_complications : result.alternatives_to_treatment;
      return (
        <div>
          <h2 style={TitleStyle}>{activeTab === "risks" ? "Risks & Complications" : "Treatment Alternatives"}</h2>
          {list.length > 0 ? (
            <div style={{ display: "grid", gap: "0.75rem" }}>
              {list.map((item, i) => (
                <div key={i} style={{ ...BoxStyle, display: "flex", gap: "1rem", alignItems: "start" }}>
                  <span style={{ color: "#4338ca" }}>✦</span>
                  <span style={{ fontSize: "0.95rem", lineHeight: "1.5" }}>{item}</span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: "#94a3b8" }}>No specific items detected in this category.</p>
          )}
        </div>
      );
    case "authorization":
    case "signature":
      const data = activeTab === "authorization" ? result.authorization : result.signature;
      return (
        <div>
          <h2 style={TitleStyle}>{activeTab === "authorization" ? "Legal Authorization" : "Signature Verification"}</h2>
          <pre style={{ ...BoxStyle, fontSize: "0.875rem", overflowX: "auto", color: "#334155" }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      );
    default:
      return null;
  }
}