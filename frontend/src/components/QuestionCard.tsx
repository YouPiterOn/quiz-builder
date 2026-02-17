import { CheckIcon, PencilIcon, Trash2Icon } from 'lucide-react';
import { Button } from './Button';

export type QuestionType = 'boolean' | 'input' | 'checkbox';

export type ReadonlyQuestion = {
  id?: number;
  text: string;
  type: QuestionType;
  options?: string[];
  answers?: string[];
};

type QuestionCardProps = {
  question: ReadonlyQuestion;
  index?: number;
  onEdit?: () => void;
  onDelete?: () => void;
};

const TYPE_LABELS: Record<QuestionType, string> = {
  boolean: 'Boolean',
  input: 'Input',
  checkbox: 'Checkbox',
};

export function QuestionCard({
  question,
  index,
  onEdit,
  onDelete,
}: QuestionCardProps) {
  return (
    <article className="rounded-lg border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">
          {typeof index === 'number' ? `Question ${index + 1}` : 'Question'}
        </h3>
        <span className="rounded-md bg-surface-muted px-2 py-1 text-xs text-muted-foreground">
          {TYPE_LABELS[question.type]}
        </span>
      </div>

      <p className="mt-3 text-sm">{question.text}</p>

      {question.type === 'boolean' ? (
        <div className="mt-3 space-y-2">
          <OptionCard
            option="True"
            isCorrect={question.answers?.includes('true') ?? false}
          />
          <OptionCard
            option="False"
            isCorrect={question.answers?.includes('false') ?? false}
          />
        </div>
      ) : null}

      {question.type === 'input' ? (
        <div className="mt-3">
          <OptionCard
            option="Short text answer"
            isCorrect={question.answers?.includes('') ?? false}
          />
        </div>
      ) : null}

      {question.type === 'checkbox' ? (
        <div className="mt-3 space-y-2">
          {(question.options ?? []).map((option, optionIndex) => (
            <OptionCard
              key={`${option}-${optionIndex}`}
              option={option}
              isCorrect={question.answers?.includes(option) ?? false}
            />
          ))}
        </div>
      ) : null}

      {onEdit || onDelete ? (
        <div className="mt-3 flex items-center justify-end gap-2">
          {onEdit ? (
            <Button variant="primary" onClick={onEdit}>
              <PencilIcon className="h-4 w-4" />
            </Button>
          ) : null}
          {onDelete ? (
            <Button variant="red" onClick={onDelete}>
              <Trash2Icon className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function OptionCard({
  option,
  isCorrect,
}: {
  option: string;
  isCorrect: boolean;
}) {
  return (
    <div className="rounded-md border border-border bg-background px-3 py-2 text-sm text-muted-foreground flex items-center gap-2">
      {option}
      {isCorrect ? <CheckIcon className="h-4 w-4" /> : null}
    </div>
  );
}
