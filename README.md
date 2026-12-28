# AWS SQS + Lambda Order Processing

By Aravind Kumar GS. Built in AWS Console, Mumbai (ap-south-1).

## Architecture
Order message → Amazon SQS (order-processing-queue) → AWS Lambda (order-processing-lambda, Node.js 22) → CloudWatch Logs

## Resources
- SQS Queue: order-processing-queue (Standard)
- Lambda: order-processing-lambda, batch size 10, SQS trigger enabled
- Test order ORD-1001 processed and verified in CloudWatch Logs

## Test message
```json
{"orderId":"ORD-1001","customer":"Aravind Kumar GS","item":"Laptop","amount":55000}
```
