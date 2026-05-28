"use client";

import { useMemo, useState } from "react";
import { ClearButton } from "@/components/tools/clear-button";
import { CopyButton } from "@/components/tools/copy-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function RandomTeamMakerTool() {
  const [names, setNames] = useState("Aarav\nDiya\nKabir\nMira\nRohan\nSana\nVihaan\nZoya");
  const [mode, setMode] = useState<"teams" | "size">("teams");
  const [value, setValue] = useState(2);
  const [teams, setTeams] = useState<string[][]>([]);

  const output = useMemo(
    () => teams.map((team, index) => `Team ${index + 1}: ${team.join(", ")}`).join("\n"),
    [teams]
  );

  function generate() {
    const cleaned = names
      .split(/\r?\n/)
      .map((name) => name.trim())
      .filter(Boolean);
    const shuffled = [...cleaned].sort(() => Math.random() - 0.5);
    const safeValue = Math.max(1, Math.floor(value));
    const teamCount = mode === "teams" ? Math.min(safeValue, shuffled.length || 1) : Math.ceil(shuffled.length / safeValue);
    const next = Array.from({ length: Math.max(1, teamCount) }, () => [] as string[]);
    shuffled.forEach((name, index) => {
      next[index % next.length].push(name);
    });
    setTeams(next);
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="team-names">Names, one per line</Label>
        <Textarea id="team-names" value={names} onChange={(event) => setNames(event.target.value)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="team-mode">Mode</Label>
          <select id="team-mode" value={mode} onChange={(event) => setMode(event.target.value as "teams" | "size")} className="focus-ring h-12 rounded-2xl border border-input bg-background/60 px-4 text-sm">
            <option value="teams">Number of teams</option>
            <option value="size">Team size</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="team-value">{mode === "teams" ? "Teams" : "People per team"}</Label>
          <Input id="team-value" type="number" min={1} max={50} value={value} onChange={(event) => setValue(Number(event.target.value))} />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate}>Generate teams</Button>
        <Button type="button" variant="outline" onClick={generate}>Shuffle</Button>
        <CopyButton value={output} label="Copy teams" />
        <ClearButton onClick={() => setTeams([])} label="Reset" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {teams.map((team, index) => (
          <div key={`team-${index}`} className="rounded-3xl border border-border/70 bg-background/50 p-4">
            <p className="font-bold">Team {index + 1}</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{team.join(", ") || "Empty"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
