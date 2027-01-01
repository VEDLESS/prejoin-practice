variable "aws_region" {
  description = "AWS region for deployment"
  type        = string
  default     = "us-east-1"
}

variable "project_prefix" {
  description = "Prefix applied to managed AWS resources"
  type        = string
  default     = "revvity-prep-doc-pipeline"
}

variable "environment" {
  description = "Deployment environment name"
  type        = string
  default     = "dev"
}
