import { QuestionModalProvider } from '../../contexts/QuestionModalContext';

export default function CreateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <QuestionModalProvider>{children}</QuestionModalProvider>;
}
