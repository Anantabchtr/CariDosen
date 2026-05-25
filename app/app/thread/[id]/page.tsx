"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, Send, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CommentCard } from "@/components/ui-custom/CommentCard";
import { EmptyState } from "@/components/ui-custom/EmptyState";
import { PostCard } from "@/components/ui-custom/PostCard";
import { comments, posts } from "@/lib/data";
import type { Comment } from "@/lib/types";

export default function ThreadDetailPage() {
  const params = useParams<{ id: string }>();
  const threadId = params.id;
  const post = posts.find((item) => item.id === threadId);
  const [draft, setDraft] = useState("");
  const [localComments, setLocalComments] = useState<Comment[]>([]);

  const threadComments = useMemo(() => {
    const seeded = comments.filter((comment) => comment.postId === threadId);
    return [...localComments, ...seeded];
  }, [localComments, threadId]);

  if (!post) {
    return (
      <AppShell>
        <EmptyState
          title="Thread tidak ditemukan"
          description="Diskusi ini tidak tersedia atau hanya ada di state lokal sesi lain."
          action={
            <Button asChild>
              <Link href="/app">Kembali ke RuangMahasiswa</Link>
            </Button>
          }
        />
      </AppShell>
    );
  }

  return (
    <AppShell
      rightRail={
        <Card className="p-5">
          <ShieldCheck className="h-6 w-6 text-accent-green" aria-hidden="true" />
          <h2 className="mt-3 font-bold text-gray-950">Microcopy keamanan</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Laporkan konten yang mengandung fitnah, doxxing, ujaran kebencian, atau informasi pribadi. Diskusi harus
            fokus pada pengalaman akademik, bukan serangan personal.
          </p>
        </Card>
      }
    >
      <div className="space-y-5">
        <Button asChild variant="ghost">
          <Link href="/app">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke feed
          </Link>
        </Button>
        <PostCard post={post} compact />
        <Card className="p-5">
          <h2 className="text-lg font-bold text-gray-950">Komentar dan reply</h2>
          <p className="mt-1 text-sm text-gray-500">Tetap sopan, spesifik, dan fokus pada konteks akademik.</p>
          <div className="mt-4 flex gap-3">
            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white sm:flex">
              AN
            </div>
            <div className="min-w-0 flex-1">
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Tulis komentar yang membantu..."
                className="min-h-[96px] bg-gray-50"
              />
              <div className="mt-3 flex justify-end">
                <Button
                  type="button"
                  disabled={draft.trim().length < 8}
                  onClick={() => {
                    const comment: Comment = {
                      id: `comment-local-${Date.now()}`,
                      postId: post.id,
                      author: {
                        name: "Anan",
                        avatarLabel: "AN",
                        status: "Mahasiswa Aktif",
                        campus: "Universitas Negeri Malang",
                        faculty: "Fakultas Ekonomi dan Bisnis",
                        program: "Manajemen",
                        verified: true
                      },
                      createdAt: new Date().toISOString(),
                      content: draft.trim(),
                      helpfulCount: 0
                    };
                    setLocalComments((current) => [comment, ...current]);
                    setDraft("");
                  }}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Kirim komentar
                </Button>
              </div>
            </div>
          </div>
        </Card>
        <div className="space-y-4">
          {threadComments.length ? (
            threadComments.map((comment) => <CommentCard key={comment.id} comment={comment} />)
          ) : (
            <EmptyState
              title="Belum ada komentar"
              description="Jadilah yang pertama menambahkan konteks atau pengalaman akademik yang membantu."
            />
          )}
        </div>
      </div>
    </AppShell>
  );
}
