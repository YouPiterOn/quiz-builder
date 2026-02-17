'use client';

import { Loader2, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from './Button';

type QuizCardProps = {
  id: number;
  title: string;
  questionCount: number;
  onDelete: (id: number) => Promise<void>;
};

export function QuizCard({
  id,
  title,
  questionCount,
  onDelete,
}: QuizCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  if (isRemoved) {
    return null;
  }

  async function handleDelete() {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await onDelete(id);
      setIsRemoved(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <article className="flex items-center justify-between rounded-lg border border-border bg-surface p-4 shadow-sm">
      <Link href={`/quizzes/${id}`} className="min-w-0 flex-1">
        <h3 className="truncate text-base font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {questionCount} question{questionCount === 1 ? '' : 's'}
        </p>
      </Link>

      <Button
        variant="red"
        onClick={handleDelete}
        disabled={isDeleting}
        aria-label={`Delete quiz ${title}`}
        title="Delete quiz"
      >
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <Trash2 className="h-4 w-4" aria-hidden />
        )}
      </Button>
    </article>
  );
}
