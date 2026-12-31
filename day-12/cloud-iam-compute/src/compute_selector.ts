/**
 * Day 12 AWS Compute Selection Advisor:
 * compares EC2, ECS Fargate, and AWS Lambda by workload characteristics.
 */

export type ComputeService = "AWS Lambda" | "ECS Fargate" | "Amazon EC2";

export interface WorkloadProfile {
  readonly maxDurationSeconds: number;
  readonly trafficPattern: "bursty" | "steady";
  readonly packagedAsContainer: boolean;
  readonly needsCustomOsOrGpu: boolean;
}

export function recommendCompute(workload: WorkloadProfile): {
  readonly service: ComputeService;
  readonly reason: string;
} {
  if (workload.needsCustomOsOrGpu) {
    return {
      service: "Amazon EC2",
      reason:
        "Requires direct OS/kernel control, custom drivers, or specialized GPU instances.",
    };
  }

  if (
    !workload.packagedAsContainer &&
    workload.maxDurationSeconds <= 900 &&
    workload.trafficPattern === "bursty"
  ) {
    return {
      service: "AWS Lambda",
      reason:
        "Short-lived (<15 min), event-driven or bursty workload benefits from scale-to-zero serverless execution.",
    };
  }

  return {
    service: "ECS Fargate",
    reason:
      "Serverless container orchestration suits long-running or steady containerized services without managing EC2 hosts.",
  };
}
