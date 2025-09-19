"use client";
import React, { useState } from "react";
import { Button } from "@/app/components/ai/ui/Button";
import { Card } from "@/app/components/ai/ui/Card";
import { Input } from "@/app/components/ai/ui/Input";
// Using plain divs for layout to avoid extra deps

export default function ComponentSearch() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [code, setCode] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const submitComponent = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/v1/components", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description, code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setMessage("Saved component: " + data.id);
      setName(""); setDescription(""); setCode("");
    } catch (e: any) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  const searchComponents = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/v1/components?action=search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Search failed");
      setResults(data.results || []);
    } catch (e: any) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 p-4">
      <Card style={{ padding: 16 }}>
        <div className="space-y-3">
          <Input placeholder="Name" value={name} onChange={(e:any)=>setName(e.target.value)} />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e:any)=>setDescription(e.target.value)}
            className="w-full border rounded p-2"
          />
          <textarea
            rows={6}
            placeholder="Code (TSX/HTML/CSS)"
            value={code}
            onChange={(e:any)=>setCode(e.target.value)}
            className="w-full border rounded p-2"
          />
          <Button onClick={submitComponent} disabled={loading}>Save Component</Button>
        </div>
      </Card>

      <Card style={{ padding: 16 }}>
        <div className="flex items-center gap-3">
          <Input placeholder="Search query" value={query} onChange={(e:any)=>setQuery(e.target.value)} />
          <Button onClick={searchComponents} disabled={loading}>Search</Button>
        </div>
        {message && <div style={{ marginTop: 8, color: "#666" }}>{message}</div>}
      </Card>

      <div>
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}
        >
          {results.map((r, i) => (
            <Card key={i} style={{ padding: 12 }}>
              <div className="space-y-2">
                <strong>{r.name}</strong>
                <div style={{ color: "#666" }}>{r.description}</div>
                {r.code && (
                  <pre style={{ background: "#f5f5f5", padding: 8, borderRadius: 8, overflow: "auto" }}>
                    <code>{r.code}</code>
                  </pre>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}


