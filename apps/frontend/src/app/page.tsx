import { Link } from '@/components/Link';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <section className="w-full max-w-md rounded-xl border border-border bg-surface p-8 shadow-sm">
        <h1 className="text-2xl font-semibold">Quiz Builder</h1>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/quizzes/create" variant="primary">
            Create quiz
          </Link>
          <Link href="/quizzes" variant="secondary">
            See list of quizzes
          </Link>
        </div>
      </section>
    </main>
  );
}
