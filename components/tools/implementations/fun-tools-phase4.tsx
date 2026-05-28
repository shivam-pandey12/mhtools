"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CopyButton } from "@/components/tools/copy-button";
import { ClearButton } from "@/components/tools/clear-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Player = {
  id: string;
  name: string;
  score: number;
};

const scoreboardKey = "mh-tools:scoreboard:v1";
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const themes = ["friendship", "school days", "travel", "food", "celebration", "rain", "dreams", "teamwork"];

function id() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function pick<T>(items: T[]) {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return items[values[0] % items.length];
}

export function AntakshariPromptGeneratorTool() {
  const [mode, setMode] = useState("song starting letter");
  const [prompt, setPrompt] = useState("Sing or name something starting with M.");
  const [seconds, setSeconds] = useState(30);
  const [remaining, setRemaining] = useState(30);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          toast.success("Time is up");
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  function generate() {
    const letter = pick(letters);
    const theme = pick(themes);
    const next =
      mode === "word ending letter"
        ? `Say a word ending with ${letter}.`
        : mode === "movie/song theme"
          ? `Name a song, movie, or safe prompt connected to "${theme}".`
          : `Sing or name something starting with ${letter}.`;
    setPrompt(next);
    setRemaining(seconds);
    setRunning(false);
  }

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-muted-foreground">
        This tool generates prompts, letters, and themes only. It does not provide copyrighted lyrics.
      </div>
      <div className="grid gap-4 rounded-3xl border border-border/70 bg-background/45 p-4 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Challenge mode</span>
          <select
            value={mode}
            onChange={(event) => setMode(event.target.value)}
            className="h-11 rounded-full border border-input bg-background px-4 text-sm font-semibold outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="song starting letter">Song starting letter</option>
            <option value="word ending letter">Word ending letter</option>
            <option value="movie/song theme">Movie/song theme</option>
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Timer seconds</span>
          <Input type="number" min={10} max={180} value={seconds} onChange={(event) => {
            const value = Number(event.target.value);
            setSeconds(value);
            setRemaining(value);
          }} />
        </label>
      </div>
      <div className="rounded-3xl border border-border/70 bg-background/50 p-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Prompt</p>
        <p className="mt-3 text-2xl font-bold">{prompt}</p>
        <p className="mt-4 text-lg font-semibold text-primary">{remaining}s</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={generate}>
          Next prompt
        </Button>
        <Button type="button" variant="outline" onClick={() => setRunning((value) => !value)}>
          {running ? "Pause timer" : "Start timer"}
        </Button>
        <CopyButton value={prompt} label="Copy prompt" />
      </div>
    </div>
  );
}

export function ScoreboardTool() {
  const [players, setPlayers] = useState<Player[]>([
    { id: id(), name: "Team A", score: 0 },
    { id: id(), name: "Team B", score: 0 }
  ]);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(scoreboardKey) ?? "null") as Player[] | null;
      if (Array.isArray(stored) && stored.length) setPlayers(stored.slice(0, 40));
    } catch {
      localStorage.removeItem(scoreboardKey);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(scoreboardKey, JSON.stringify(players.slice(0, 40)));
  }, [players]);

  function addPlayer() {
    const name = newName.trim();
    if (!name) {
      setError("Enter a player or team name.");
      return;
    }
    if (players.length >= 40) {
      setError("Keep the scoreboard under 40 players or teams.");
      return;
    }
    setPlayers((current) => [...current, { id: id(), name, score: 0 }]);
    setNewName("");
    setError("");
  }

  function updatePlayer(playerId: string, patch: Partial<Player>) {
    setPlayers((current) => current.map((player) => (player.id === playerId ? { ...player, ...patch } : player)));
  }

  function resetScores() {
    setPlayers((current) => current.map((player) => ({ ...player, score: 0 })));
  }

  function clearAll() {
    setPlayers([]);
    localStorage.removeItem(scoreboardKey);
  }

  const sorted = [...players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  const copyValue = sorted.map((player, index) => `${index + 1}. ${player.name}: ${player.score}`).join("\n");

  return (
    <div className="grid gap-6">
      <div className="grid gap-3 rounded-3xl border border-border/70 bg-background/45 p-4 sm:grid-cols-[1fr_auto]">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Player or team name</span>
          <Input value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="Add a team" />
        </label>
        <Button type="button" className="self-end" onClick={addPlayer}>
          Add
        </Button>
      </div>
      {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{error}</p> : null}
      <div className="grid gap-3">
        {sorted.length ? (
          sorted.map((player) => (
            <div key={player.id} className="grid gap-3 rounded-3xl border border-border/70 bg-background/45 p-4 md:grid-cols-[1fr_auto]">
              <Input value={player.name} onChange={(event) => updatePlayer(player.id, { name: event.target.value })} aria-label={`Rename ${player.name}`} />
              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => updatePlayer(player.id, { score: player.score - 1 })}>
                  -1
                </Button>
                <span className="min-w-14 rounded-2xl bg-primary/10 px-4 py-2 text-center font-bold">{player.score}</span>
                <Button type="button" variant="outline" size="sm" onClick={() => updatePlayer(player.id, { score: player.score + 1 })}>
                  +1
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setPlayers((current) => current.filter((item) => item.id !== player.id))}>
                  Delete
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-3xl border border-border/70 bg-background/45 p-6 text-center text-sm text-muted-foreground">
            Add a player or team to start scoring.
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton value={copyValue} label="Copy scoreboard" />
        <Button type="button" variant="outline" onClick={resetScores} disabled={!players.length}>
          Reset scores
        </Button>
        <ClearButton onClick={clearAll} label="Clear all" />
      </div>
    </div>
  );
}

export function TimerBattleTool() {
  const [players, setPlayers] = useState(["Player 1", "Player 2"]);
  const [newName, setNewName] = useState("");
  const [duration, setDuration] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [activeIndex, setActiveIndex] = useState(0);
  const [round, setRound] = useState(1);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  function addPlayer() {
    const name = newName.trim();
    if (!name) {
      setError("Enter a player or team name.");
      return;
    }
    if (players.length >= 20) {
      setError("Keep timer battles under 20 players.");
      return;
    }
    setPlayers((current) => [...current, name]);
    setNewName("");
    setError("");
  }

  function nextTurn() {
    if (!players.length) {
      setError("Add at least one player.");
      return;
    }
    setActiveIndex((index) => {
      const next = (index + 1) % players.length;
      if (next === 0) setRound((value) => value + 1);
      return next;
    });
    setRemaining(duration);
    setRunning(false);
  }

  function reset() {
    setRemaining(duration);
    setActiveIndex(0);
    setRound(1);
    setRunning(false);
    setError("");
  }

  const progress = duration > 0 ? Math.max(0, Math.min(100, (remaining / duration) * 100)) : 0;

  return (
    <div className="grid gap-6">
      <div className="grid gap-3 rounded-3xl border border-border/70 bg-background/45 p-4 md:grid-cols-[1fr_auto_auto]">
        <label className="grid gap-2">
          <span className="text-sm font-semibold">New player/team</span>
          <Input value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="Team name" />
        </label>
        <Button type="button" className="self-end" onClick={addPlayer}>
          Add
        </Button>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Turn duration</span>
          <Input type="number" min={5} max={600} value={duration} onChange={(event) => {
            const value = Number(event.target.value);
            setDuration(value);
            setRemaining(value);
          }} />
        </label>
      </div>
      {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-200">{error}</p> : null}
      <div className="rounded-3xl border border-border/70 bg-background/50 p-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Active player</p>
        <h3 className="mt-3 text-3xl font-bold">{players[activeIndex] ?? "No player"}</h3>
        <p className="mt-2 text-sm font-semibold text-primary">Round {round}</p>
        <p className="mt-5 text-5xl font-bold">{remaining}s</p>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={() => setRunning((value) => !value)} disabled={!players.length || remaining <= 0}>
          {running ? "Pause" : "Start"}
        </Button>
        <Button type="button" variant="outline" onClick={nextTurn}>
          Next turn
        </Button>
        <ClearButton onClick={reset} label="Reset" />
      </div>
      <div className="grid gap-2">
        <Label>Players</Label>
        <div className="flex flex-wrap gap-2">
          {players.map((player, index) => (
            <button
              key={`${player}-${index}`}
              type="button"
              className={`rounded-full border px-3 py-2 text-sm font-semibold ${index === activeIndex ? "border-primary bg-primary/10" : "border-border bg-background/50"}`}
              onClick={() => {
                setActiveIndex(index);
                setRemaining(duration);
                setRunning(false);
              }}
            >
              {player}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
