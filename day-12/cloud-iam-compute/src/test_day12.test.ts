import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";

import { recommendCompute } from "./compute_selector.js";
import {
  evaluatePolicy,
  findOverlyPermissiveStatements,
} from "./iam_evaluator.js";
import type { IamPolicy } from "./iam_evaluator.js";
import { binarySearch } from "./warmup_binary_search.js";

describe("Day 12 IAM Policy Evaluator & Compute Advisor", () => {
  it("evaluates least-privilege-s3-policy.json (Explicit Deny > Allow > Implicit Deny)", async () => {
    const raw = await readFile(
      path.resolve("policies/least-privilege-s3-policy.json"),
      "utf8"
    );
    const policy = JSON.parse(raw) as IamPolicy;

    assert.equal(findOverlyPermissiveStatements(policy).length, 0);

    // Allowed over HTTPS inside uploads/*
    assert.equal(
      evaluatePolicy(policy, {
        action: "s3:PutObject",
        resource: "arn:aws:s3:::revvity-prep-artifacts/uploads/report.pdf",
        context: { "aws:SecureTransport": "true" },
      }),
      "EXPLICIT_ALLOW"
    );

    // Explicit Deny overrides Allow when aws:SecureTransport is false
    assert.equal(
      evaluatePolicy(policy, {
        action: "s3:PutObject",
        resource: "arn:aws:s3:::revvity-prep-artifacts/uploads/report.pdf",
        context: { "aws:SecureTransport": "false" },
      }),
      "EXPLICIT_DENY"
    );

    // Implicit Deny outside uploads/* prefix or disallowed action
    assert.equal(
      evaluatePolicy(policy, {
        action: "s3:DeleteObject",
        resource: "arn:aws:s3:::revvity-prep-artifacts/uploads/report.pdf",
        context: { "aws:SecureTransport": "true" },
      }),
      "IMPLICIT_DENY"
    );
    assert.equal(
      evaluatePolicy(policy, {
        action: "s3:GetObject",
        resource: "arn:aws:s3:::revvity-prep-artifacts/private/secret.txt",
        context: { "aws:SecureTransport": "true" },
      }),
      "IMPLICIT_DENY"
    );
  });

  it("validates trust policy JSON and flags wildcard Allow statements", async () => {
    const trustRaw = await readFile(
      path.resolve("policies/trust-policy-ec2.json"),
      "utf8"
    );
    const trust = JSON.parse(trustRaw) as {
      Statement: Array<{ Action: string; Principal: { Service: string } }>;
    };
    assert.equal(trust.Statement[0]?.Principal.Service, "ec2.amazonaws.com");
    assert.equal(trust.Statement[0]?.Action, "sts:AssumeRole");

    const broadPolicy: IamPolicy = {
      Version: "2012-10-17",
      Statement: [
        { Sid: "TooBroad", Effect: "Allow", Action: "*", Resource: "*" },
      ],
    };
    assert.deepEqual(findOverlyPermissiveStatements(broadPolicy), ["TooBroad"]);
  });

  it("recommends Lambda, ECS Fargate, or EC2 based on workload profile", () => {
    assert.equal(
      recommendCompute({
        maxDurationSeconds: 15,
        trafficPattern: "bursty",
        packagedAsContainer: false,
        needsCustomOsOrGpu: false,
      }).service,
      "AWS Lambda"
    );

    assert.equal(
      recommendCompute({
        maxDurationSeconds: 3600,
        trafficPattern: "steady",
        packagedAsContainer: true,
        needsCustomOsOrGpu: false,
      }).service,
      "ECS Fargate"
    );

    assert.equal(
      recommendCompute({
        maxDurationSeconds: 3600,
        trafficPattern: "steady",
        packagedAsContainer: true,
        needsCustomOsOrGpu: true,
      }).service,
      "Amazon EC2"
    );
  });
});

describe("Day 12 Warm-Up: binarySearch", () => {
  it("finds targets and returns -1 for missing targets or empty arrays", () => {
    assert.equal(binarySearch([-1, 0, 3, 5, 9, 12], 9), 4);
    assert.equal(binarySearch([-1, 0, 3, 5, 9, 12], 2), -1);
    assert.equal(binarySearch([5], 5), 0);
    assert.equal(binarySearch([], 5), -1);
  });
});
