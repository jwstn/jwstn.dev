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
    const commitsRquest = await fetch("https://api.github.com/repos/jwstn/jwstn.dev/commits?author=jwstn&per_page=5");
    return (await commitsRquest.json()) ?? [];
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

      <section className="space-y-4">
        <h2 className="iso-sectionlabel">Changeset</h2>

        {loaderData.map((data) => (
          <div key={data.sha}>
            <a href={data.html_url}>
              <span className="text-primary mr-4">{formateDate.format(data.author.date)}</span>
              {data.commit.message}
            </a>
          </div>
        ))}
      </section>
    </div>
  );
}
