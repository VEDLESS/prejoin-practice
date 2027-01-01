/**
 * Day 06 Intermediate TypeScript:
 * keyof, typeof, generic constraints, utility types (Pick, Omit, Partial, Readonly),
 * mapped types, custom type guards, and assertion functions.
 */

export const DEFAULT_TOOLING_CONFIG = {
  strict: true,
  target: "ES2024",
  module: "NodeNext",
  outDir: "dist",
} as const;

export type ToolingConfig = typeof DEFAULT_TOOLING_CONFIG;

export interface UserAccount {
  readonly id: number;
  name: string;
  email: string;
  role: "intern" | "mentor" | "admin";
  passwordHash: string;
}

export type PublicUserProfile = Omit<UserAccount, "passwordHash">;
export type UserPatch = Partial<Pick<UserAccount, "name" | "email" | "role">>;
export type NullableFields<T> = { [K in keyof T]: T[K] | null };

export function toPublicProfile(account: UserAccount): PublicUserProfile {
  const { passwordHash: _omitted, ...publicFields } = account;
  void _omitted;
  return publicFields;
}

export function applyUserPatch(
  account: Readonly<UserAccount>,
  patch: UserPatch
): UserAccount {
  return {
    ...account,
    ...patch,
  };
}

export function pluck<T extends object, K extends keyof T>(
  items: readonly T[],
  key: K
): Array<T[K]> {
  return items.map((item) => item[key]);
}

export function pickFields<T extends object, K extends keyof T>(
  source: T,
  keys: readonly K[]
): Pick<T, K> {
  const picked = {} as Pick<T, K>;
  for (const key of keys) {
    picked[key] = source[key];
  }
  return picked;
}

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function assertNonEmptyString(
  value: unknown,
  fieldName: string
): asserts value is string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new TypeError(`${fieldName} must be a non-empty string`);
  }
}
