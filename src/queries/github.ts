import { createServerFn } from "@tanstack/react-start";
import * as Effect from "effect/Effect";
import * as GithubService from "#/server/github.server";
import { runtime } from "#/server/runtime.server";

export const getActivity = createServerFn({ method: "GET" }).handler(async () => {
  return await runtime.runPromise(
    Effect.gen(function* () {
      const github = yield* GithubService.Service;
      return yield* github.getActivity();
    }),
  );
});

export const getCommits = createServerFn({ method: "GET" }).handler(async () => {
  return await runtime.runPromise(
    Effect.gen(function* () {
      const github = yield* GithubService.Service;
      return yield* github.getCommits();
    }),
  );
});
