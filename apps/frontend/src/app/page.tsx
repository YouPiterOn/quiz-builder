export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-surface/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-xl inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold">
              dt
            </span>
            <span className="text-xl font-semibold">Datedin</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#features"
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-surface-muted hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <p className="inline-flex items-center rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            Prototype in progress
          </p>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
            Your dating story,
            <br />
            your trusted network.
          </h1>
          <p className="max-w-xl text-base text-muted-foreground md:text-lg">
            Datedin brings a professional-network style experience to dating:
            build your profile, share verified relationship history, and connect
            through trusted circles.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/profile"
              className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              View mock profile
            </a>
            <a
              href="#features"
              className="rounded-md border border-border bg-surface px-5 py-3 text-sm font-medium hover:bg-surface-muted"
            >
              Explore features
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <div className="mb-5 h-28 rounded-xl bg-surface-muted" />
          <div className="space-y-3">
            <div className="h-4 w-1/3 rounded bg-surface-muted" />
            <div className="h-3 w-2/3 rounded bg-surface-muted" />
            <div className="h-3 w-1/2 rounded bg-surface-muted" />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-border bg-background p-3">
              <p className="text-xs text-muted-foreground">Connections</p>
              <p className="mt-1 text-lg font-semibold">128</p>
            </div>
            <div className="rounded-lg border border-border bg-background p-3">
              <p className="text-xs text-muted-foreground">Timeline</p>
              <p className="mt-1 text-lg font-semibold">6 yrs</p>
            </div>
            <div className="rounded-lg border border-border bg-background p-3">
              <p className="text-xs text-muted-foreground">Trust</p>
              <p className="mt-1 text-lg font-semibold text-success">High</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-semibold">Core features</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Dating history timeline",
                body: "Log relationship milestones with privacy controls and consent-based linking.",
              },
              {
                title: "LinkedIn-style profile",
                body: "Structured sections for intro, about, experience-style highlights, and activity.",
              },
              {
                title: "Trusted network graph",
                body: "Build 1st and 2nd degree circles, discover mutuals, and grow credibility.",
              },
            ].map((feature) => (
              <article
                key={feature.title}
                className="rounded-xl border border-border bg-background p-5"
              >
                <h3 className="text-base font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
