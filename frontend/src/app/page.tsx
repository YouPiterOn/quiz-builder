import { Link } from '@/components/Link';

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <section className="w-full h-128 flex flex-col items-center justify-center">
        <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
          Quiz Builder
        </h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/create" variant="primary">
            Create quiz
          </Link>
          <Link href="/quizzes" variant="secondary">
            Browse quizzes
          </Link>
        </div>
      </section>
    </main>
  );
}
