"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type TimerMode = "focus" | "break";

export function PomodoroTimerTool() {
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [mode, setMode] = useState<TimerMode>("focus");
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const totalSeconds = mode === "focus" ? focusMinutes * 60 : breakMinutes * 60;
  const progress = totalSeconds ? Math.round(((totalSeconds - remaining) / totalSeconds) * 100) : 0;
  const display = useMemo(() => {
    const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
    const seconds = Math.floor(remaining % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }, [remaining]);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setRemaining((current) => {
        if (current > 1) return current - 1;
        const nextMode = mode === "focus" ? "break" : "focus";
        setMode(nextMode);
        return (nextMode === "focus" ? focusMinutes : breakMinutes) * 60;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [breakMinutes, focusMinutes, mode, running]);

  function reset(nextMode = mode) {
    setRunning(false);
    setMode(nextMode);
    setRemaining((nextMode === "focus" ? focusMinutes : breakMinutes) * 60);
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="focus-minutes">Focus minutes</Label>
          <Input id="focus-minutes" type="number" min={1} max={120} value={focusMinutes} onChange={(event) => setFocusMinutes(Number(event.target.value))} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="break-minutes">Break minutes</Label>
          <Input id="break-minutes" type="number" min={1} max={60} value={breakMinutes} onChange={(event) => setBreakMinutes(Number(event.target.value))} />
        </div>
      </div>
      <div className="rounded-3xl border border-border/70 bg-background/50 p-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">{mode} session</p>
        <p className="mt-4 text-6xl font-bold">{display}</p>
        <div className="mt-6 h-3 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${Math.min(100, progress)}%` }} />
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button type="button" onClick={() => setRunning((value) => !value)}>{running ? "Pause" : "Start"}</Button>
        <Button type="button" variant="outline" onClick={() => reset()}>Reset</Button>
        <Button type="button" variant="ghost" onClick={() => reset(mode === "focus" ? "break" : "focus")}>Switch mode</Button>
      </div>
    </div>
  );
}
