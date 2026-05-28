"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CopyButton } from "@/components/tools/copy-button";
import { ClearButton } from "@/components/tools/clear-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const dayMs = 24 * 60 * 60 * 1000;

function parseLocalDate(value: string) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function diffParts(from: Date, to: Date) {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();
  if (days < 0) {
    months -= 1;
    const previousMonth = new Date(to.getFullYear(), to.getMonth(), 0);
    days += previousMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export function AgeCalculatorTool() {
  const [birthDate, setBirthDate] = useState("2005-01-01");

  const result = useMemo(() => {
    const birth = parseLocalDate(birthDate);
    if (!birth) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (birth > today) return null;
    const parts = diffParts(birth, today);
    const totalDays = Math.floor((today.getTime() - birth.getTime()) / dayMs);
    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) nextBirthday.setFullYear(today.getFullYear() + 1);
    const daysToBirthday = Math.ceil((nextBirthday.getTime() - today.getTime()) / dayMs);
    return { ...parts, totalDays, totalMonths: parts.years * 12 + parts.months, daysToBirthday };
  }, [birthDate]);

  const copyValue = result
    ? `Age: ${result.years} years, ${result.months} months, ${result.days} days\nTotal months: ${result.totalMonths}\nTotal days: ${result.totalDays}\nNext birthday: ${result.daysToBirthday} days`
    : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="birth-date">Date of birth</Label>
        <Input id="birth-date" type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} />
      </div>
      {!result ? (
        <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">
          Enter a valid past date of birth.
        </p>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Years", result ? String(result.years) : "-"],
          ["Months", result ? String(result.months) : "-"],
          ["Days", result ? String(result.days) : "-"],
          ["Next birthday", result ? `${result.daysToBirthday} days` : "-"]
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-border/60 bg-background/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="mt-2 text-lg font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={copyValue} label="Copy result" />
        <ClearButton onClick={() => setBirthDate("")} label="Reset" />
      </div>
    </div>
  );
}

export function DateDifferenceCalculatorTool() {
  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-12-31");

  const result = useMemo(() => {
    const start = parseLocalDate(startDate);
    const end = parseLocalDate(endDate);
    if (!start || !end) return null;
    const diffDays = Math.abs(Math.round((end.getTime() - start.getTime()) / dayMs));
    return {
      diffDays,
      weeks: diffDays / 7,
      months: diffDays / 30.4375,
      years: diffDays / 365.25
    };
  }, [startDate, endDate]);

  function swap() {
    setStartDate(endDate);
    setEndDate(startDate);
  }

  const copyValue = result
    ? `Difference: ${result.diffDays} days\nWeeks: ${result.weeks.toFixed(2)}\nMonths approx: ${result.months.toFixed(2)}\nYears approx: ${result.years.toFixed(2)}`
    : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 rounded-3xl border border-border/70 bg-background/45 p-4 sm:grid-cols-[1fr_1fr_auto]">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Start date</span>
          <Input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">End date</span>
          <Input type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} />
        </label>
        <Button type="button" variant="outline" className="self-end" onClick={swap}>
          Swap
        </Button>
      </div>
      {!result ? (
        <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">
          Enter valid start and end dates.
        </p>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Days", result ? String(result.diffDays) : "-"],
          ["Weeks", result ? result.weeks.toFixed(2) : "-"],
          ["Months approx", result ? result.months.toFixed(2) : "-"],
          ["Years approx", result ? result.years.toFixed(2) : "-"]
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-border/60 bg-background/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="mt-2 text-lg font-bold">{value}</p>
          </div>
        ))}
      </div>
      <CopyButton value={copyValue} label="Copy result" />
    </div>
  );
}

const passwordSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?"
};

function securePick(characters: string) {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return characters[values[0] % characters.length];
}

function passwordStrength(password: string) {
  let score = 0;
  if (password.length >= 12) score += 1;
  if (password.length >= 18) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  if (score >= 6) return "Strong";
  if (score >= 4) return "Good";
  return "Basic";
}

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(18);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function generate() {
    const safeLength = Math.round(length);
    if (safeLength < 6 || safeLength > 128) {
      setError("Use a password length between 6 and 128.");
      return;
    }
    const selected = [
      includeUppercase ? passwordSets.uppercase : "",
      includeLowercase ? passwordSets.lowercase : "",
      includeNumbers ? passwordSets.numbers : "",
      includeSymbols ? passwordSets.symbols : ""
    ].filter(Boolean);
    if (!selected.length) {
      setError("Choose at least one character type.");
      return;
    }
    let characters = selected.join("");
    if (excludeSimilar) characters = characters.replace(/[O0Il1]/g, "");
    if (!characters.length) {
      setError("The selected options removed all available characters.");
      return;
    }
    let next = "";
    for (let index = 0; index < safeLength; index += 1) next += securePick(characters);
    setPassword(next);
    setError("");
    toast.success("Password generated locally");
  }

  function reset() {
    setPassword("");
    setLength(18);
    setIncludeUppercase(true);
    setIncludeLowercase(true);
    setIncludeNumbers(true);
    setIncludeSymbols(true);
    setExcludeSimilar(true);
    setError("");
  }

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-muted-foreground">
        Passwords are generated locally in your browser with crypto.getRandomValues. MH Tools does not store or send them anywhere.
      </div>
      <div className="grid gap-4 rounded-3xl border border-border/70 bg-background/45 p-4 md:grid-cols-[1fr_1.2fr]">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Password length: {length}</span>
          <input type="range" min={6} max={128} value={length} onChange={(event) => setLength(Number(event.target.value))} />
        </label>
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            ["Uppercase", includeUppercase, setIncludeUppercase],
            ["Lowercase", includeLowercase, setIncludeLowercase],
            ["Numbers", includeNumbers, setIncludeNumbers],
            ["Symbols", includeSymbols, setIncludeSymbols],
            ["Exclude similar characters", excludeSimilar, setExcludeSimilar]
          ].map(([label, checked, setter]) => (
            <label key={String(label)} className="flex items-center gap-2 rounded-2xl border border-border/60 bg-background/50 px-4 py-3 text-sm font-semibold">
              <input type="checkbox" checked={Boolean(checked)} onChange={(event) => (setter as (value: boolean) => void)(event.target.checked)} />
              {String(label)}
            </label>
          ))}
        </div>
      </div>
      {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{error}</p> : null}
      <div className="grid gap-2">
        <Label htmlFor="generated-password">Generated password</Label>
        <Input id="generated-password" value={password} readOnly className="font-mono" placeholder="Click generate password" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate}>
          {password ? "Regenerate" : "Generate password"}
        </Button>
        <CopyButton value={password} label="Copy password" />
        <ClearButton onClick={reset} label="Reset" />
      </div>
      <div className="rounded-2xl border border-border/60 bg-background/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Strength estimate</p>
        <p className="mt-2 text-lg font-bold">{password ? passwordStrength(password) : "-"}</p>
      </div>
    </div>
  );
}
