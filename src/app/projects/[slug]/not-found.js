import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

export const metadata = {
  title: "Project Not Found | Md Radwan",
  description:
    "Sorry, the project you're looking for doesn't exist or may have been moved.",
};

export default function ProjectNotFound() {
  return (
    <>
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-24 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-20%] left-1/2 size-96 -translate-x-1/2 rounded-full bg-brand-secondary/10 blur-3xl"
        />

        <div className="relative text-center">
          <p className="font-mono text-sm font-medium tracking-[0.3em] text-brand uppercase">
            404
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Project Not Found
          </h1>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground">
            Sorry, the project you&apos;re looking for doesn&apos;t exist or
            may have been moved.
          </p>
          <Link
            href="/#projects"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_0_28px_rgba(198,243,107,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Portfolio
          </Link>
        </div>
      </main>
    </>
  );
}
