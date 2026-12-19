import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/work/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-286 mt-10 mx-auto">
      <h1 className="sr-only">Work</h1>

      <section aria-label="Project list" className="w-full gap-x-6"></section>
    </div>
  );
}
