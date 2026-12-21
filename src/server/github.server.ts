import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Schema from "effect/Schema";
import { parseJson } from "./jsonParse";
import { ErrorMessage, GithubActivities, GithubCommits, Message } from "./types";

class GithubError extends Schema.TaggedError<GithubError>()("GithubError", {
  message: Message.fields.message,
  cause: Message.fields.cause,
}) {}

interface Interface {
  readonly getActivity: () => Effect.Effect<GithubActivities, GithubError>;
  readonly getCommits: () => Effect.Effect<GithubCommits, GithubError>;
}

export class Service extends Context.Service<Service, Interface>()("@jwstn.dev/service/github") {}

export const layer = Layer.effect(
  Service,
  Effect.gen(function* () {
    const getActivity = Effect.fn("@jwstn.dev/service/github/getActivity")(
      (): Effect.Effect<GithubActivities, GithubError> => {
        return Effect.tryPromise({
          try: async () => {
            return await fetch(
              "https://api.github.com/search/issues?q=author:jwstn+is:issue+is:pr+is:public&per_page=5&sort=created&order=desc",
            );
          },
          catch: (cause) =>
            new GithubError({ message: ErrorMessage.make("Error happend while fetching data from github"), cause }),
        }).pipe(
          Effect.flatMap((request) => parseJson(request, GithubActivities)),
          Effect.catchTag("JsonParseError", () => Effect.succeed({ items: [] })),
        );
      },
    );

    const getCommits = Effect.fn("@jwstn.dev/service/github/getCommits")(
      (): Effect.Effect<GithubCommits, GithubError> => {
        return Effect.tryPromise({
          try: async () => {
            return await fetch("https://api.github.com/repos/jwstn/jwstn.dev/commits?author=jwstn&per_page=5");
          },
          catch: (cause) =>
            new GithubError({ message: ErrorMessage.make("Error happend while fetching data from github"), cause }),
        }).pipe(
          Effect.flatMap((request) => parseJson(request, GithubCommits)),
          Effect.catchTag("JsonParseError", () => Effect.succeed([])),
        );
      },
    );

    return Service.of({ getActivity, getCommits });
  }),
);
