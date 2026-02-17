export type QuestionType = 'boolean' | 'input' | 'checkbox';

export type ReadonlyQuestion = {
  id?: number;
  text: string;
  type: QuestionType;
  options?: string[];
};

type QuestionCardProps = {
  question: ReadonlyQuestion;
  index?: number;
};

const TYPE_LABELS: Record<QuestionType, string> = {
  boolean: 'Boolean',
  input: 'Input',
  checkbox: 'Checkbox',
};

export function QuestionCard({ question, index }: QuestionCardProps) {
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
          <OptionCard option="True" />
          <OptionCard option="False" />
        </div>
      ) : null}

      {question.type === 'input' ? (
        <div className="mt-3">
          <OptionCard option="Short text answer" />
        </div>
      ) : null}

      {question.type === 'checkbox' ? (
        <div className="mt-3 space-y-2">
          {(question.options ?? []).map((option, optionIndex) => (
            <OptionCard key={`${option}-${optionIndex}`} option={option} />
          ))}
        </div>
      ) : null}
    </article>
  );
}

function OptionCard({ option }: { option: string }) {
  return (
    <div className="rounded-md border border-border bg-background px-3 py-2 text-sm text-muted-foreground">
      {option}
    </div>
  );
}
