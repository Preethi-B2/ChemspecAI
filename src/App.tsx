// =========================
// FULL MERGED APP.TSX
// =========================
 
import React, { useState } from "react";
import {
  Home,
  Settings,
  FlaskConical,
  Bot,
  Package,
  Shield,
  GitCompare,
  FileText,
} from "lucide-react";
 
/* ----------------------------------------------------------
   TYPES
----------------------------------------------------------- */
type Screen =
  | "home"
  | "ingestion"
  | "extraction"
  | "assistant"
  | "portal"
  | "regulatory"
  | "comparison"
  | "generator";
 
type QueueItem = {
  name: string;
  type: string;
  status: string;
};
 
type Message = {
  role: "assistant" | "user";
  text: string;
};
 
type Product = {
  id: string;
  name: string;
  tds: { fields: Record<string, string> };
  sds: { fields: Record<string, string> };
  specs: Record<string, string>;
  safety: Record<string, string>;
};
 
/* ----------------------------------------------------------
   MOCK COMPARISON PRODUCTS
----------------------------------------------------------- */
const mockProducts: Product[] = [
  {
    id: "p1",
    name: "Catalyst A-12",
    tds: {
      fields: {
        "Active Content (%)": "92",
        "Shelf Life (months)": "18",
        "Specific Gravity": "1.12",
        "Viscosity (cP)": "150",
      },
    },
    sds: {
      fields: {
        "GHS Classification": "Skin Irrit. 2; Eye Irrit. 2A",
        "Hazard Statements": "H315, H319",
        PPE: "Gloves, goggles",
        Storage: "Cool, dry place",
        TransportClass: "Non-hazardous",
      },
    },
    specs: { Purity: "98%", Color: "Clear" },
    safety: { PPE: "Gloves + Goggles", Storage: "Cool dry place" },
  },
  {
    id: "p2",
    name: "Solvent Mix S-9",
    tds: {
      fields: {
        "Active Content (%)": "N/A",
        "Shelf Life (months)": "24",
        "Specific Gravity": "0.87",
        "Viscosity (cP)": "2.5",
      },
    },
    sds: {
      fields: {
        "GHS Classification": "Flam. Liq. 2",
        "Hazard Statements": "H225",
        PPE: "Flame-resistant gloves, goggles",
        Storage: "Flammable cabinet",
        TransportClass: "3 (Flammable liquids)",
      },
    },
    specs: { Purity: "91%", Color: "Water white" },
    safety: { PPE: "Gloves", Storage: "Ventilated area" },
  },
];
 
/* ==========================================================
    SMART PRODUCT COMPARISON PAGE
========================================================== */
const SmartComparisonPage = ({ products }: { products: Product[] }) => {
  const [left, setLeft] = useState(products[0].id);
  const [right, setRight] = useState(products[1].id);
 
  const leftP = products.find((p) => p.id === left);
  const rightP = products.find((p) => p.id === right);
 
  const ComparisonPanel = ({
    title,
    subtitle,
    left,
    right,
  }: {
    title: string;
    subtitle: string;
    left: Record<string, string>;
    right: Record<string, string>;
  }) => (
    <div className="bg-white border rounded-xl p-4 space-y-3">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-xs text-slate-500 -mt-2">{subtitle}</p>
 
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-xs text-slate-500">
            <th className="py-1 text-left">Left</th>
            <th className="py-1 text-left">Field</th>
            <th className="py-1 text-right">Right</th>
          </tr>
        </thead>
 
        <tbody>
          {Object.keys(left || {}).map((key) => (
            <tr key={key} className="border-b">
              <td className="py-1">{left[key]}</td>
              <td className="py-1 font-medium">{key}</td>
              <td className="py-1 text-right">{right?.[key] ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
 
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold flex gap-2 items-center">
        Smart Product Comparison
        <div className="flex gap-1">
          <div className="w-3 h-3 bg-yellow-400" />
          <div className="w-3 h-3 bg-yellow-400" />
          <div className="w-3 h-3 bg-yellow-400" />
        </div>
      </h2>
      <p className="text-slate-500 text-sm mt-1">
        Side-by-side evaluation of TDS & SDS powered by AI.
      </p>
 
      {/* SELECTOR */}
      <div className="bg-white border rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            className="bg-white border rounded-lg px-3 py-2 text-sm"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
 
          <div className="flex items-center justify-center text-slate-400">
            vs
          </div>
 
          <select
            value={right}
            onChange={(e) => setRight(e.target.value)}
            className="bg-white border rounded-lg px-3 py-2 text-sm"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
 
        <div className="mt-4 flex justify-end">
          <button className="px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-black font-medium shadow">
            Run Comparison
          </button>
        </div>
      </div>
 
      {/* PANELS */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="space-y-6">
          <ComparisonPanel
            title="TDS"
            subtitle="Technical Data Sheet"
            left={leftP?.tds.fields || {}}
            right={rightP?.tds.fields || {}}
          />
 
          <ComparisonPanel
            title="SDS"
            subtitle="Safety Data Sheet"
            left={leftP?.sds.fields || {}}
            right={rightP?.sds.fields || {}}
          />
        </div>
 
        {/* AI INSIGHTS */}
        <div className="xl:col-span-2 bg-white border rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold mb-2">AI Insights</h3>
 
          {leftP && rightP ? (
            <ul className="list-disc pl-6 space-y-2 text-sm">
              <li>
                {leftP.name} viscosity: {leftP.tds.fields["Viscosity (cP)"]} cP
                vs {rightP.name} {rightP.tds.fields["Viscosity (cP)"]} cP.
              </li>
 
              <li>
                Transport class: {leftP.name}{" "}
                {leftP.sds.fields["TransportClass"]} vs {rightP.name}{" "}
                {rightP.sds.fields["TransportClass"]}.
              </li>
 
              <li>
                Compare PPE and storage guidelines to ensure safe operations.
              </li>
            </ul>
          ) : (
            <div className="text-slate-400 text-sm">
              Select two products to see insights.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
 
/* ==========================================================
    REGULATORY DASHBOARD (from old version)
========================================================== */
 
const ActionRow = ({ label, status }: any) => (
  <div
    className={`flex justify-between items-center px-3 py-2 rounded-lg border bg-slate-100`}
  >
    <span className="text-sm font-medium">{label}</span>
    <span className="text-xs font-semibold">{status}</span>
  </div>
);
 
const RegulatoryPage = () => {
  const heatValues = [...Array(24)].map((_, i) => ((i * 11 + 23) % 100));
 
  const regulations = [
    { id: 1, name: "REACH Update", dueInDays: 45, status: "Pending", impact: "High" },
    { id: 2, name: "EPA Revision", dueInDays: 12, status: "Active", impact: "Medium" },
    { id: 3, name: "GHS v8 Migration", dueInDays: 90, status: "Scheduled", impact: "High" },
  ];
 
  const metrics = { complianceScore: 92 };
 
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-semibold text-slate-900">
          AI-Powered Regulatory Dashboard
        </h2>
        <div className="flex gap-2">
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
        </div>
      </div>
 
      <p className="text-slate-500 text-sm">
        Real-time analysis, compliance status, and portfolio risk across markets.
      </p>
 
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          {/* HEATMAP */}
          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-900">Risk Heatmap</h3>
              <span className="text-xs text-slate-500">
                Higher intensity indicates elevated risk
              </span>
            </div>
 
            <div className="grid grid-cols-6 gap-2">
              {heatValues.map((v, i) => {
                const color =
                  v > 80 ? "bg-red-700" :
                  v > 60 ? "bg-yellow-400" :
                  v > 40 ? "bg-blue-900" :
                  v > 20 ? "bg-teal-700" :
                  "bg-slate-400";
                return <div key={i} className={`h-8 rounded ${color}`} />;
              })}
            </div>
          </div>
 
          {/* TIMELINE */}
          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-3">Regulatory Timeline</h3>
 
            <div className="space-y-3">
              {regulations.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between border rounded-lg p-3"
                >
                  <div>
                    <div className="text-slate-800 font-medium">{r.name}</div>
                    <div className="text-xs text-slate-500">
                      Due in {r.dueInDays} days
                    </div>
                  </div>
 
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded bg-slate-100">
                      {r.status}
                    </span>
                    <span className="text-xs px-2 py-1 rounded bg-slate-100">
                      {r.impact} Impact
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
 
        {/* RIGHT */}
        <div className="space-y-6">
          {/* SCORE */}
          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-2">Compliance Score</h3>
 
            <div className="text-4xl font-bold text-slate-900">
              {metrics.complianceScore}%
            </div>
 
            <div className="text-xs text-slate-500 mt-1">
              Weighted across regions and product lines
            </div>
 
            <div className="mt-4 space-y-2">
              <div className="bg-slate-100 p-3 rounded-lg flex justify-between">
                <span>EU</span> <span>94%</span>
              </div>
              <div className="bg-slate-100 p-3 rounded-lg flex justify-between">
                <span>US</span> <span>91%</span>
              </div>
              <div className="bg-slate-100 p-3 rounded-lg flex justify-between">
                <span>APAC</span> <span>89%</span>
              </div>
            </div>
          </div>
 
          {/* ACTIONS */}
          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <h3 className="text-slate-900 font-semibold mb-3">Open Actions</h3>
 
            <div className="space-y-2">
              <ActionRow label="Update PFAS disclosure (S-9)" status="High" />
              <ActionRow label="GHS label review (A-12)" status="Medium" />
              <ActionRow label="Safety training refresh (R-55)" status="Low" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
 
/* ==========================================================
    AI CONTENT GENERATOR
========================================================== */
 
const AIGeneratorPage = () => {
  const [contentType, setContentType] = useState<"TDS" | "SDS" | "Marketing">(
    "TDS"
  );
  const [selectedProduct, setSelectedProduct] = useState("Catalyst A-12");
  const [generated, setGenerated] = useState("");
 
  const generate = () => {
    const output = `
${contentType} Document for ${selectedProduct}
 
This document has been generated based on structured product data.
 
Key Highlights:
• Optimized formulation performance  
• Regulatory aligned composition  
• Suitable for industrial usage  
• Stable under controlled conditions  
 
Specifications and safety parameters are aligned with internal standards.
`;
    setGenerated(output);
  };
 
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-semibold">AI Content Generator</h2>
 
        <div className="flex gap-2">
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
        </div>
      </div>
 
      <div className="text-slate-500 text-sm -mt-4">
        Generate compliant fact sheets, summaries, and comparison briefs grounded
        in approved TDS & SDS.
      </div>
 
      <div className="grid grid-cols-10 gap-6">
        {/* LEFT PANEL */}
        <div className="col-span-3 bg-white border rounded-xl p-5 space-y-5">
          <div>
            <label className="font-medium text-sm">Content Type</label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value as any)}
              className="w-full border rounded-lg p-2 mt-2 text-sm"
            >
              <option value="TDS">TDS</option>
              <option value="SDS">SDS</option>
              <option value="Marketing">Marketing Copy</option>
            </select>
          </div>
 
          <div>
            <label className="font-medium text-sm">Select Product</label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full border rounded-lg p-2 mt-2 text-sm"
            >
              <option>Catalyst A-12</option>
              <option>Solvent Mix S-9</option>
              <option>Resin R-55</option>
            </select>
          </div>
 
          <button
            onClick={generate}
            className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-medium py-2 rounded-lg"
          >
            Generate Document
          </button>
 
          <div className="text-slate-500 text-xs -mt-4">
            Outputs reference current TDS/SDS versions for compliance.
          </div>
        </div>
 
        {/* RIGHT PANEL */}
        <div className="col-span-7 bg-white border rounded-xl p-5">
          <h3 className="font-semibold mb-3">Preview</h3>
 
          <div className="min-h-[220px] whitespace-pre-wrap text-sm text-slate-700">
            {generated ||
              "Select a product and type, then generate to preview content here."}
          </div>
        </div>
      </div>
 
      <div className="text-slate-500 text-sm -mt-4 text-center">
        © 2026 ChemOps Intelligence • AI-powered compliance and product
        experience
      </div>
    </div>
  );
};
 
/* ==========================================================
    YOUR NEW INGESTION SCREEN (as provided)
========================================================== */
 
const IngestionScreen = () => {
  const [queue, setQueue] = useState<QueueItem[]>([
    { name: "SDS_CatalystA12.pdf", type: "SDS", status: "Queued" },
    { name: "TDS_SolventS9.pdf", type: "TDS", status: "Classified" },
    { name: "Spec_Sheet_R55.docx", type: "Spec", status: "Extracted" },
  ]);
 
  const stages = ["Queued", "Classified", "Extracted", "Validated", "Stored"];
 
  const handleRemove = (index: number) => {
    setQueue((prev) => prev.filter((_, i) => i !== index));
  };
 
  const handleAdvance = (index: number) => {
    setQueue((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const nextIndex = stages.indexOf(item.status) + 1;
        return {
          ...item,
          status: stages[nextIndex] || item.status,
        };
      })
    );
  };
 
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold">Automate Ingestion</h1>
        <div className="flex gap-2">
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
        </div>
      </div>
 
      <p className="text-sm text-slate-500">
        Scalable pipeline for semi-structured documents across SDS, TDS, and
        specification sheets.
      </p>
 
      {/* UPLOAD */}
      <div className="bg-white p-6 rounded-xl border min-h-[180px]">
        <h3 className="font-semibold mb-4">Upload & Queue</h3>
 
        <div className="flex gap-3 mb-6">
          <input
            placeholder="e.g., SDS_NewProduct_v1.pdf"
            className="flex-1 p-3 rounded border text-sm"
          />
 
          <select className="p-3 rounded border text-sm">
            <option>SDS</option>
            <option>TDS</option>
            <option>Spec</option>
          </select>
 
          <button className="bg-teal-700 text-white px-5 rounded text-sm font-medium">
            Enqueue
          </button>
        </div>
 
        <div className="flex items-center gap-3 text-xs">
          {["Upload", "Classify", "Extract", "Validate", "Store"].map((step) => (
            <div key={step} className="px-3 py-1 bg-slate-100 rounded-full border">
              {step}
            </div>
          ))}
          <div className="ml-auto text-green-600 text-sm">Advance All</div>
        </div>
      </div>
 
      {/* QUEUE */}
      <div className="bg-white p-5 rounded-xl border">
        <h3 className="font-semibold mb-4">Active Queue</h3>
 
        <table className="w-full text-sm">
          <thead className="text-slate-500 text-xs">
            <tr>
              <th className="text-left pb-2">Document</th>
              <th className="text-left pb-2">Type</th>
              <th className="text-left pb-2">Status</th>
              <th className="text-right pb-2">Actions</th>
            </tr>
          </thead>
 
          <tbody>
            {queue.map((q, i) => (
              <tr key={i} className="border-t">
                <td className="py-2">{q.name}</td>
                <td>{q.type}</td>
                <td>{q.status}</td>
                <td className="text-right space-x-2">
                  <button
                    onClick={() => handleAdvance(i)}
                    className="px-3 py-1 bg-slate-200 rounded text-xs"
                  >
                    Advance
                  </button>
 
                  <button
                    onClick={() => handleRemove(i)}
                    className="px-3 py-1 bg-red-500 text-white rounded text-xs"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 
      {/* BOTTOM */}
      <div className="flex flex-col gap-6">
        {/* TYPE DIST */}
        <div className="bg-white p-4 rounded-xl border w-full">
          <h3 className="text-sm font-medium mb-2">Type Distribution</h3>
 
          <div className="flex h-3 rounded overflow-hidden mb-3">
            <div style={{ background: "#183555", width: "50%" }} />
            <div className="bg-yellow-400 w-1/3" />
            <div className="bg-teal-700 w-1/6" />
          </div>
 
          <div className="text-xs space-y-1">
            <div className="flex justify-between">
              <span>SDS</span>
              <span>142</span>
            </div>
            <div className="flex justify-between">
              <span>TDS</span>
              <span>106</span>
            </div>
            <div className="flex justify-between">
              <span>Spec</span>
              <span>76</span>
            </div>
          </div>
        </div>
 
        {/* PIPELINE HEALTH */}
        <div className="bg-white p-4 rounded-xl border w-full">
          <h3 className="text-sm font-medium mb-3">Pipeline Health</h3>
 
          <Bar label="Success Rate" value="97%" width="97%" color="bg-teal-700" />
          <Bar label="Backlog" value="12 docs" width="40%" color="bg-yellow-400" />
          <Bar
            label="Latency (avg)"
            value="1.8 min"
            width="60%"
            customColor="#183555"
          />
        </div>
      </div>
    </div>
  );
};
 
/* ==========================================================
    EXTRACTION SCREEN (your version)
========================================================== */
 
const ExtractionScreen = () => {
  const [queue, setQueue] = useState([
    { name: "SDS_CatalystA12.pdf", type: "SDS" },
    { name: "TDS_ResinR55.pdf", type: "TDS" },
  ]);
 
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold">Data Extraction</h1>
        <div className="flex gap-2">
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
        </div>
      </div>
 
      <p className="text-sm text-slate-500">
        Extract technical specifications and safety guidelines from uploaded
        documents.
      </p>
 
      {/* TOP GRID */}
      <div className="grid grid-cols-3 gap-6">
        {/* LEFT */}
        <div className="col-span-2 bg-white p-5 rounded-xl border">
          <h3 className="font-semibold mb-4">Upload Queue</h3>
 
          <div className="flex gap-3 mb-4">
            <input
              placeholder="e.g., SDS_NewProduct_v2.pdf"
              className="flex-1 p-3 rounded border text-sm"
            />
 
            <select className="p-3 rounded border text-sm">
              <option>SDS</option>
              <option>TDS</option>
            </select>
 
            <button className="bg-blue-500 text-white px-4 rounded text-sm">
              Add
            </button>
 
            <button className="bg-teal-700 text-white px-4 rounded text-sm">
              Extract Next
            </button>
          </div>
 
          <div className="space-y-2">
            {queue.map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-slate-100 px-3 py-2 rounded"
              >
                <span>{item.name}</span>
                <span className="text-xs text-slate-500">{item.type}</span>
              </div>
            ))}
          </div>
        </div>
 
        {/* RIGHT */}
        <div className="bg-white p-5 rounded-xl border">
          <h3 className="font-semibold mb-4">Extraction Performance</h3>
 
          <Bar label="Success Rate" value="94%" width="94%" color="bg-teal-700" />
          <Bar label="Runs" value="189" width="70%" color="bg-blue-400" />
          <Bar
            label="Fields per doc (avg)"
            value="8.4"
            width="60%"
            color="bg-indigo-400"
          />
 
          <p className="text-xs text-slate-400 mt-3">
            Ground truth aligned from validated SDS/TDS documents.
          </p>
        </div>
      </div>
 
      {/* EXTRACTED FIELDS */}
      <div className="bg-white p-5 rounded-xl border">
        <h3 className="font-semibold mb-4">Extracted Fields</h3>
 
        <div className="mb-3 text-sm font-medium">SDS_CatalystA12.pdf</div>
 
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-100 p-3 rounded">
            <div className="text-xs text-slate-500">GHS Classification</div>
            <div className="font-medium">Irritant</div>
          </div>
 
          <div className="bg-slate-100 p-3 rounded">
            <div className="text-xs text-slate-500">PPE</div>
            <div className="font-medium">Gloves, goggles</div>
          </div>
        </div>
      </div>
    </div>
  );
};
 
/* ==========================================================
    ASSISTANT SCREEN (your version)
========================================================== */
 
const AssistantScreen = () => {
  const [query, setQuery] = useState("");
  const [showSources, setShowSources] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Ask about product specifications, safety measures, or handling guidance. I will cite validated sources.",
    },
  ]);
 
  const sources = [
    {
      title: "TDS Catalyst A-12 v3.2",
      subtitle: "Viscosity 150 cP; Active content 92%",
      score: "91%",
    },
    {
      title: "SDS Catalyst A-12 v2.4",
      subtitle: "Irritant classification, PPE required",
      score: "88%",
    },
    {
      title: "SDS Solvent S-9 v4.1",
      subtitle: "Highly flammable liquid H225",
      score: "86%",
    },
    {
      title: "TDS Resin R-55 v2.0",
      subtitle: "Viscosity 950 cP; 100% solids",
      score: "83%",
    },
  ];
 
  const handleAsk = () => {
    if (!query.trim()) return;
 
    setMessages((prev) => [
      ...prev,
      { role: "user", text: query },
      {
        role: "assistant",
        text: "Based on validated SDS/TDS data, here are relevant insights with traceable sources.",
      },
    ]);
 
    setQuery("");
  };
 
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold">Agentic RAG Assistant</h1>
        <div className="flex gap-2">
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
        </div>
      </div>
 
      <p className="text-sm text-slate-500">
        Reliable, traceable insights grounded in validated TDS, SDS, and
        enterprise content.
      </p>
 
      {/* CHAT */}
      <div className="bg-white border rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-lg">Chat</h3>
 
          <label className="flex items-center gap-2 text-sm text-slate-500">
            <input
              type="checkbox"
              checked={showSources}
              onChange={(e) => setShowSources(e.target.checked)}
            />
            Show sources
          </label>
        </div>
 
        <div className="space-y-3 min-h-[250px] mb-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg text-sm max-w-3xl ${
                msg.role === "assistant"
                  ? "bg-slate-100"
                  : "bg-yellow-100 ml-auto"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>
 
        <div className="flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about viscosity, hazard class, PPE, or storage..."
            className="flex-1 border rounded-lg px-4 py-2 text-sm"
          />
 
          <button
            onClick={handleAsk}
            className="bg-teal-700 text-white px-5 rounded-lg text-sm"
          >
            Ask
          </button>
        </div>
      </div>
 
      {/* SOURCES */}
      <div className="bg-white border rounded-xl p-5">
        <h3 className="font-semibold mb-4">Recent Sources</h3>
 
        <div className="space-y-3">
          {sources.map((src, i) => (
            <div
              key={i}
              className="flex justify-between items-center border rounded-lg px-4 py-3"
            >
              <div>
                <div className="font-medium">{src.title}</div>
                <div className="text-sm text-slate-500">{src.subtitle}</div>
              </div>
 
              <div className="text-teal-700 font-semibold text-sm">
                {src.score}
              </div>
            </div>
          ))}
        </div>
 
        <p className="text-xs text-slate-400 mt-4">
          All answers are grounded in validated documents with transparent
          citations.
        </p>
      </div>
    </div>
  );
};
 
/* ==========================================================
    PORTAL SCREEN (your version)
========================================================== */
 
const PortalScreen = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
 
  const products = [
    {
      title: "Catalyst A-12",
      category: "Catalysts",
      versionLine: "TDS v3.2 • SDS v2.4",
      keySpecs: ["Color: Pale Yellow", "Flash Point (°C): 78", "pH (10% soln): 6.8"],
      safety: [
        "VOC Content (%): 1.2",
        "Exposure Limit (ppm): 50",
        "Transport Class: Non-hazardous",
      ],
    },
    {
      title: "Solvent Mix S-9",
      category: "Solvents",
      versionLine: "TDS v1.8 • SDS v4.1",
      keySpecs: ["Color: Clear", "Flash Point (°C): 24", "pH (10% soln): Neutral"],
      safety: [
        "VOC Content (%): 96",
        "Exposure Limit (ppm): 200",
        "Transport Class: 3 (Flammable liquids)",
      ],
    },
    {
      title: "Resin R-55",
      category: "Resins",
      versionLine: "TDS v2.0 • SDS v1.9",
      keySpecs: ["Color: Amber", "Flash Point (°C): 102", "pH (10% soln): N/A"],
      safety: [
        "VOC Content (%): 0.1",
        "Exposure Limit (ppm): 10",
        "Transport Class: Non-hazardous",
      ],
    },
  ];
 
  const filtered = products.filter((p) => {
    const q = search.toLowerCase();
    return (
      (category === "All" || p.category === category) &&
      (p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q))
    );
  });
 
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold">Customer Product Portal</h1>
        <div className="flex gap-2">
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
          <div className="w-4 h-4 bg-yellow-400" />
        </div>
      </div>
 
      <p className="text-sm text-slate-500">
        Browse products and securely access technical specifications and safety
        documents.
      </p>
 
      {/* SEARCH */}
      <div className="bg-white border rounded-xl p-4 flex gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="flex-1 p-3 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-slate-300"
        />
 
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 border rounded text-sm"
        >
          <option>All</option>
          <option>Catalysts</option>
          <option>Solvents</option>
          <option>Resins</option>
        </select>
      </div>
 
      {/* PRODUCT GRID */}
      <div className="grid grid-cols-3 gap-6">
        {filtered.map((product) => (
          <div
            key={product.title}
            className="bg-white border rounded-xl p-5 shadow-sm"
          >
            {/* TOP */}
            <div className="flex justify-between">
              <div>
                <h3 className="text-lg font-semibold">{product.title}</h3>
                <p className="text-sm text-slate-500">{product.versionLine}</p>
              </div>
 
              <span className="text-xs px-2 py-1 bg-slate-200 rounded">
                {product.category}
              </span>
            </div>
 
            {/* INFO */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-slate-100 p-3 rounded">
                <h4 className="text-sm font-medium mb-1">Key Specs</h4>
                <div className="text-xs text-slate-600 space-y-1">
                  {product.keySpecs.map((k) => (
                    <div key={k}>{k}</div>
                  ))}
                </div>
              </div>
 
              <div className="bg-slate-100 p-3 rounded">
                <h4 className="text-sm font-medium mb-1">Safety</h4>
                <div className="text-xs text-slate-600 space-y-1">
                  {product.safety.map((s) => (
                    <div key={s}>{s}</div>
                  ))}
                </div>
              </div>
            </div>
 
            {/* ACTIONS */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <button className="bg-blue-900 text-white py-2 rounded text-sm">
                Download TDS
              </button>
              <button className="bg-teal-700 text-white py-2 rounded text-sm">
                Download SDS
              </button>
              <button className="bg-slate-300 py-2 rounded text-sm">
                Compare →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
 
/* ==========================================================
    HOME DASHBOARD
========================================================== */
 
const HomeDashboard = ({ metrics, setCurrentScreen }: any) => {
  const lineData = [42, 48, 56, 60, 58, 64, 72, 76, 80, 88, 96, 100];
  const max = Math.max(...lineData);
 
  const dist = [
    { label: "SDS", value: 142, color: "bg-blue-900" },
    { label: "TDS", value: 106, color: "bg-yellow-400" },
    { label: "Spec", value: 76, color: "bg-teal-700" },
  ];
 
  const links = [
    { label: "Ingestion", key: "ingestion" },
    { label: "Extraction", key: "extraction" },
    { label: "Assistant", key: "assistant" },
    { label: "Portal", key: "portal" },
    { label: "Regulatory", key: "regulatory" },
    { label: "Comparison", key: "comparison" },
    { label: "Generator", key: "generator" },
  ];
 
  return (
    <div className="space-y-6">
      <Header title="ChemOps Intelligence" />
      <div className="text-slate-500 text-sm -mt-4">Overview of platform activity</div>
 
      <div className="grid grid-cols-4 gap-4">
        <MetricCard
          title="Documents Ingested"
          value={metrics.documentsIngested}
          trend="+12% MoM"
        />
        <MetricCard
          title="Extraction Success"
          value={`${metrics.extractionSuccessRate}%`}
          trend="+3 pts"
        />
        <MetricCard
          title="Assistant Answers"
          value={metrics.assistantAnswers}
          trend="+18 this week"
        />
        <MetricCard
          title="Compliance Score"
          value={`${metrics.complianceScore}%`}
          trend="Stable"
        />
      </div>
 
      {/* GRID */}
      <div className="grid grid-cols-3 gap-6">
        <Card title="Throughput">
          <div className="flex justify-between text-sm text-slate-500 mb-2">
            <span>Document Throughput</span>
            <span className="text-xs text-slate-400">Ingestion</span>
          </div>
 
          <div className="flex items-end gap-2 h-32">
            {lineData.map((v, i) => (
              <div
                key={i}
                style={{ height: `${(v / max) * 100}%` }}
                className="flex-1 bg-yellow-400 rounded"
              />
            ))}
          </div>
 
          <div className="text-xs text-slate-400 mt-2">
            Steady growth in weekly ingestion volume
          </div>
        </Card>
 
        <Card title="File Type Distribution">
          <div className="flex h-4 rounded overflow-hidden">
            {dist.map((d, i) => (
              <div
                key={i}
                style={{ width: `${(d.value / 324) * 100}%` }}
                className={d.color}
              />
            ))}
          </div>
 
          <div className="mt-4 space-y-2 text-sm">
            {dist.map((d) => (
              <div key={d.label} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${d.color}`} />
                <span>{d.label}</span>
                <span className="ml-auto text-slate-500">{d.value}</span>
              </div>
            ))}
          </div>
        </Card>
 
        <Card title="Portfolio Risk Heatmap">
          <div className="flex justify-between text-sm text-slate-500 mb-2">
            <span>Risk Overview</span>
            <span className="text-xs text-slate-400">Regulatory</span>
          </div>
 
          <div className="grid grid-cols-6 gap-2">
            {[...Array(18)].map((_, i) => {
              const val = (i * 7 + 13) % 100;
 
              const color =
                val > 75
                  ? "bg-teal-700"
                  : val > 50
                  ? "bg-yellow-400"
                  : val > 25
                  ? "bg-blue-900"
                  : "bg-slate-500";
 
              return <div key={i} className={`h-6 rounded ${color}`} />;
            })}
          </div>
 
          <div className="text-xs text-slate-400 mt-2">
            Hotspots indicate higher regulatory attention
          </div>
        </Card>
      </div>
 
      <div className="grid grid-cols-2 gap-6">
        <Card title="At a Glance">
          <div className="grid grid-cols-2 gap-4">
            <TinyStat label="Backlog" value={metrics.ingestionBacklog} />
            <TinyStat label="Comparisons" value={metrics.comparisonsRun} />
            <TinyStat label="Downloads" value={metrics.portalDownloads} />
            <TinyStat label="Generated" value={metrics.contentGenerated} />
          </div>
        </Card>
 
        <Card title="Quick Links">
          <div className="grid grid-cols-3 gap-3">
            {links.map((l) => (
              <div
                key={l.key}
                onClick={() => setCurrentScreen(l.key)}
                className="cursor-pointer p-3 border rounded-lg hover:bg-yellow-100"
              >
                <div className="text-sm font-medium">{l.label}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
 
/* ==========================================================
    REUSABLE COMPONENTS
========================================================== */
 
const Header = ({ title }: any) => (
  <div className="flex items-center gap-3">
    <h2 className="text-2xl font-semibold">{title}</h2>
    <div className="flex gap-2">
      <div className="w-4 h-4 bg-yellow-400" />
      <div className="w-4 h-4 bg-yellow-400" />
      <div className="w-4 h-4 bg-yellow-400" />
    </div>
  </div>
);
 
const Card = ({ title, children }: any) => (
  <div className="bg-white p-5 rounded-xl border h-full">
    <h3 className="font-semibold mb-3">{title}</h3>
    {children}
  </div>
);
 
const MetricCard = ({ title, value, trend }: any) => {
  const color =
    trend?.includes("+")
      ? "text-green-600"
      : trend?.includes("-")
      ? "text-red-500"
      : "text-slate-400";
 
  return (
    <div className="bg-white p-4 rounded-xl border">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="flex justify-between items-end mt-1">
        <div className="text-xl font-semibold">{value}</div>
        <div className={`text-xs font-medium ${color}`}>{trend}</div>
      </div>
    </div>
  );
};
 
const TinyStat = ({ label, value }: any) => (
  <div className="bg-slate-100 p-3 rounded-lg">
    <div className="text-xs text-slate-500">{label}</div>
    <div className="text-lg font-semibold">{value}</div>
  </div>
);
 
const Bar = ({ label, value, width, color, customColor }: any) => (
  <div className="mb-3 text-xs">
    <div className="flex justify-between mb-1">
      <span>{label}</span>
      <span>{value}</span>
    </div>
    <div className="h-2 bg-slate-200 rounded">
      <div
        className={`h-2 rounded ${color || ""}`}
        style={{ width, background: customColor || undefined }}
      />
    </div>
  </div>
);
 
const Placeholder = ({ title }: any) => (
  <div className="text-center text-slate-400 mt-20">
    {title} page coming soon
  </div>
);
 
/* ==========================================================
    MAIN APP
========================================================== */
 
export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("home");
 
  const metrics = {
    documentsIngested: 324,
    ingestionBacklog: 12,
    extractionSuccessRate: 94,
    assistantAnswers: 512,
    portalDownloads: 276,
    complianceScore: 92,
    comparisonsRun: 74,
    contentGenerated: 43,
  };
 
  const navItems = [
    { key: "home", icon: Home },
    { key: "ingestion", icon: Settings },
    { key: "extraction", icon: FlaskConical },
    { key: "assistant", icon: Bot },
    { key: "portal", icon: Package },
    { key: "regulatory", icon: Shield },
    { key: "comparison", icon: GitCompare },
    { key: "generator", icon: FileText },
  ];
 
  return (
    <div className="flex h-screen bg-white text-slate-900">
      {/* SIDEBAR */}
      <aside className="w-20 border-r border-slate-200 flex flex-col items-center py-4">
        <div className="w-12 h-12 mb-6 rounded-lg overflow-hidden border bg-white flex items-center justify-center">
          <img src="/logo.jpg" className="max-w-full max-h-full object-contain" />
        </div>
 
        <div className="flex flex-col gap-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => setCurrentScreen(item.key as Screen)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition ${
                  currentScreen === item.key
                    ? "bg-yellow-300"
                    : "hover:bg-yellow-200"
                }`}
              >
                <Icon size={18} strokeWidth={2.5} />
              </button>
            );
          })}
        </div>
      </aside>
 
      {/* MAIN */}
      <div className="flex-1 overflow-y-auto p-6 bg-white text-slate-900">
     
 
 
        {currentScreen === "home" && (
          <HomeDashboard metrics={metrics} setCurrentScreen={setCurrentScreen} />
        )}
 
        {currentScreen === "ingestion" && <IngestionScreen />}
        {currentScreen === "extraction" && <ExtractionScreen />}
        {currentScreen === "assistant" && <AssistantScreen />}
        {currentScreen === "portal" && <PortalScreen />}
        {currentScreen === "regulatory" && <RegulatoryPage />}
        {currentScreen === "comparison" && (
          <SmartComparisonPage products={mockProducts} />
        )}
        {currentScreen === "generator" && <AIGeneratorPage />}
      </div>
     
    </div>
   
  );
}