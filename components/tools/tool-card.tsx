"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ToolIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import type { ToolDefinition } from "@/lib/tools/types";
import { FavoriteButton } from "./favorite-button";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  return (
    <motion.article layout whileHover={{ y: -5 }} transition={{ duration: 0.2 }} className="group relative h-full rounded-3xl">
      <div className="absolute right-4 top-4 z-10">
        <FavoriteButton slug={tool.slug} compact />
      </div>
      <Link
        href={`/tools/${tool.slug}`}
        className="royale-panel flex h-full flex-col rounded-3xl p-5 transition hover:border-primary/40"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </span>
          <div className="mr-12 flex flex-col items-end gap-2">
            <Badge variant={tool.difficulty === "Easy" ? "default" : "cool"}>{tool.difficulty}</Badge>
          </div>
        </div>
        <div className="mt-5 flex-1">
          <div className="flex flex-wrap gap-2">
            {tool.isNew ? <Badge variant="cool">New</Badge> : null}
            {tool.isPopular ? <Badge variant="outline">Popular</Badge> : null}
          </div>
          <h3 className="mt-3 text-lg font-bold tracking-normal">{tool.name}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{tool.shortDescription}</p>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-muted-foreground">{tool.category}</span>
          <span className="flex items-center gap-2 text-sm font-semibold text-primary">
            Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
