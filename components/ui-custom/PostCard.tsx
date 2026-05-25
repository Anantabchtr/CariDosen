"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, Flag, MessageCircle, Share2, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import type { Post } from "@/lib/types";
import { cn, formatRelativeDate } from "@/lib/utils";

interface PostCardProps {
  post: Post;
  compact?: boolean;
}

export function PostCard({ post, compact = false }: PostCardProps) {
  const [helpful, setHelpful] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <motion.article
      layout
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className={cn("card-border rounded-2xl bg-white p-4 shadow-sm sm:p-5", compact && "p-4")}
    >
      <div className="flex gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-royal text-sm font-bold text-white">
          {post.author.avatarLabel}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-bold text-gray-950">{post.author.name}</p>
            <BadgePill tone={post.author.verified ? "green" : "gray"}>{post.author.status}</BadgePill>
            {post.isPinned ? <BadgePill tone="gold">Pinned</BadgePill> : null}
          </div>
          <p className="mt-1 text-xs font-medium text-gray-500">
            {post.campus} - {post.faculty} - {formatRelativeDate(post.createdAt)}
          </p>
          <p className="mt-4 whitespace-pre-line text-[15px] leading-7 text-gray-800">{post.content}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-600">
                #{tag}
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-gray-500">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/app/thread/${post.id}`}>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {post.commentsCount}
              </Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setHelpful((value) => !value)}
              aria-pressed={helpful}
              className={cn(helpful && "bg-surface-green text-green-700")}
            >
              <ThumbsUp className="h-4 w-4" aria-hidden="true" />
              {post.helpfulCount + (helpful ? 1 : 0)}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setSaved((value) => !value)}
              aria-pressed={saved}
              className={cn(saved && "bg-surface-blue text-primary")}
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              {post.savedCount + (saved ? 1 : 0)}
            </Button>
            <Button type="button" variant="ghost" size="sm">
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label="Laporkan konten yang mengandung fitnah, doxxing, ujaran kebencian, atau informasi pribadi."
            >
              <Flag className="h-4 w-4" aria-hidden="true" />
              Report
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
