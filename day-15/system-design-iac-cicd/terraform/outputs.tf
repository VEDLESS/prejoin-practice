output "uploads_bucket_id" {
  description = "Encrypted S3 bucket ID for document uploads"
  value       = aws_s3_bucket.uploads.id
}

output "documents_queue_url" {
  description = "Primary SQS queue URL"
  value       = aws_sqs_queue.documents.url
}

output "documents_dlq_arn" {
  description = "Dead-letter queue ARN for failed document messages"
  value       = aws_sqs_queue.documents_dlq.arn
}
