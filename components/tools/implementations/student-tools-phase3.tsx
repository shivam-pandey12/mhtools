"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/tools/copy-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function MarksPercentageCalculatorTool() {
  const [obtained, setObtained] = useState(420);
  const [total, setTotal] = useState(500);
  const percentage = total > 0 ? (obtained / total) * 100 : NaN;
  const status = !Number.isFinite(percentage)
    ? "Enter valid marks"
    : percentage >= 90
      ? "Excellent"
      : percentage >= 75
        ? "Strong"
        : percentage >= 50
          ? "Passing"
          : "Needs improvement";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Obtained marks" value={obtained} onChange={setObtained} />
        <NumberField label="Total marks" value={total} onChange={setTotal} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <ToolResultCard label="Percentage" value={Number.isFinite(percentage) ? `${percentage.toFixed(2)}%` : "-"} />
        <ToolResultCard label="Status" value={status} />
      </div>
      <Button type="button" variant="outline" onClick={() => { setObtained(0); setTotal(100); }}>Reset</Button>
    </div>
  );
}

export function ExamCountdownTool() {
  const [name, setName] = useState("Final Exam");
  const [date, setDate] = useState("");
  const [items, setItems] = useState<Array<{ id: string; name: string; date: string }>>([]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("mh-tools:exam-countdowns:v1") ?? "[]");
      if (Array.isArray(stored)) setItems(stored);
    } catch {
      setItems([]);
    }
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  function save(next: typeof items) {
    setItems(next);
    localStorage.setItem("mh-tools:exam-countdowns:v1", JSON.stringify(next));
  }

  function add() {
    if (!name.trim() || !date) return;
    save([{ id: crypto.randomUUID?.() ?? String(Date.now()), name: name.trim(), date }, ...items].slice(0, 8));
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
        <Input aria-label="Exam name" value={name} onChange={(event) => setName(event.target.value)} />
        <Input aria-label="Exam date and time" type="datetime-local" value={date} onChange={(event) => setDate(event.target.value)} />
        <Button type="button" onClick={add}>Save countdown</Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const remaining = new Date(item.date).getTime() - now;
          return (
            <div key={item.id} className="rounded-3xl border border-border/70 bg-background/50 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{new Date(item.date).toLocaleString()}</p>
                </div>
                <Button type="button" variant="ghost" size="sm" onClick={() => save(items.filter((entry) => entry.id !== item.id))}>Delete</Button>
              </div>
              <p className="mt-4 text-2xl font-bold">{formatRemaining(remaining)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StudyTimerTool() {
  const [minutes, setMinutes] = useState(30);
  const [remaining, setRemaining] = useState(30 * 60);
  const [running, setRunning] = useState(false);
  const total = Math.max(1, minutes * 60);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (remaining === 0) setRunning(false);
  }, [remaining]);

  function reset() {
    setRunning(false);
    setRemaining(total);
  }

  const progress = Math.round(((total - remaining) / total) * 100);

  return (
    <div className="grid gap-6">
      <div className="grid max-w-xs gap-2">
        <Label htmlFor="study-minutes">Duration minutes</Label>
        <Input id="study-minutes" type="number" min={1} max={240} value={minutes} onChange={(event) => setMinutes(Number(event.target.value))} onBlur={reset} />
      </div>
      <div className="rounded-3xl border border-border/70 bg-background/50 p-6 text-center">
        <p className="text-6xl font-bold">{formatClock(remaining)}</p>
        <div className="mt-6 h-3 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, progress)}%` }} />
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button type="button" onClick={() => setRunning((value) => !value)}>{running ? "Pause" : "Start"}</Button>
        <Button type="button" variant="outline" onClick={reset}>Reset</Button>
      </div>
    </div>
  );
}

const unitGroups = {
  length: { meter: 1, kilometer: 1000, centimeter: 0.01, millimeter: 0.001, mile: 1609.344, yard: 0.9144, foot: 0.3048, inch: 0.0254 },
  weight: { kilogram: 1, gram: 0.001, milligram: 0.000001, pound: 0.45359237 },
  time: { second: 1, minute: 60, hour: 3600, day: 86400 }
};

export function UnitConverterTool() {
  const [category, setCategory] = useState<"length" | "weight" | "temperature" | "time">("length");
  const [from, setFrom] = useState("meter");
  const [to, setTo] = useState("foot");
  const [value, setValue] = useState(1);
  const units = category === "temperature" ? ["Celsius", "Fahrenheit", "Kelvin"] : Object.keys(unitGroups[category]);
  const result = convertUnit(category, value, from, to);

  useEffect(() => {
    const nextUnits = category === "temperature" ? ["Celsius", "Fahrenheit", "Kelvin"] : Object.keys(unitGroups[category]);
    setFrom(nextUnits[0]);
    setTo(nextUnits[1] ?? nextUnits[0]);
  }, [category]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Select label="Category" value={category} onChange={(next) => setCategory(next as typeof category)} options={["length", "weight", "temperature", "time"]} />
        <Select label="From" value={from} onChange={setFrom} options={units} />
        <Select label="To" value={to} onChange={setTo} options={units} />
        <NumberField label="Value" value={value} onChange={setValue} />
      </div>
      <ToolResultCard label="Converted value" value={Number.isFinite(result) ? result.toLocaleString(undefined, { maximumFractionDigits: 6 }) : "Invalid"} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={() => { setFrom(to); setTo(from); }}>Swap units</Button>
        <CopyButton value={`${value} ${from} = ${result} ${to}`} label="Copy result" />
      </div>
    </div>
  );
}

export function ScientificCalculatorLiteTool() {
  const [display, setDisplay] = useState("0");

  function append(value: string) {
    setDisplay((current) => current === "0" || current === "Error" ? value : `${current}${value}`);
  }

  function calculate() {
    try {
      const result = evaluateMathExpression(display);
      setDisplay(Number.isFinite(result) ? String(Number(result.toFixed(10))) : "Error");
    } catch {
      setDisplay("Error");
    }
  }

  function backspace() {
    setDisplay((current) => (current.length <= 1 || current === "Error" ? "0" : current.slice(0, -1)));
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (/^[0-9+\-*/().^]$/.test(event.key)) {
        event.preventDefault();
        append(event.key);
      }
      if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
      }
      if (event.key === "Backspace") {
        event.preventDefault();
        backspace();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        setDisplay("0");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const buttons = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "^", "+"];

  return (
    <div className="mx-auto grid max-w-sm gap-4">
      <div className="rounded-3xl border border-border/70 bg-background/50 p-5 text-right text-3xl font-bold">{display}</div>
      <div className="grid grid-cols-4 gap-2">
        {buttons.map((button) => (
          <Button key={button} type="button" variant="outline" onClick={() => append(button)}>
            {button}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Button type="button" variant="outline" onClick={() => append("sqrt(")}>sqrt</Button>
        <Button type="button" variant="outline" onClick={() => append("^2")}>x²</Button>
        <Button type="button" variant="outline" onClick={() => append("^")}>xʸ</Button>
        <Button type="button" variant="outline" onClick={() => append("sin(")}>sin</Button>
        <Button type="button" variant="outline" onClick={() => append("cos(")}>cos</Button>
        <Button type="button" variant="outline" onClick={() => append("tan(")}>tan</Button>
        <Button type="button" variant="outline" onClick={() => append("(")}>(</Button>
        <Button type="button" variant="outline" onClick={() => append(")")}> ) </Button>
        <Button type="button" variant="outline" onClick={backspace}>Back</Button>
        <Button type="button" className="col-span-2" onClick={calculate}>=</Button>
        <Button type="button" variant="ghost" onClick={() => setDisplay("0")}>C</Button>
      </div>
      <CopyButton value={display} label="Copy result" />
    </div>
  );
}

type MathToken = { type: "number"; value: number } | { type: "operator" | "paren" | "function"; value: string };

function evaluateMathExpression(expression: string) {
  const tokens = tokenizeMath(expression);
  let index = 0;

  function peek() {
    return tokens[index];
  }

  function consume(value?: string) {
    const token = tokens[index];
    if (!token || (value && token.value !== value)) throw new Error("Invalid expression");
    index += 1;
    return token;
  }

  function parseExpression(): number {
    let value = parseTerm();
    while (peek()?.value === "+" || peek()?.value === "-") {
      const operator = consume().value;
      const right = parseTerm();
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  }

  function parseTerm(): number {
    let value = parsePower();
    while (peek()?.value === "*" || peek()?.value === "/") {
      const operator = consume().value;
      const right = parsePower();
      value = operator === "*" ? value * right : value / right;
    }
    return value;
  }

  function parsePower(): number {
    const value = parseUnary();
    if (peek()?.value === "^") {
      consume("^");
      return value ** parsePower();
    }
    return value;
  }

  function parseUnary(): number {
    if (peek()?.value === "+") {
      consume("+");
      return parseUnary();
    }
    if (peek()?.value === "-") {
      consume("-");
      return -parseUnary();
    }
    return parsePrimary();
  }

  function parsePrimary(): number {
    const token = peek();
    if (!token) throw new Error("Unexpected end");
    if (token.type === "number") {
      consume();
      return token.value;
    }
    if (token.type === "function") {
      const fn = consume().value;
      consume("(");
      const value = parseExpression();
      consume(")");
      if (fn === "sqrt") return Math.sqrt(value);
      if (fn === "sin") return Math.sin(value);
      if (fn === "cos") return Math.cos(value);
      if (fn === "tan") return Math.tan(value);
    }
    if (token.value === "(") {
      consume("(");
      const value = parseExpression();
      consume(")");
      return value;
    }
    throw new Error("Invalid expression");
  }

  const result = parseExpression();
  if (index !== tokens.length) throw new Error("Invalid trailing input");
  return result;
}

function tokenizeMath(expression: string): MathToken[] {
  const tokens: MathToken[] = [];
  let index = 0;
  while (index < expression.length) {
    const char = expression[index];
    if (/\s/.test(char)) {
      index += 1;
      continue;
    }
    const number = expression.slice(index).match(/^\d*\.?\d+(?:e[+-]?\d+)?/i);
    if (number) {
      tokens.push({ type: "number", value: Number(number[0]) });
      index += number[0].length;
      continue;
    }
    const fn = expression.slice(index).match(/^(sqrt|sin|cos|tan)/);
    if (fn) {
      tokens.push({ type: "function", value: fn[0] });
      index += fn[0].length;
      continue;
    }
    if ("+-*/^".includes(char)) {
      tokens.push({ type: "operator", value: char });
      index += 1;
      continue;
    }
    if ("()".includes(char)) {
      tokens.push({ type: "paren", value: char });
      index += 1;
      continue;
    }
    throw new Error("Invalid character");
  }
  return tokens;
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="number" value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="focus-ring h-12 rounded-2xl border border-input bg-background/60 px-4 text-sm">
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}

function convertUnit(category: "length" | "weight" | "temperature" | "time", value: number, from: string, to: string) {
  if (category === "temperature") {
    const celsius = from === "Celsius" ? value : from === "Fahrenheit" ? (value - 32) * 5 / 9 : value - 273.15;
    return to === "Celsius" ? celsius : to === "Fahrenheit" ? celsius * 9 / 5 + 32 : celsius + 273.15;
  }
  const group = unitGroups[category];
  return (value * group[from as keyof typeof group]) / group[to as keyof typeof group];
}

function formatRemaining(ms: number) {
  if (ms <= 0) return "Due now";
  const minutes = Math.floor(ms / 60000);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const mins = minutes % 60;
  return `${days}d ${hours}h ${mins}m`;
}

function formatClock(seconds: number) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}
