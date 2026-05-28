"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CopyButton } from "@/components/tools/copy-button";
import { ClearButton } from "@/components/tools/clear-button";
import { DownloadButton } from "@/components/tools/download-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type SubjectRow = {
  id: string;
  name: string;
  obtained: number;
  total: number;
};

type FormulaCard = {
  id: string;
  title: string;
  formula: string;
  notes: string;
};

const formulaDraftKey = "mh-tools:formula-sheet:v1";

const sampleFormulas: Record<string, FormulaCard[]> = {
  Physics: [
    { id: "physics-1", title: "Speed", formula: "speed = distance / time", notes: "Use consistent units." },
    { id: "physics-2", title: "Force", formula: "force = mass x acceleration", notes: "Commonly written as F = ma." }
  ],
  Chemistry: [
    { id: "chemistry-1", title: "Moles", formula: "moles = mass / molar mass", notes: "Use grams for mass." },
    { id: "chemistry-2", title: "Density", formula: "density = mass / volume", notes: "Keep units consistent." }
  ],
  Math: [
    { id: "math-1", title: "Area of circle", formula: "area = pi x radius^2", notes: "Radius is half the diameter." },
    { id: "math-2", title: "Slope", formula: "slope = (y2 - y1) / (x2 - x1)", notes: "Used for straight lines." }
  ],
  General: [
    { id: "general-1", title: "Percentage", formula: "percentage = obtained / total x 100", notes: "Works for marks and scores." }
  ]
};

function rowId() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function statusForPercentage(percentage: number) {
  if (!Number.isFinite(percentage)) return "Enter marks to calculate.";
  if (percentage >= 90) return "Excellent performance.";
  if (percentage >= 75) return "Strong performance.";
  if (percentage >= 60) return "Good progress.";
  if (percentage >= 40) return "Needs focused revision.";
  return "Review the basics and practice steadily.";
}

export function GpaPercentageCalculatorTool() {
  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { id: rowId(), name: "Subject 1", obtained: 82, total: 100 },
    { id: rowId(), name: "Subject 2", obtained: 76, total: 100 }
  ]);
  const [error, setError] = useState("");

  const summary = useMemo(() => {
    const valid = subjects.filter((subject) => subject.total > 0 && subject.obtained >= 0);
    const obtained = valid.reduce((sum, subject) => sum + subject.obtained, 0);
    const total = valid.reduce((sum, subject) => sum + subject.total, 0);
    const percentage = total > 0 ? (obtained / total) * 100 : NaN;
    const gpa = Number.isFinite(percentage) ? Math.min(10, percentage / 10) : NaN;
    return { valid, obtained, total, percentage, gpa };
  }, [subjects]);

  function updateSubject(id: string, patch: Partial<SubjectRow>) {
    setSubjects((current) => current.map((subject) => (subject.id === id ? { ...subject, ...patch } : subject)));
    setError("");
  }

  function addSubject() {
    if (subjects.length >= 20) {
      setError("Keep this calculator under 20 subjects for a clean summary.");
      return;
    }
    setSubjects((current) => [...current, { id: rowId(), name: `Subject ${current.length + 1}`, obtained: 0, total: 100 }]);
  }

  function removeSubject(id: string) {
    setSubjects((current) => current.filter((subject) => subject.id !== id));
  }

  function reset() {
    setSubjects([{ id: rowId(), name: "Subject 1", obtained: 0, total: 100 }]);
    setError("");
  }

  const copySummary = Number.isFinite(summary.percentage)
    ? [
        `Overall: ${summary.percentage.toFixed(2)}%`,
        `Approx GPA: ${summary.gpa.toFixed(2)} / 10`,
        `Marks: ${summary.obtained} / ${summary.total}`,
        ...subjects.map((subject) => `${subject.name}: ${subject.total > 0 ? ((subject.obtained / subject.total) * 100).toFixed(2) : "0.00"}%`)
      ].join("\n")
    : "";

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-muted-foreground">
        This is a general calculator, not country-specific grading advice.
      </div>
      {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{error}</p> : null}
      <div className="grid gap-3">
        {subjects.map((subject) => {
          const subjectPercentage = subject.total > 0 ? (subject.obtained / subject.total) * 100 : NaN;
          return (
            <div key={subject.id} className="grid gap-3 rounded-3xl border border-border/70 bg-background/45 p-4 lg:grid-cols-[1.2fr_1fr_1fr_auto]">
              <label className="grid gap-2">
                <span className="text-sm font-semibold">Subject</span>
                <Input value={subject.name} onChange={(event) => updateSubject(subject.id, { name: event.target.value })} />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">Obtained</span>
                <Input type="number" min={0} value={subject.obtained} onChange={(event) => updateSubject(subject.id, { obtained: Number(event.target.value) })} />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">Total</span>
                <Input type="number" min={1} value={subject.total} onChange={(event) => updateSubject(subject.id, { total: Number(event.target.value) })} />
              </label>
              <div className="flex items-end gap-2">
                <p className="min-w-20 rounded-2xl bg-primary/10 px-3 py-2 text-center text-sm font-bold">
                  {Number.isFinite(subjectPercentage) ? `${subjectPercentage.toFixed(1)}%` : "-"}
                </p>
                <Button type="button" variant="outline" size="sm" onClick={() => removeSubject(subject.id)} disabled={subjects.length === 1}>
                  Remove
                </Button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={addSubject}>
          Add subject
        </Button>
        <CopyButton value={copySummary} label="Copy summary" />
        <ClearButton onClick={reset} label="Reset" />
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          ["Overall", Number.isFinite(summary.percentage) ? `${summary.percentage.toFixed(2)}%` : "-"],
          ["Approx GPA", Number.isFinite(summary.gpa) ? `${summary.gpa.toFixed(2)} / 10` : "-"],
          ["Marks", `${summary.obtained} / ${summary.total}`],
          ["Status", statusForPercentage(summary.percentage)]
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-border/60 bg-background/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="mt-2 text-base font-bold">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FormulaSheetGeneratorTool() {
  const [subject, setSubject] = useState("Math");
  const [cards, setCards] = useState<FormulaCard[]>(sampleFormulas.Math);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(formulaDraftKey) ?? "null") as FormulaCard[] | null;
      if (Array.isArray(stored) && stored.length) setCards(stored.slice(0, 50));
    } catch {
      localStorage.removeItem(formulaDraftKey);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(formulaDraftKey, JSON.stringify(cards.slice(0, 50)));
  }, [cards]);

  function loadSamples() {
    setCards(sampleFormulas[subject].map((card) => ({ ...card, id: rowId() })));
    setError("");
    toast.success("Short sample formulas loaded");
  }

  function addCard() {
    if (cards.length >= 50) {
      setError("Keep formula sheets under 50 cards for browser comfort.");
      return;
    }
    setCards((current) => [...current, { id: rowId(), title: "New formula", formula: "", notes: "" }]);
  }

  function updateCard(id: string, patch: Partial<FormulaCard>) {
    setCards((current) => current.map((card) => (card.id === id ? { ...card, ...patch } : card)));
    setError("");
  }

  function removeCard(id: string) {
    setCards((current) => current.filter((card) => card.id !== id));
  }

  function clear() {
    setCards([]);
    setError("");
    localStorage.removeItem(formulaDraftKey);
  }

  const markdown = cards
    .map((card) => [`## ${card.title || "Untitled formula"}`, card.formula ? `Formula: ${card.formula}` : "", card.notes ? `Notes: ${card.notes}` : ""].filter(Boolean).join("\n"))
    .join("\n\n");

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-muted-foreground">
        Built-in samples are intentionally short and generic. Add your own formulas to create a custom sheet.
      </div>
      <div className="flex flex-wrap items-end gap-3 rounded-3xl border border-border/70 bg-background/45 p-4">
        <label className="grid min-w-44 gap-2">
          <span className="text-sm font-semibold">Subject</span>
          <select
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="h-11 rounded-full border border-input bg-background px-4 text-sm font-semibold outline-none focus:ring-2 focus:ring-ring"
          >
            {Object.keys(sampleFormulas).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <Button type="button" variant="outline" onClick={loadSamples}>
          Load short samples
        </Button>
        <Button type="button" onClick={addCard}>
          Add formula
        </Button>
        <CopyButton value={markdown} label="Copy sheet" />
        <DownloadButton filename="formula-sheet.md" content={markdown} mimeType="text/markdown;charset=utf-8" label="Download .md" />
        <ClearButton onClick={clear} label="Clear all" />
      </div>
      {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{error}</p> : null}
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-3">
          {cards.length ? (
            cards.map((card) => (
              <div key={card.id} className="grid gap-3 rounded-3xl border border-border/70 bg-background/45 p-4">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor={`${card.id}-title`}>Formula card</Label>
                  <Button type="button" variant="outline" size="sm" onClick={() => removeCard(card.id)}>
                    Remove
                  </Button>
                </div>
                <Input id={`${card.id}-title`} value={card.title} onChange={(event) => updateCard(card.id, { title: event.target.value })} placeholder="Formula title" />
                <Input value={card.formula} onChange={(event) => updateCard(card.id, { formula: event.target.value })} placeholder="Formula" />
                <Textarea value={card.notes} onChange={(event) => updateCard(card.id, { notes: event.target.value })} placeholder="Notes" className="min-h-20" />
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-border/70 bg-background/45 p-6 text-center text-sm text-muted-foreground">
              Add a formula card or load short samples to begin.
            </div>
          )}
        </div>
        <div className="rounded-3xl border border-border/70 bg-background/45 p-5">
          <h3 className="text-lg font-bold">Formula sheet preview</h3>
          <pre className="mt-4 max-h-[34rem] overflow-auto whitespace-pre-wrap rounded-2xl bg-background/60 p-4 text-sm leading-6">
            {markdown || "Your formula sheet preview will appear here."}
          </pre>
        </div>
      </div>
    </div>
  );
}
