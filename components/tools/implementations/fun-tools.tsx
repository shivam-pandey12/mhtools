"use client";

import { motion } from "framer-motion";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const defaultOptions = ["Movie", "Snacks", "Quiz", "Music", "Challenge", "Break"];
const wheelColors = ["#c89536", "#d7b56d", "#345d8a", "#7b6a43", "#b56b57", "#4f7b6f", "#a9874a", "#24364b"];

export function SpinTheWheelTool() {
  const [options, setOptions] = useState(defaultOptions);
  const [newOption, setNewOption] = useState("");
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState("");
  const [spinning, setSpinning] = useState(false);

  const wheelBackground = useMemo(() => {
    const active = options.length ? options : ["MH Tools"];
    const step = 100 / active.length;
    return `conic-gradient(${active
      .map((_, index) => {
        const color = wheelColors[index % wheelColors.length];
        return `${color} ${index * step}% ${(index + 1) * step}%`;
      })
      .join(", ")})`;
  }, [options]);

  function addOption() {
    const cleaned = newOption.trim();
    if (!cleaned) return;
    setOptions((current) => [...current, cleaned].slice(0, 16));
    setNewOption("");
  }

  function spin() {
    if (options.length < 2 || spinning) return;
    const index = Math.floor(Math.random() * options.length);
    setWinner("");
    setSpinning(true);
    setRotation((current) => current + 1440 + index * (360 / options.length) + Math.random() * 90);
    window.setTimeout(() => {
      setWinner(options[index]);
      setSpinning(false);
      toast.success(`${options[index]} wins`);
    }, 1800);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-5">
        <div className="grid gap-2">
          <Label htmlFor="wheel-option">Add option</Label>
          <div className="flex gap-2">
            <Input
              id="wheel-option"
              value={newOption}
              onChange={(event) => setNewOption(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") addOption();
              }}
              placeholder="Add a choice..."
            />
            <Button type="button" size="icon" aria-label="Add option" onClick={addOption}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {options.map((option) => (
            <div key={option} className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background/50 p-3">
              <span className="truncate text-sm font-semibold">{option}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remove ${option}`}
                onClick={() => setOptions((current) => current.filter((item) => item !== option))}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={spin} disabled={spinning || options.length < 2}>
            Spin
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setOptions(defaultOptions);
              setWinner("");
              setRotation(0);
            }}
          >
            <RotateCcw className="h-4 w-4" />
            Reset options
          </Button>
        </div>
      </div>

      <div className="grid place-items-center gap-5">
        <div className="relative aspect-square w-full max-w-[20rem]">
          <div className="absolute left-1/2 top-0 z-10 h-0 w-0 -translate-x-1/2 border-l-[12px] border-r-[12px] border-t-[24px] border-l-transparent border-r-transparent border-t-foreground" />
          <motion.div
            className="h-full w-full rounded-full border-[10px] border-card shadow-royale"
            style={{ background: wheelBackground }}
            animate={{ rotate: rotation }}
            transition={{ duration: 1.8, ease: [0.17, 0.67, 0.2, 1] }}
          />
          <div className="absolute inset-[38%] rounded-full border border-primary/40 bg-card shadow-lg" />
        </div>
        <div className="min-h-20 w-full rounded-3xl border border-border/70 bg-background/50 p-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Winner</p>
          <p className="mt-2 text-2xl font-bold">{winner || "Spin to choose"}</p>
        </div>
      </div>
    </div>
  );
}
