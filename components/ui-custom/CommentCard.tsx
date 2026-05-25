import { MessageCircle, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BadgePill } from "@/components/ui-custom/BadgePill";
import type { Comment } from "@/lib/types";
import { formatRelativeDate } from "@/lib/utils";

interface CommentCardProps {
  comment: Comment;
  isReply?: boolean;
}

export function CommentCard({ comment, isReply = false }: CommentCardProps) {
  return (
    <article className={isReply ? "ml-8 border-l border-border pl-4" : ""}>
      <div className="flex gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-blue text-xs font-bold text-primary">
          {comment.author.avatarLabel}
        </div>
        <div className="min-w-0 flex-1 rounded-2xl border border-border bg-white p-4">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold text-gray-950">{comment.author.name}</p>
            <BadgePill tone="green">{comment.author.status}</BadgePill>
            <span className="text-xs text-gray-400">{formatRelativeDate(comment.createdAt)}</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-gray-700">{comment.content}</p>
          <div className="mt-3 flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <ThumbsUp className="h-4 w-4" aria-hidden="true" />
              {comment.helpfulCount}
            </Button>
            <Button variant="ghost" size="sm">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Reply
            </Button>
          </div>
        </div>
      </div>
      {comment.replies?.length ? (
        <div className="mt-3 space-y-3">
          {comment.replies.map((reply) => (
            <CommentCard key={reply.id} comment={reply} isReply />
          ))}
        </div>
      ) : null}
    </article>
  );
}
