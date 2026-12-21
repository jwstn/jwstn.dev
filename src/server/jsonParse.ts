import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";

import { ErrorMessage, Message } from "./types";

class JsonParseError extends Schema.TaggedError<JsonParseError>()("JsonParseError", {
  message: Message.fields.message,
  cause: Message.fields.cause,
}) {}

export const parseJson = <S extends Schema.ConstraintDecoder<unknown>>(
  request: Response,
  schema: S,
): Effect.Effect<S["Type"], JsonParseError> =>
  Effect.tryPromise({
    try: async () => (await request.json()) as Promise<unknown>,
    catch: (cause) => new JsonParseError({ message: ErrorMessage.make("Error while parsing json"), cause }),
  }).pipe(
    Effect.flatMap(Schema.decodeUnknownEffect(schema)),
    Effect.mapError((cause) => new JsonParseError({ message: ErrorMessage.make("Error while parsing json"), cause })),
  );
