import { err, ok, type Result } from "@lucid-softworks/result";
import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { tryResult } from "../src/index.js";

describe("tryResult", () => {
  it("wraps a returned value in Ok", () => {
    const result = tryResult(() => 42);

    expect(result).toEqual(ok(42));
    expectTypeOf(result).toEqualTypeOf<Result<number, unknown>>();
  });

  it("captures the exact thrown value by default", () => {
    const failure = new Error("broken");
    const result = tryResult(() => {
      throw failure;
    });

    expect(result).toEqual(err(failure));
  });

  it("maps a thrown value to an application error", () => {
    const result = tryResult(
      () => {
        throw "broken";
      },
      (error) => ({ type: "operation-failed" as const, cause: error }),
    );

    expect(result).toEqual(err({ type: "operation-failed", cause: "broken" }));
    expectTypeOf(result).toEqualTypeOf<
      Result<never, { type: "operation-failed"; cause: unknown }>
    >();
  });

  it("does not call the error mapper after success", () => {
    const mapError = vi.fn<(error: unknown) => string>();

    expect(tryResult(() => "ready", mapError)).toEqual(ok("ready"));
    expect(mapError).not.toHaveBeenCalled();
  });
});
