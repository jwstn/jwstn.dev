import * as Schema from "effect/Schema";

export const ErrorMessage = Schema.String.pipe(Schema.brand("ErrorMessage"));
export type ErrorMessage = typeof ErrorMessage.Type;

export class Message extends Schema.Class<Message>("Message")({
  message: ErrorMessage,
  cause: Schema.Unknown,
}) {}

export const GithubActivity = Schema.Struct({
  id: Schema.Number,
  title: Schema.String,
  number: Schema.Number,
  html_url: Schema.String,
  created_at: Schema.String,
});
export const GithubActivities = Schema.Struct({
  items: Schema.Array(GithubActivity),
});

export type GithubActivity = typeof GithubActivity.Type;
export type GithubActivities = typeof GithubActivities.Type;

export const Author = Schema.Struct({
  date: Schema.DateFromString,
});

export const Commit = Schema.Struct({
  message: Schema.String,
  author: Author,
});

export const GithubCommit = Schema.Struct({
  sha: Schema.String,
  html_url: Schema.String,
  commit: Commit,
});
export const GithubCommits = Schema.Array(GithubCommit);

export type GithubCommit = typeof GithubCommit.Type;
export type GithubCommits = typeof GithubCommits.Type;
