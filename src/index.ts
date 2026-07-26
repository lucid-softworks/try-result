import { err, ok, type Result } from "@lucid-softworks/result";

export function tryResult<TValue>(
  operation: () => TValue,
): Result<TValue, unknown>;
export function tryResult<TValue, TError>(
  operation: () => TValue,
  mapError: (error: unknown) => TError,
): Result<TValue, TError>;
/**
 * Runs a synchronous operation and captures a thrown value as a `Result`.
 */
export function tryResult<TValue>(
  operation: () => TValue,
  mapError?: (error: unknown) => unknown,
): Result<TValue, unknown> {
  try {
    return ok(operation());
  } catch (error) {
    return err(mapError ? mapError(error) : error);
  }
}
