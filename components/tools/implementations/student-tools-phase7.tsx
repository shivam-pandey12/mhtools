"use client";

import { useMemo, useState } from "react";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { DownloadButton } from "@/components/tools/download-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  step = 1
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  step?: number;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <Input type="number" min={min} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

export function AttendanceCalculatorTool() {
  const [total, setTotal] = useState(50);
  const [attended, setAttended] = useState(40);
  const [target, setTarget] = useState(75);
  const result = useMemo(() => {
    if (total <= 0 || attended < 0 || attended > total || target <= 0 || target >= 100) return null;
    const current = (attended / total) * 100;
    let canMiss = 0;
    while ((attended / (total + canMiss + 1)) * 100 >= target) canMiss += 1;
    let needed = 0;
    while (((attended + needed) / (total + needed)) * 100 < target && needed < 10000) needed += 1;
    return { current, canMiss, needed };
  }, [attended, target, total]);
  const copy = result
    ? `Current attendance: ${result.current.toFixed(2)}%\nClasses you can miss: ${result.canMiss}\nClasses needed for ${target}%: ${result.needed}`
    : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <NumberField label="Total classes" value={total} onChange={setTotal} min={1} />
        <NumberField label="Attended classes" value={attended} onChange={setAttended} min={0} />
        <NumberField label="Target attendance %" value={target} onChange={setTarget} min={1} />
      </div>
      {!result ? <ErrorText message="Enter valid classes and a target between 1 and 99." /> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Current attendance" value={result ? `${result.current.toFixed(2)}%` : "-"} />
        <ToolResultCard label="Can miss" value={result ? result.canMiss : "-"} />
        <ToolResultCard label="Need to attend" value={result ? result.needed : "-"} />
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={copy} label="Copy result" />
        <ClearButton onClick={() => { setTotal(0); setAttended(0); }} label="Clear" />
      </div>
    </div>
  );
}

export function ExamMarksTargetCalculatorTool() {
  const [target, setTarget] = useState(80);
  const [totalMarks, setTotalMarks] = useState(100);
  const [currentMarks, setCurrentMarks] = useState(35);
  const [remainingMarks, setRemainingMarks] = useState(50);
  const requiredTotal = (target / 100) * totalMarks;
  const needed = Math.max(0, requiredTotal - currentMarks);
  const valid = target > 0 && target <= 100 && totalMarks > 0 && currentMarks >= 0 && remainingMarks >= 0;
  const possible = valid && needed <= remainingMarks;
  const copy = valid ? `Target: ${target}%\nRequired total marks: ${requiredTotal.toFixed(2)}\nMarks still needed: ${needed.toFixed(2)}\nStatus: ${possible ? "Possible with remaining marks" : "Not possible with current remaining marks"}` : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <NumberField label="Target percentage" value={target} onChange={setTarget} min={1} />
        <NumberField label="Total marks" value={totalMarks} onChange={setTotalMarks} min={1} />
        <NumberField label="Current marks" value={currentMarks} onChange={setCurrentMarks} min={0} />
        <NumberField label="Remaining marks" value={remainingMarks} onChange={setRemainingMarks} min={0} />
      </div>
      {!valid ? <ErrorText message="Enter valid positive marks and a target between 1 and 100." /> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Required total" value={valid ? requiredTotal.toFixed(2) : "-"} />
        <ToolResultCard label="Still needed" value={valid ? needed.toFixed(2) : "-"} />
        <ToolResultCard label="Status" value={valid ? (possible ? "Possible" : "Not possible") : "-"} />
      </div>
      <CopyButton value={copy} label="Copy result" />
    </div>
  );
}

export function RevisionTimetableGeneratorTool() {
  const [topics, setTopics] = useState("Math algebra\nPhysics motion\nChemistry reactions\nEnglish writing");
  const [days, setDays] = useState(7);
  const [hours, setHours] = useState(2);
  const [difficult, setDifficult] = useState("Physics motion");
  const schedule = useMemo(() => {
    const list = topics.split(/\r?\n/).map((item) => item.trim()).filter(Boolean).slice(0, 80);
    const hard = new Set(difficult.split(/\r?\n|,/).map((item) => item.trim().toLowerCase()).filter(Boolean));
    if (!list.length || days <= 0 || hours <= 0) return [];
    return Array.from({ length: Math.min(days, 120) }, (_, index) => {
      const topic = list[index % list.length];
      const second = hard.has(topic.toLowerCase()) ? "Extra practice + quick revision" : "Practice questions + summary notes";
      return `Day ${index + 1}: ${topic} - ${hours}h (${second})`;
    });
  }, [days, difficult, hours, topics]);
  const output = schedule.join("\n");

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-[1fr_14rem_14rem]">
        <div className="grid gap-2">
          <Label htmlFor="revision-topics">Subjects or topics, one per line</Label>
          <Textarea id="revision-topics" value={topics} onChange={(event) => setTopics(event.target.value)} className="min-h-40" />
        </div>
        <NumberField label="Available days" value={days} onChange={setDays} min={1} />
        <NumberField label="Hours per day" value={hours} onChange={setHours} min={1} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="difficult-topics">Difficult topics optional</Label>
        <Textarea id="difficult-topics" value={difficult} onChange={(event) => setDifficult(event.target.value)} />
      </div>
      <Textarea value={output} readOnly aria-label="Generated revision timetable" className="min-h-52 font-mono text-xs" />
      <div className="flex flex-wrap gap-2">
        <CopyButton value={output} label="Copy timetable" />
        <DownloadButton filename="revision-timetable.txt" content={output} label="Download" />
        <ClearButton onClick={() => setTopics("")} />
      </div>
    </div>
  );
}

export function StudyPlanGeneratorTool() {
  const [goal, setGoal] = useState("Final exam prep");
  const [topics, setTopics] = useState("Chapter 1 basics\nChapter 2 practice\nPast papers\nRevision notes");
  const [days, setDays] = useState(10);
  const [dailyTime, setDailyTime] = useState(2);
  const plan = useMemo(() => {
    const list = topics.split(/\r?\n/).map((item) => item.trim()).filter(Boolean).slice(0, 80);
    if (!list.length || days <= 0 || dailyTime <= 0) return "";
    return [`Goal: ${goal || "Study goal"}`, ""].concat(
      Array.from({ length: Math.min(days, 120) }, (_, index) => {
        const topic = list[index % list.length];
        const phase = index % 4 === 3 ? "revision + practice test" : "learn + active recall";
        return `Day ${index + 1}: ${topic} - ${dailyTime}h - ${phase}`;
      })
    ).join("\n");
  }, [dailyTime, days, goal, topics]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-[1fr_10rem_10rem]">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Goal or exam name</span>
          <Input value={goal} onChange={(event) => setGoal(event.target.value)} />
        </label>
        <NumberField label="Days" value={days} onChange={setDays} min={1} />
        <NumberField label="Hours/day" value={dailyTime} onChange={setDailyTime} min={1} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="study-plan-topics">Topics, one per line</Label>
        <Textarea id="study-plan-topics" value={topics} onChange={(event) => setTopics(event.target.value)} className="min-h-40" />
      </div>
      <Textarea value={plan} readOnly aria-label="Generated study plan" className="min-h-56 font-mono text-xs" />
      <div className="flex flex-wrap gap-2">
        <CopyButton value={plan} label="Copy plan" />
        <DownloadButton filename="study-plan.txt" content={plan} label="Download" />
        <ClearButton onClick={() => setTopics("")} />
      </div>
    </div>
  );
}

type CgpaRow = { id: number; name: string; credits: number; points: number };

export function CgpaCalculatorTool() {
  const [rows, setRows] = useState<CgpaRow[]>([
    { id: 1, name: "Semester 1", credits: 20, points: 8.2 },
    { id: 2, name: "Semester 2", credits: 20, points: 8.6 }
  ]);
  const totalCredits = rows.reduce((sum, row) => sum + Math.max(0, row.credits), 0);
  const weighted = rows.reduce((sum, row) => sum + Math.max(0, row.credits) * Math.max(0, row.points), 0);
  const cgpa = totalCredits > 0 ? weighted / totalCredits : 0;
  const summary = rows.map((row) => `${row.name}: ${row.points} points x ${row.credits} credits`).join("\n") + `\nCGPA: ${cgpa.toFixed(2)}`;

  function update(id: number, field: keyof CgpaRow, value: string | number) {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        {rows.map((row) => (
          <div key={row.id} className="grid gap-3 rounded-3xl border border-border/70 bg-background/45 p-4 md:grid-cols-[1fr_8rem_8rem_auto]">
            <label className="grid gap-2">
              <span className="text-sm font-semibold">Semester or subject</span>
              <Input value={row.name} onChange={(event) => update(row.id, "name", event.target.value)} />
            </label>
            <NumberField label="Credits" value={row.credits} onChange={(value) => update(row.id, "credits", value)} min={0} />
            <NumberField label="Grade points" value={row.points} onChange={(value) => update(row.id, "points", value)} min={0} step={0.1} />
            <Button type="button" variant="outline" size="sm" className="self-end" onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}>Remove</Button>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => setRows((current) => [...current, { id: Date.now(), name: `Semester ${current.length + 1}`, credits: 0, points: 0 }])}>Add row</Button>
        <CopyButton value={summary} label="Copy summary" />
        <ClearButton onClick={() => setRows([])} label="Reset" />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Total credits" value={totalCredits} />
        <ToolResultCard label="CGPA" value={totalCredits ? cgpa.toFixed(2) : "-"} />
        <ToolResultCard label="Rows" value={rows.length} />
      </div>
      <p className="text-sm leading-6 text-muted-foreground">This is a general weighted CGPA calculator. Verify grading rules with your institution.</p>
    </div>
  );
}

function ErrorText({ message }: { message: string }) {
  return <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{message}</p>;
}
