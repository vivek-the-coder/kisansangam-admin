export type AuthErrorCode =
  | "UNAUTHENTICATED"
  | "UNAUTHORIZED"
  | "INACTIVE"
  | "MISCONFIGURED"
  | "INVALID_TOKEN";

export class AuthError extends Error {
  readonly code: AuthErrorCode;
  readonly status: number;

  constructor(code: AuthErrorCode, message: string, status?: number) {
    super(message);
    this.name = "AuthError";
    this.code = code;
    this.status =
      status ??
      (code === "UNAUTHENTICATED" || code === "INVALID_TOKEN"
        ? 401
        : code === "MISCONFIGURED"
          ? 503
          : 403);
  }
}
