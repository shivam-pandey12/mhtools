"use client";

import { useEffect, useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/copy-button";
import { Button } from "@/components/ui/button";

const truthPrompts = {
  soft: ["What is one small goal you have this week?", "What song always improves your mood?", "What is your favorite comfort snack?"],
  funny: ["What is the funniest typo you have made?", "What silly habit do you secretly enjoy?", "What would your superhero name be?"],
  friends: ["Which friend gives the best advice?", "What is a favorite memory with your friends?", "Who is most likely to plan a trip?"],
  "family-safe": ["What family tradition do you like?", "What is your favorite home-cooked meal?", "What chore would you happily skip?"]
};

const darePrompts = {
  soft: ["Compliment someone in the room.", "Do your best movie trailer voice.", "Draw a star with your non-dominant hand."],
  funny: ["Speak like a news anchor for one round.", "Make a funny face for five seconds.", "Invent a dance move name."],
  friends: ["Give a friend a kind shoutout.", "Describe a friend using three nice words.", "Tell a harmless inside joke."],
  "family-safe": ["Act like a robot for ten seconds.", "Hum a tune for others to guess.", "Balance a book on your head for five seconds."]
};

const wouldPrompts = {
  funny: ["Would you rather have shoes that squeak or a hat that sings?", "Would you rather only whisper or only sing for a day?"],
  school: ["Would you rather have extra art class or extra sports class?", "Would you rather do a group project or solo project?"],
  friends: ["Would you rather plan a picnic or a movie night?", "Would you rather share snacks or share playlists?"],
  imagination: ["Would you rather visit the moon or an underwater city?", "Would you rather talk to plants or understand birds?"]
};

const charades = {
  movies: ["A superhero landing", "A detective thinking", "A singer on stage"],
  objects: ["Umbrella", "Backpack", "Remote control", "Water bottle"],
  animals: ["Elephant", "Penguin", "Cat stretching", "Rabbit hopping"],
  actions: ["Brushing teeth", "Flying a kite", "Making tea", "Playing cricket"],
  mixed: ["Robot dance", "Lost tourist", "Magic wand", "Slow-motion runner"]
};

const rapidFire = {
  friends: ["Who is always early?", "Who tells the best stories?", "Who would survive a camping trip?"],
  school: ["Favorite subject?", "Best lunchbox snack?", "Pen or pencil?"],
  fun: ["Tea or juice?", "Mountains or beach?", "Comedy or mystery?"],
  icebreaker: ["One hobby?", "Favorite color?", "Morning or night?"]
};

export function TruthOrDareGeneratorTool() {
  const [category, setCategory] = useState<keyof typeof truthPrompts>("soft");
  const [prompt, setPrompt] = useState("");

  function generate(type: "truth" | "dare" | "random") {
    const finalType = type === "random" ? (Math.random() > 0.5 ? "truth" : "dare") : type;
    const bank = finalType === "truth" ? truthPrompts[category] : darePrompts[category];
    setPrompt(`${finalType.toUpperCase()}: ${pick(bank)}`);
  }

  return <PromptTool category={category} setCategory={(value) => setCategory(value as keyof typeof truthPrompts)} categories={Object.keys(truthPrompts)} prompt={prompt} actions={[
    ["Truth", () => generate("truth")],
    ["Dare", () => generate("dare")],
    ["Random", () => generate("random")]
  ]} />;
}

export function WouldYouRatherGeneratorTool() {
  const [category, setCategory] = useState<keyof typeof wouldPrompts>("funny");
  const [prompt, setPrompt] = useState("");
  return <PromptTool category={category} setCategory={(value) => setCategory(value as keyof typeof wouldPrompts)} categories={Object.keys(wouldPrompts)} prompt={prompt} actions={[["Next question", () => setPrompt(pick(wouldPrompts[category]))]]} />;
}

export function DumbCharadesGeneratorTool() {
  const [category, setCategory] = useState<keyof typeof charades>("mixed");
  const [prompt, setPrompt] = useState("");
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (seconds === 0) setRunning(false);
  }, [seconds]);

  return (
    <div className="grid gap-6">
      <PromptTool category={category} setCategory={(value) => setCategory(value as keyof typeof charades)} categories={Object.keys(charades)} prompt={prompt} actions={[["Generate prompt", () => setPrompt(pick(charades[category]))]]} />
      <div className="rounded-3xl border border-border/70 bg-background/50 p-5 text-center">
        <p className="text-4xl font-bold">{seconds}s</p>
        <div className="mt-4 flex justify-center gap-2">
          <Button type="button" onClick={() => setRunning((value) => !value)}>{running ? "Pause" : "Start timer"}</Button>
          <Button type="button" variant="outline" onClick={() => { setSeconds(60); setRunning(false); }}>Reset</Button>
        </div>
      </div>
    </div>
  );
}

export function RapidFireQuestionGeneratorTool() {
  const [category, setCategory] = useState<keyof typeof rapidFire>("icebreaker");
  const [count, setCount] = useState(5);
  const [questions, setQuestions] = useState<string[]>([]);
  const output = useMemo(() => questions.map((question, index) => `${index + 1}. ${question}`).join("\n"), [questions]);

  function generate() {
    const bank = rapidFire[category];
    const shuffled = shuffle(bank);
    setQuestions(Array.from({ length: count }, (_, index) => shuffled[index % shuffled.length]));
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-2">
        {Object.keys(rapidFire).map((item) => (
          <Button key={item} type="button" variant={category === item ? "default" : "outline"} onClick={() => setCategory(item as keyof typeof rapidFire)}>{item}</Button>
        ))}
        {[5, 10].map((item) => (
          <Button key={item} type="button" variant={count === item ? "secondary" : "ghost"} onClick={() => setCount(item)}>{item} questions</Button>
        ))}
      </div>
      <Button type="button" onClick={generate}>Generate questions</Button>
      <div className="grid gap-2">
        {questions.map((question, index) => (
          <div key={`${question}-${index}`} className="rounded-2xl border border-border/70 bg-background/50 p-4 text-sm">{question}</div>
        ))}
      </div>
      <CopyButton value={output} label="Copy all" />
    </div>
  );
}

function PromptTool({
  category,
  setCategory,
  categories,
  prompt,
  actions
}: {
  category: string;
  setCategory: (value: string) => void;
  categories: string[];
  prompt: string;
  actions: Array<[string, () => void]>;
}) {
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <Button key={item} type="button" variant={category === item ? "default" : "outline"} onClick={() => setCategory(item)}>{item}</Button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {actions.map(([label, action]) => (
          <Button key={label} type="button" onClick={action}>{label}</Button>
        ))}
      </div>
      <div className="rounded-3xl border border-border/70 bg-background/50 p-6 text-center text-2xl font-bold">
        {prompt || "Generate a safe prompt"}
      </div>
      <CopyButton value={prompt} label="Copy prompt" />
    </div>
  );
}

function pick(items: string[]) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items: string[]) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  return next;
}
