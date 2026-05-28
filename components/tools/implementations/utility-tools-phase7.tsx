"use client";

import { useMemo, useState } from "react";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { ToolResultCard } from "@/components/tools/tool-result-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function NumberField({ label, value, onChange, min = 0, step = 0.01 }: { label: string; value: number; onChange: (value: number) => void; min?: number; step?: number }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <Input type="number" min={min} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

export function PercentageChangeCalculatorTool() {
  const [oldValue, setOldValue] = useState(100);
  const [newValue, setNewValue] = useState(125);
  const valid = oldValue !== 0 && Number.isFinite(oldValue) && Number.isFinite(newValue);
  const change = valid ? ((newValue - oldValue) / Math.abs(oldValue)) * 100 : 0;
  const result = valid ? `${change >= 0 ? "Increase" : "Decrease"}: ${Math.abs(change).toFixed(2)}%\nOld value: ${oldValue}\nNew value: ${newValue}` : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        <NumberField label="Old value" value={oldValue} onChange={setOldValue} />
        <NumberField label="New value" value={newValue} onChange={setNewValue} />
      </div>
      {!valid ? <ErrorText message="Old value cannot be zero." /> : null}
      <ToolResultCard label="Percentage change" value={valid ? `${change.toFixed(2)}%` : "-"} />
      <CopyButton value={result} label="Copy result" />
    </div>
  );
}

export function DiscountCalculatorTool() {
  const [price, setPrice] = useState(1999);
  const [discount, setDiscount] = useState(20);
  const [tax, setTax] = useState(0);
  const savings = price * (discount / 100);
  const discounted = price - savings;
  const final = discounted + discounted * (tax / 100);
  const valid = price >= 0 && discount >= 0 && discount <= 100 && tax >= 0;
  const output = valid ? `Original price: ${price.toFixed(2)}\nDiscount: ${discount}%\nSavings: ${savings.toFixed(2)}\nFinal price: ${final.toFixed(2)}` : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <NumberField label="Original price" value={price} onChange={setPrice} />
        <NumberField label="Discount %" value={discount} onChange={setDiscount} />
        <NumberField label="Tax after discount % optional" value={tax} onChange={setTax} />
      </div>
      {!valid ? <ErrorText message="Use a price above zero and a discount from 0 to 100." /> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Savings" value={valid ? savings.toFixed(2) : "-"} />
        <ToolResultCard label="Discounted price" value={valid ? discounted.toFixed(2) : "-"} />
        <ToolResultCard label="Final price" value={valid ? final.toFixed(2) : "-"} />
      </div>
      <CopyButton value={output} label="Copy result" />
    </div>
  );
}

export function GstCalculatorTool() {
  const [amount, setAmount] = useState(1000);
  const [gst, setGst] = useState(18);
  const [mode, setMode] = useState<"add" | "remove">("add");
  const error = !Number.isFinite(amount) || !Number.isFinite(gst)
    ? "Enter valid amount and GST numbers."
    : amount < 0
      ? "Amount cannot be negative."
      : gst < 0
        ? "GST percentage cannot be negative."
        : mode === "remove" && gst >= 1000
          ? "Use a realistic GST percentage for remove GST mode."
          : "";
  const valid = !error;
  const tax = valid ? (mode === "add" ? amount * (gst / 100) : amount - amount / (1 + gst / 100)) : 0;
  const base = mode === "add" ? amount : amount - tax;
  const final = mode === "add" ? amount + tax : amount;
  const output = valid ? `Mode: ${mode === "add" ? "Add GST" : "Remove GST"}\nBase amount: ${base.toFixed(2)}\nGST amount: ${tax.toFixed(2)}\nFinal amount: ${final.toFixed(2)}` : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <NumberField label="Amount" value={amount} onChange={setAmount} />
        <NumberField label="GST %" value={gst} onChange={setGst} />
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Mode</span>
          <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={mode} onChange={(event) => setMode(event.target.value as "add" | "remove")}>
            <option value="add">Add GST</option>
            <option value="remove">Remove GST</option>
          </select>
        </label>
      </div>
      {error ? <ErrorText message={error} /> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Base amount" value={valid ? base.toFixed(2) : "-"} />
        <ToolResultCard label="GST amount" value={valid ? tax.toFixed(2) : "-"} />
        <ToolResultCard label="Final amount" value={valid ? final.toFixed(2) : "-"} />
      </div>
      <CopyButton value={output} label="Copy result" />
    </div>
  );
}

export function EmiCalculatorTool() {
  const [loan, setLoan] = useState(500000);
  const [rate, setRate] = useState(9);
  const [tenure, setTenure] = useState(5);
  const [unit, setUnit] = useState<"years" | "months">("years");
  const months = unit === "years" ? tenure * 12 : tenure;
  const monthlyRate = rate / 12 / 100;
  const error = ![loan, rate, tenure].every(Number.isFinite)
    ? "Enter valid loan, rate, and tenure numbers."
    : loan <= 0
      ? "Loan amount must be greater than zero."
      : rate < 0
        ? "Interest rate cannot be negative."
        : months <= 0
          ? "Tenure must be greater than zero."
          : "";
  const valid = !error;
  const emi = valid
    ? monthlyRate === 0
      ? loan / months
      : (loan * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1)
    : 0;
  const totalPayment = emi * months;
  const interest = totalPayment - loan;
  const output = valid ? `Estimated EMI: ${emi.toFixed(2)}\nTotal interest: ${interest.toFixed(2)}\nTotal payment: ${totalPayment.toFixed(2)}` : "";

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-6">
        Estimate only, not financial advice. Confirm final EMI with your lender.
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <NumberField label="Loan amount" value={loan} onChange={setLoan} />
        <NumberField label="Annual interest %" value={rate} onChange={setRate} />
        <NumberField label="Tenure" value={tenure} onChange={setTenure} />
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Tenure unit</span>
          <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={unit} onChange={(event) => setUnit(event.target.value as "years" | "months")}>
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </label>
      </div>
      {error ? <ErrorText message={error} /> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <ToolResultCard label="Monthly EMI" value={valid ? emi.toFixed(2) : "-"} />
        <ToolResultCard label="Total interest" value={valid ? interest.toFixed(2) : "-"} />
        <ToolResultCard label="Total payment" value={valid ? totalPayment.toFixed(2) : "-"} />
      </div>
      <CopyButton value={output} label="Copy estimate" />
    </div>
  );
}

const zones = [
  ["IST", "Asia/Kolkata"],
  ["UTC", "UTC"],
  ["New York", "America/New_York"],
  ["London", "Europe/London"],
  ["Dubai", "Asia/Dubai"],
  ["Singapore", "Asia/Singapore"],
  ["Tokyo", "Asia/Tokyo"],
  ["Sydney", "Australia/Sydney"]
] as const;

export function TimeZoneConverterTool() {
  const [dateTime, setDateTime] = useState("2026-05-26T12:00");
  const [fromZone, setFromZone] = useState("Asia/Kolkata");
  const [toZone, setToZone] = useState("UTC");
  const conversion = useMemo(() => {
    if (!dateTime) return { result: "", error: "Choose a date and time to convert." };
    const date = zonedLocalTimeToDate(dateTime, fromZone);
    if (!date || Number.isNaN(date.getTime())) return { result: "", error: "Enter a valid date and time." };
    try {
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: toZone,
        dateStyle: "medium",
        timeStyle: "short"
      });
      return { result: formatter.format(date), error: "" };
    } catch {
      return { result: "", error: "This browser could not format the selected time zone." };
    }
  }, [dateTime, fromZone, toZone]);
  const { result, error } = conversion;
  const output = result ? `Input: ${dateTime}\nFrom: ${fromZone}\nTo: ${toZone}\nConverted: ${result}` : "";

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Date and time</span>
          <Input type="datetime-local" value={dateTime} onChange={(event) => setDateTime(event.target.value)} />
        </label>
        <ZoneSelect label="From zone" value={fromZone} onChange={setFromZone} />
        <ZoneSelect label="To zone" value={toZone} onChange={setToZone} />
      </div>
      {error ? <ErrorText message={error} /> : null}
      <ToolResultCard label="Converted time" value={result || "-"} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={() => { setFromZone(toZone); setToZone(fromZone); }}>Swap zones</Button>
        <CopyButton value={output} label="Copy result" />
      </div>
      <p className="text-sm leading-6 text-muted-foreground">Conversion uses browser Intl time zone data and treats the selected input as local time in the source zone.</p>
    </div>
  );
}

export function RandomNumberGeneratorTool() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [quantity, setQuantity] = useState(5);
  const [duplicates, setDuplicates] = useState(true);
  const [numbers, setNumbers] = useState<number[]>([]);
  const valid = min <= max && quantity > 0 && quantity <= 200 && (duplicates || quantity <= max - min + 1);

  function randomInt(minimum: number, maximum: number) {
    const range = maximum - minimum + 1;
    const values = new Uint32Array(1);
    crypto.getRandomValues(values);
    return minimum + (values[0] % range);
  }

  function generate() {
    if (!valid) return;
    const result: number[] = [];
    const used = new Set<number>();
    while (result.length < quantity) {
      const value = randomInt(Math.round(min), Math.round(max));
      if (!duplicates && used.has(value)) continue;
      used.add(value);
      result.push(value);
    }
    setNumbers(result);
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <NumberField label="Minimum" value={min} onChange={setMin} step={1} />
        <NumberField label="Maximum" value={max} onChange={setMax} step={1} />
        <NumberField label="Quantity" value={quantity} onChange={setQuantity} min={1} step={1} />
        <label className="flex items-end gap-2 rounded-2xl border border-border/70 bg-background/50 p-4 text-sm font-semibold">
          <input type="checkbox" checked={duplicates} onChange={(event) => setDuplicates(event.target.checked)} />
          Allow duplicates
        </label>
      </div>
      {!valid ? <ErrorText message="Check the range, quantity, and duplicate settings. Quantity is capped at 200." /> : null}
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate} disabled={!valid}>Generate</Button>
        <CopyButton value={numbers.join(", ")} label="Copy numbers" />
        <ClearButton onClick={() => setNumbers([])} />
      </div>
      <div className="rounded-3xl border border-border/70 bg-background/45 p-5 font-mono text-sm">
        {numbers.length ? numbers.join(", ") : "Generated numbers will appear here."}
      </div>
    </div>
  );
}

function ZoneSelect({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <select className="rounded-2xl border border-input bg-background px-3 py-2 text-sm" value={value} onChange={(event) => onChange(event.target.value)}>
        {zones.map(([name, zone]) => <option key={zone} value={zone}>{name}</option>)}
      </select>
    </label>
  );
}

function ErrorText({ message }: { message: string }) {
  return <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{message}</p>;
}

function zonedLocalTimeToDate(value: string, timeZone: string) {
  const [datePart, timePart = "00:00"] = value.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  if (![year, month, day, hour, minute].every(Number.isFinite)) return null;
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute);
  const offset = getTimeZoneOffset(new Date(utcGuess), timeZone);
  return new Date(utcGuess - offset);
}

function getTimeZoneOffset(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const zonedAsUtc = Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute),
    Number(values.second)
  );
  return zonedAsUtc - date.getTime();
}
