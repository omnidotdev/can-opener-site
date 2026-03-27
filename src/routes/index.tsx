import { createFileRoute } from "@tanstack/react-router";

const IndexRoute = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Can-Opener
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Pop the lid on closed source. A CLI that converts closed-source
          projects into FOSS-ready repositories in a single command.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="https://docs.omni.dev/armory/can-opener"
            className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            Get started
          </a>
          <a
            href="https://github.com/omnidotdev/can-opener"
            className="text-sm font-semibold leading-6"
          >
            View on GitHub &rarr;
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = IndexRoute;
