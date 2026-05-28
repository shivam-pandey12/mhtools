"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ToolIcon } from "@/components/icons";
import { featuredTools } from "@/lib/tools/registry";

const cardPositions = [
  { left: "4%", top: "18px", width: "min(78vw,18rem)" },
  { left: "36%", top: "68px", width: "min(78vw,18rem)" },
  { left: "10%", top: "138px", width: "min(78vw,18rem)" },
  { left: "46%", top: "210px", width: "min(78vw,18rem)" },
  { left: "18%", top: "286px", width: "min(78vw,18rem)" },
  { left: "4%", top: "372px", width: "min(78vw,17rem)" },
  { left: "38%", top: "430px", width: "min(78vw,18rem)" },
  { left: "14%", top: "512px", width: "min(78vw,17rem)" }
];

export function FloatingToolCards() {
  const tools = featuredTools.slice(0, cardPositions.length);

  return (
    <div className="relative min-h-[620px] w-full overflow-hidden sm:min-h-[700px] lg:min-h-full">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(184,134,44,0.16),transparent_32%),radial-gradient(circle_at_72%_74%,rgba(88,119,152,0.10),transparent_28%)]" />
      {tools.map((tool, index) => (
        <motion.div
          key={tool.slug}
          className="absolute rounded-3xl border border-primary/20 bg-card/80 p-4 shadow-royale backdrop-blur-xl"
          style={cardPositions[index]}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: [0, -8, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.45, delay: index * 0.08 },
            y: { duration: 5 + index, repeat: Infinity, ease: "easeInOut" },
            scale: { duration: 0.45 }
          }}
        >
          <Link href={`/tools/${tool.slug}`} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ToolIcon name={tool.icon} className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold">{tool.name}</span>
              <span className="mt-1 line-clamp-2 block text-xs leading-5 text-muted-foreground">
                {tool.shortDescription}
              </span>
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
