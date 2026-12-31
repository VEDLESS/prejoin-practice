/**
 * Day 12 IAM Policy Evaluator & Least-Privilege Checker:
 * Implements AWS evaluation order: Explicit Deny -> Explicit Allow -> Implicit Deny.
 */

export interface IamStatement {
  readonly Sid?: string;
  readonly Effect: "Allow" | "Deny";
  readonly Action: string | readonly string[];
  readonly Resource: string | readonly string[];
  readonly Condition?: Readonly<
    Record<string, Readonly<Record<string, string>>>
  >;
}

export interface IamPolicy {
  readonly Version: string;
  readonly Statement: readonly IamStatement[];
}

export interface EvaluationRequest {
  readonly action: string;
  readonly resource: string;
  readonly context?: Readonly<Record<string, string>>;
}

export type EvaluationOutcome =
  | "EXPLICIT_ALLOW"
  | "EXPLICIT_DENY"
  | "IMPLICIT_DENY";

function toList(value: string | readonly string[]): readonly string[] {
  return typeof value === "string" ? [value] : value;
}

function matchesWildcard(pattern: string, candidate: string): boolean {
  const escaped = pattern
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");
  return new RegExp(`^${escaped}$`).test(candidate);
}

function matchesCondition(
  condition: IamStatement["Condition"],
  context: Readonly<Record<string, string>> = {}
): boolean {
  if (!condition) {
    return true;
  }

  for (const [operator, pairs] of Object.entries(condition)) {
    for (const [key, expected] of Object.entries(pairs)) {
      const actual = context[key];
      if (actual === undefined) {
        return false;
      }
      if (operator === "Bool" || operator === "StringEquals") {
        if (actual !== expected) return false;
      } else if (operator === "StringLike") {
        if (!matchesWildcard(expected, actual)) return false;
      } else {
        return false;
      }
    }
  }

  return true;
}

function statementMatches(
  stmt: IamStatement,
  req: EvaluationRequest
): boolean {
  const actionMatch = toList(stmt.Action).some((pattern) =>
    matchesWildcard(pattern, req.action)
  );
  if (!actionMatch) return false;

  const resourceMatch = toList(stmt.Resource).some((pattern) =>
    matchesWildcard(pattern, req.resource)
  );
  if (!resourceMatch) return false;

  return matchesCondition(stmt.Condition, req.context);
}

export function evaluatePolicy(
  policy: IamPolicy,
  request: EvaluationRequest
): EvaluationOutcome {
  let hasAllow = false;

  for (const stmt of policy.Statement) {
    if (!statementMatches(stmt, request)) {
      continue;
    }
    if (stmt.Effect === "Deny") {
      return "EXPLICIT_DENY";
    }
    if (stmt.Effect === "Allow") {
      hasAllow = true;
    }
  }

  return hasAllow ? "EXPLICIT_ALLOW" : "IMPLICIT_DENY";
}

export function findOverlyPermissiveStatements(policy: IamPolicy): string[] {
  const warnings: string[] = [];
  for (const [index, stmt] of policy.Statement.entries()) {
    if (stmt.Effect !== "Allow") continue;
    const actions = toList(stmt.Action);
    const resources = toList(stmt.Resource);
    const label = stmt.Sid ?? `Statement[${index}]`;
    if (actions.includes("*") || resources.includes("*")) {
      warnings.push(label);
    }
  }
  return warnings;
}
