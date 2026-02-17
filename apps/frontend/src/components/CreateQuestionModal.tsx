'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/Button';

export type QuestionType = 'boolean' | 'input' | 'checkbox';

export type QuestionFormValue = {
  text: string;
  type: QuestionType;
  options?: string[];
};

type CreateQuestionModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (value: QuestionFormValue) => void | Promise<void>;
  title?: string;
  submitLabel?: string;
  isSubmitting?: boolean;
};

const QUESTION_TYPE_OPTIONS: Array<{ value: QuestionType; label: string }> = [
  { value: 'boolean', label: 'Boolean (True / False)' },
  { value: 'input', label: 'Input (Short text)' },
  { value: 'checkbox', label: 'Checkbox (Multiple choice)' },
];

export function CreateQuestionModal({
  isOpen,
  onClose,
  onSubmit,
  title = 'Create question',
  submitLabel = 'Add question',
  isSubmitting = false,
}: CreateQuestionModalProps) {
  const [text, setText] = useState('');
  const [type, setType] = useState<QuestionType>('input');
  const [options, setOptions] = useState<string[]>(['', '']);
  const [error, setError] = useState<string | null>(null);

  function setOptionAt(index: number, value: string) {
    setOptions((prev) => prev.map((option, idx) => (idx === index ? value : option)));
  }

  function addOption() {
    setOptions((prev) => [...prev, '']);
  }

  function removeOption(index: number) {
    setOptions((prev) => prev.filter((_, idx) => idx !== index));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedText = text.trim();
    if (!trimmedText) {
      setError('Question text is required.');
      return;
    }

    if (type === 'checkbox') {
      const normalizedOptions = options
        .map((option) => option.trim())
        .filter((option) => option.length > 0);

      if (normalizedOptions.length < 2) {
        setError('Checkbox questions need at least two options.');
        return;
      }

      await onSubmit({
        text: trimmedText,
        type,
        options: normalizedOptions,
      });
      setText('');
      setType('input');
      setOptions(['', '']);
      onClose();
      return;
    }

    await onSubmit({
      text: trimmedText,
      type,
    });
    setText('');
    setType('input');
    setOptions(['', '']);
    onClose();
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-lg rounded-xl border border-border bg-surface p-5 shadow-lg"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Close
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="question-text" className="mb-1 block text-sm font-medium">
              Question
            </label>
            <input
              id="question-text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Enter your question"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="question-type" className="mb-1 block text-sm font-medium">
              Type
            </label>
            <select
              id="question-type"
              value={type}
              onChange={(event) => setType(event.target.value as QuestionType)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
            >
              {QUESTION_TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {type === 'checkbox' && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Options</p>
              {options.map((option, index) => (
                <div key={`option-${index}`} className="flex items-center gap-2">
                  <input
                    value={option}
                    onChange={(event) => setOptionAt(index, event.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button
                    type="button"
                    variant="red"
                    onClick={() => removeOption(index)}
                    disabled={options.length <= 2}
                    className="h-9 px-3 py-0"
                  >
                    Remove
                  </Button>
                </div>
              ))}
              <Button type="button" variant="secondary" onClick={addOption}>
                Add option
              </Button>
            </div>
          )}

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <div className="flex items-center gap-2">
            <Button type="submit" disabled={isSubmitting}>
              {submitLabel}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
