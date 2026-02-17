'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/Button';

export type QuestionType = 'boolean' | 'input' | 'checkbox';

export type QuestionFormValue = {
  text: string;
  type: QuestionType;
  options?: string[];
  answers?: string[];
};

export type QuestionFormInitialValue = QuestionFormValue & { id?: number };

const QUESTION_TYPE_OPTIONS: Array<{ value: QuestionType; label: string }> = [
  { value: 'boolean', label: 'Boolean (True / False)' },
  { value: 'input', label: 'Input (Short text)' },
  { value: 'checkbox', label: 'Checkbox (Multiple choice)' },
];

function getInitialOptions(
  initialValue: QuestionFormInitialValue | null | undefined,
): string[] {
  if (
    initialValue?.type === 'checkbox' &&
    initialValue.options &&
    initialValue.options.length >= 2
  ) {
    return initialValue.options;
  }
  return ['', ''];
}

function getInitialAnswers(
  initialValue: QuestionFormInitialValue | null | undefined,
): string[] {
  const providedAnswers = initialValue?.answers?.filter(Boolean) ?? [];

  if (initialValue?.type === 'boolean') {
    return [providedAnswers[0] === 'false' ? 'false' : 'true'];
  }

  if (initialValue?.type === 'input') {
    return [providedAnswers[0] ?? ''];
  }

  if (initialValue?.type === 'checkbox') {
    return providedAnswers;
  }

  return [];
}

type QuestionModalFormProps = {
  initialValue: QuestionFormInitialValue | null | undefined;
  onSubmit: (
    value: QuestionFormValue & { id?: number },
  ) => void | Promise<void>;
  onClose: () => void;
  submitLabel: string;
  isSubmitting: boolean;
};

export function QuestionModalForm({
  initialValue,
  onSubmit,
  onClose,
  submitLabel,
  isSubmitting,
}: QuestionModalFormProps) {
  const [text, setText] = useState(initialValue?.text ?? '');
  const [type, setType] = useState<QuestionType>(initialValue?.type ?? 'input');
  const [options, setOptions] = useState(() => getInitialOptions(initialValue));
  const [answers, setAnswers] = useState(() => getInitialAnswers(initialValue));
  const [error, setError] = useState<string | null>(null);

  console.log('answers', answers);
  console.log('options', options);

  function setOptionAt(index: number, value: string) {
    setOptions((prev) => {
      const next = [...prev];
      const oldValue = next[index] ?? '';
      next[index] = value;
      setAnswers((currentAnswers) =>
        currentAnswers.map((answer) => (answer === oldValue ? value : answer)),
      );
      return next;
    });
  }

  function addOption() {
    setOptions((prev) => [...prev, '']);
  }

  function removeOption(index: number) {
    setOptions((prev) => {
      const removedValue = prev[index] ?? '';
      const next = prev.filter((_, idx) => idx !== index);
      setAnswers((currentAnswers) =>
        currentAnswers.filter((answer) => answer !== removedValue),
      );
      return next;
    });
  }

  function toggleCheckboxAnswer(option: string, checked: boolean) {
    setAnswers((prev) => {
      if (checked) {
        return prev.includes(option) ? prev : [...prev, option];
      }
      return prev.filter((answer) => answer !== option);
    });
  }

  function handleTypeChange(nextType: QuestionType) {
    setType(nextType);
    if (nextType === 'boolean') {
      setAnswers(['true']);
      return;
    }
    if (nextType === 'input') {
      setAnswers(['']);
      return;
    }
    setAnswers([]);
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
      const normalizedAnswers = answers
        .map((answer) => answer.trim())
        .filter((answer) => answer.length > 0)
        .filter((answer) => normalizedOptions.includes(answer));

      if (normalizedOptions.length < 2) {
        setError('Checkbox questions need at least two options.');
        return;
      }
      if (!normalizedAnswers.length) {
        setError('Select at least one correct answer.');
        return;
      }

      await onSubmit({
        id: initialValue?.id,
        text: trimmedText,
        type,
        options: normalizedOptions,
        answers: normalizedAnswers,
      });
      setText('');
      setType('input');
      setOptions(['', '']);
      setAnswers(['']);
      onClose();
      return;
    }

    if (type === 'boolean') {
      const booleanAnswer = answers[0] === 'false' ? 'false' : 'true';
      await onSubmit({
        id: initialValue?.id,
        text: trimmedText,
        type,
        answers: [booleanAnswer],
      });
      setText('');
      setType('input');
      setOptions(['', '']);
      setAnswers(['']);
      onClose();
      return;
    }

    const inputAnswer = (answers[0] ?? '').trim();
    if (!inputAnswer) {
      setError('Correct answer is required for input questions.');
      return;
    }

    await onSubmit({
      id: initialValue?.id,
      text: trimmedText,
      type,
      answers: [inputAnswer],
    });
    setText('');
    setType('input');
    setOptions(['', '']);
    setAnswers(['']);
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="question-text"
          className="mb-1 block text-sm font-medium"
        >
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
        <label
          htmlFor="question-type"
          className="mb-1 block text-sm font-medium"
        >
          Type
        </label>
        <select
          id="question-type"
          value={type}
          onChange={(event) => handleTypeChange(event.target.value as QuestionType)}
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
                type="checkbox"
                checked={answers.includes(option)}
                onChange={(event) =>
                  toggleCheckboxAnswer(option, event.target.checked)
                }
                disabled={!option.trim()}
                aria-label={`Mark option ${index + 1} as correct`}
              />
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

      {type === 'boolean' && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Correct answer</p>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="boolean-answer"
              checked={(answers[0] ?? 'true') === 'true'}
              onChange={() => setAnswers(['true'])}
            />
            True
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="boolean-answer"
              checked={(answers[0] ?? 'true') === 'false'}
              onChange={() => setAnswers(['false'])}
            />
            False
          </label>
        </div>
      )}

      {type === 'input' && (
        <div>
          <label
            htmlFor="input-correct-answer"
            className="mb-1 block text-sm font-medium"
          >
            Correct answer
          </label>
          <input
            id="input-correct-answer"
            value={answers[0] ?? ''}
            onChange={(event) => setAnswers([event.target.value])}
            placeholder="Enter the right text answer"
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      )}

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="flex items-center gap-2">
        <Button type="submit" disabled={isSubmitting || !text.trim() || !answers.length}>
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
  );
}
