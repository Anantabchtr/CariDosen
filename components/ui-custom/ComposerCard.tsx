"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Lock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { faculties } from "@/lib/data";
import type { Faculty, PostTopic } from "@/lib/types";

interface ComposerCardProps {
  onPost?: (content: string, topic: PostTopic, faculty: Faculty) => void;
}

const topics: PostTopic[] = ["KRS", "Mata Kuliah", "Skripsi", "UTS/UAS", "Organisasi", "Umum"];

export function ComposerCard({ onPost }: ComposerCardProps) {
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState<PostTopic>("KRS");
  const [faculty, setFaculty] = useState<Faculty>("Fakultas Ekonomi dan Bisnis");

  const canSubmit = content.trim().length >= 12;

  return (
    <motion.section
      id="composer"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-border rounded-2xl bg-white p-4 shadow-sm sm:p-5"
      aria-labelledby="composer-title"
    >
      <div className="flex gap-3">
        <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white sm:flex">
          AN
        </div>
        <div className="min-w-0 flex-1">
          <h2 id="composer-title" className="sr-only">
            Buat post RuangMahasiswa
          </h2>
          <Textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Bagikan pengalaman akademikmu..."
            className="min-h-[112px] border-gray-200 bg-gray-50"
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="topic">Topik</Label>
              <select
                id="topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value as PostTopic)}
                className="h-11 w-full rounded-2xl border border-border bg-white px-4 text-sm font-medium text-gray-700"
              >
                {topics.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="faculty">Fakultas</Label>
              <select
                id="faculty"
                value={faculty}
                onChange={(event) => setFaculty(event.target.value as Faculty)}
                className="h-11 w-full rounded-2xl border border-border bg-white px-4 text-sm font-medium text-gray-700"
              >
                {faculties.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-surface-gold p-3 text-xs leading-5 text-amber-900 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              Gunakan identitas komunitas secara bertanggung jawab. Hindari tuduhan personal tanpa bukti.
            </span>
            <span className="inline-flex items-center gap-1 font-semibold">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Anonim penuh nonaktif
            </span>
          </div>
          <div className="mt-4 flex justify-end">
            <Button
              type="button"
              disabled={!canSubmit}
              onClick={() => {
                if (!canSubmit) return;
                onPost?.(content.trim(), topic, faculty);
                setContent("");
              }}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Posting
            </Button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
