import { createFileRoute } from "@tanstack/react-router";
import { getActivity } from "#/queries/github";

export const Route = createFileRoute("/work/")({
  component: RouteComponent,
  loader: async () => {
    return await getActivity();
  },
});

function RouteComponent() {
  const loaderData = Route.useLoaderData();
  const formateDate = new Intl.DateTimeFormat("de-DE", {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  });

  return (
    <div className="w-286 mt-10 mx-auto">
      <h1 className="sr-only">Work</h1>

      <section aria-label="Work list" className="w-full gap-x-6">
        <h2 className="iso-sectionlabel">Recent activities</h2>
        {loaderData.items.map((data) => (
          <a key={data.id} className="flex items-center gap-4" target="_blank" href={data.html_url}>
            <span className="whitespace-nowrap text-primary">{formateDate.format(new Date(data.created_at))}</span>
            <div className="text-left flex-1">{data.title}</div>
            <span className="text-primary"> #{data.number}</span>
          </a>
        ))}
      </section>
    </div>
  );
}
