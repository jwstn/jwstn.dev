import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { IsoButton } from "#/components/IsoButton";
import { CassetteScene } from "#/components/isometric/CassetteScene";
import { buildHead } from "#/lib/site";

const DOORS = [
  { to: "/projects/", num: "01", title: "Projects", cta: "Open assemblies" },
  { to: "/gallery/", num: "02", title: "Gallery", cta: "View plates" },
] as const;

export const Route = createFileRoute("/")({
  head: ({ match }) =>
    buildHead({
      title: "jwstn.dev — JW, full-stack developer in Cologne",
      pathname: match.pathname,
    }),
  component: Home,
  loader: async () => {
    // const request = await fetch("https://api.github.com/users/jwstn/events/public?per_page=5");
    // return request.json();
    const request = await fetch(
      "https://api.github.com/search/issues?q=author:jwstn+is:issue+is:pr+is:public&per_page=5&sort=created&order=desc",
    );
    return (await request.json()) ?? [];
  },
});

function Home() {
  const loaderData = Route.useLoaderData();
  const formateDate = new Intl.DateTimeFormat("de-DE", {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  });

  return (
    <div className="iso-shell">
      <section className="iso-hero">
        <div className="iso-hero-inner">
          <h1 className="iso-h1">
            Hey, I'm <span className="iso-name">JW</span>! a Full-Stack Developer from Cologne, Germany
          </h1>
          <p className="iso-hero-copy">
            I'm focusing on building web applications with{" "}
            <a href="https://tanstack.com/" target="_blank" rel="noopener noreferrer">
              TanStack
            </a>
            . Since it provides most of the features you need to build a web app, even some more complex ones, with
            server actions or middleware, I didn't get the chance to test out any backend frameworks like{" "}
            <a href="https://hono.dev/" target="_blank" rel="noopener noreferrer">
              Hono
            </a>{" "}
            or{" "}
            <a href="https://elysiajs.com/" target="_blank" rel="noopener noreferrer">
              Elysia
            </a>
            . But what I got around to test out is{" "}
            <a href="https://effect.website/" target="_blank" rel="noopener noreferrer">
              Effect
            </a>
            , which has been amazing fun so far and proved to be a great opportunity to learn a new way of programming.
          </p>
          <div className="iso-actions">
            <IsoButton to="/projects/">
              View projects <ArrowRight size={16} />
            </IsoButton>
            <IsoButton to="/gallery/" variant="ghost">
              Open the gallery <ArrowRight size={16} />
            </IsoButton>
          </div>
        </div>

        <CassetteScene />
      </section>

      <section aria-label="Parts list">
        <h2 className="iso-sectionlabel">Parts list &mdash; where everything is filed</h2>
        <ul className="iso-doors">
          {DOORS.map((door) => (
            <li key={door.to}>
              <Link className="iso-slab iso-door" to={door.to} viewTransition>
                <span className="iso-door-tab" aria-hidden="true">
                  {door.num}
                </span>
                <h3 className="iso-door-title">{door.title}</h3>
                <span className="iso-door-cta">
                  {door.cta} <ArrowRight size={14} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Project list" className="w-full gap-x-6">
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
