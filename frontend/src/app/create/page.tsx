'use client';

import { useState } from 'react';
import { useQuestionModal } from '@/contexts/QuestionModalContext';
import { Button } from '@/components/Button';
import { QuestionCard } from '@/components/QuestionCard';
import { QuestionFormValue } from '@/components/QuestionModalForm';
import { useArrayState } from '@/hooks/useArrayState';

type EditableQuestion = QuestionFormValue & {
  id: number;
};

export default function CreateQuizPage() {
  const [title, setTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [nextQuestionId, setNextQuestionId] = useState(1);
  const {
    items: questions,
    add,
    removeAt,
    updateAt,
  } = useArrayState<EditableQuestion>([]);
  const { showCreateModal, showEditModal } = useQuestionModal();

  function openCreateQuestionModal() {
    showCreateModal({
      onSubmit: async (value) => {
        add({
          id: nextQuestionId,
          text: value.text,
          type: value.type,
          options: value.options,
          answers: value.answers,
        });
        setNextQuestionId((prev) => prev + 1);
      },
      title: 'Create question',
      submitLabel: 'Add question',
    });
  }

  function openEditQuestionModal(index: number) {
    const question = questions[index];
    if (!question) {
      return;
    }

    showEditModal({
      initialValue: {
        id: question.id,
        text: question.text,
        type: question.type,
        options: question.options,
        answers: question.answers,
      },
      onSubmit: async (value) => {
        updateAt(index, {
          id: question.id,
          text: value.text,
          type: value.type,
          options: value.options,
          answers: value.answers,
        });
      },
      title: 'Edit question',
      submitLabel: 'Save changes',
    });
  }

  async function handleCreateQuiz() {
    setError(null);
    setSuccess(null);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Quiz title is required.');
      return;
    }

    if (!questions.length) {
      setError('Add at least one question.');
      return;
    }

    setIsSaving(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001';
      const response = await fetch(`${apiBase}/quizzes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: trimmedTitle,
          questions: questions.map((question) => ({
            text: question.text,
            type: question.type,
            options: question.options,
            answers: question.answers,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create quiz');
      }

      setTitle('');
      setSuccess('Quiz created successfully.');
    } catch (submitError) {
      console.error(submitError);
      setError('Could not create quiz. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="text-2xl font-semibold">Create Quiz</h1>

        <div className="mt-6 space-y-4 rounded-lg border border-border bg-surface p-4">
          <div>
            <label
              htmlFor="quiz-title"
              className="mb-1 block text-sm font-medium"
            >
              Quiz title
            </label>
            <input
              id="quiz-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter quiz title"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button type="button" onClick={openCreateQuestionModal}>
              Add question
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleCreateQuiz}
              disabled={isSaving || !title.trim() || !questions.length}
            >
              {isSaving ? 'Saving...' : 'Create quiz'}
            </Button>
          </div>
        </div>

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        {success ? (
          <p className="mt-4 text-sm text-green-600">{success}</p>
        ) : null}

        <div className="mt-6 space-y-3">
          {questions.length ? (
            questions.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                index={index}
                onEdit={() => openEditQuestionModal(index)}
                onDelete={() => removeAt(index)}
              />
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No questions added yet.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
