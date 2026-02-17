'use client';

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { Button } from '@/components/Button';
import {
  QuestionFormInitialValue,
  QuestionFormValue,
  QuestionModalForm,
} from '@/components/QuestionModalForm';

type SubmitHandler = (
  value: QuestionFormValue & { id?: number },
) => void | Promise<void>;

type ShowCreateModalOptions = {
  onSubmit: SubmitHandler;
  title?: string;
  submitLabel?: string;
};

type ShowEditModalOptions = {
  initialValue: QuestionFormInitialValue;
  onSubmit: SubmitHandler;
  title?: string;
  submitLabel?: string;
};

type QuestionModalContextValue = {
  isOpen: boolean;
  mode: 'create' | 'edit' | null;
  showCreateModal: (options: ShowCreateModalOptions) => void;
  showEditModal: (options: ShowEditModalOptions) => void;
  closeQuestionModal: () => void;
};

const QuestionModalContext = createContext<QuestionModalContextValue | null>(
  null,
);

export function QuestionModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'create' | 'edit' | null>(null);
  const [initialValue, setInitialValue] =
    useState<QuestionFormInitialValue | null>(null);
  const [title, setTitle] = useState<string | undefined>(undefined);
  const [submitLabel, setSubmitLabel] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitHandler, setSubmitHandler] = useState<SubmitHandler | null>(
    null,
  );

  const closeQuestionModal = useCallback(() => {
    if (isSubmitting) {
      return;
    }
    setIsOpen(false);
    setMode(null);
    setInitialValue(null);
    setTitle(undefined);
    setSubmitLabel(undefined);
    setSubmitHandler(null);
  }, [isSubmitting]);

  const showCreateModal = useCallback((options: ShowCreateModalOptions) => {
    setMode('create');
    setInitialValue(null);
    setTitle(options.title);
    setSubmitLabel(options.submitLabel);
    setSubmitHandler(() => options.onSubmit);
    setIsOpen(true);
  }, []);

  const showEditModal = useCallback((options: ShowEditModalOptions) => {
    setMode('edit');
    setInitialValue(options.initialValue);
    setTitle(options.title);
    setSubmitLabel(options.submitLabel);
    setSubmitHandler(() => options.onSubmit);
    setIsOpen(true);
  }, []);

  const handleSubmit = useCallback(
    async (value: QuestionFormValue & { id?: number }) => {
      if (!submitHandler) {
        return;
      }
      setIsSubmitting(true);
      try {
        await submitHandler(value);
      } finally {
        setIsSubmitting(false);
      }
    },
    [submitHandler],
  );

  const modalTitle =
    title ??
    (mode === 'edit'
      ? 'Edit question'
      : mode === 'create'
        ? 'Create question'
        : 'Question');
  const modalSubmitLabel =
    submitLabel ?? (mode === 'edit' ? 'Save changes' : 'Add question');

  const value = useMemo<QuestionModalContextValue>(
    () => ({
      isOpen,
      mode,
      showCreateModal,
      showEditModal,
      closeQuestionModal,
    }),
    [closeQuestionModal, isOpen, mode, showCreateModal, showEditModal],
  );

  return (
    <QuestionModalContext.Provider value={value}>
      {children}

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={modalTitle}
            className="w-full max-w-lg rounded-xl border border-border bg-surface p-5 shadow-lg"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{modalTitle}</h2>
              <Button
                type="button"
                variant="secondary"
                onClick={closeQuestionModal}
                disabled={isSubmitting}
              >
                Close
              </Button>
            </div>

            <QuestionModalForm
              key={
                mode === 'edit'
                  ? `edit-${initialValue?.id ?? 'unknown'}`
                  : 'create'
              }
              initialValue={initialValue}
              onSubmit={handleSubmit}
              onClose={closeQuestionModal}
              submitLabel={modalSubmitLabel}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      ) : null}
    </QuestionModalContext.Provider>
  );
}

export function useQuestionModal() {
  const context = useContext(QuestionModalContext);
  if (!context) {
    throw new Error(
      'useQuestionModal must be used within QuestionModalProvider',
    );
  }
  return context;
}
