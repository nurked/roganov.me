#!/bin/bash
# Deploys the MCP server Lambda (infra/mcp/index.mjs). Safe to run again:
# it creates what is missing and updates the code otherwise.
# Needed only when index.mjs changes; content comes from the site deploy.
#
#   AWS_PROFILE=agent-theta-deploy bash infra/mcp/deploy.sh
set -euo pipefail
cd "$(dirname "$0")"

NAME=roganov-me-mcp
ROLE=roganov-me-mcp-lambda
REGION=us-east-1
export AWS_DEFAULT_REGION=$REGION

ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
ROLE_ARN="arn:aws:iam::$ACCOUNT:role/$ROLE"

# Roles made with the agent profiles must carry the account's permission
# boundary (portal docs/operations/aws-agent-access.md), or AWS refuses.
if ! aws iam get-role --role-name "$ROLE" >/dev/null 2>&1; then
  aws iam create-role --role-name "$ROLE" \
    --description "Execution role of the roganov.me MCP server Lambda: logs only" \
    --permissions-boundary "arn:aws:iam::$ACCOUNT:policy/nimbus-agent-boundary" \
    --assume-role-policy-document '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"Service":"lambda.amazonaws.com"},"Action":"sts:AssumeRole"}]}' >/dev/null
  aws iam attach-role-policy --role-name "$ROLE" \
    --policy-arn arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole
  echo "created role $ROLE, waiting for it to become usable"
  sleep 12
fi

ZIP=$(mktemp -d)/mcp.zip
zip -jq "$ZIP" index.mjs

if aws lambda get-function --function-name "$NAME" >/dev/null 2>&1; then
  aws lambda update-function-code --function-name "$NAME" --zip-file "fileb://$ZIP" \
    --query LastUpdateStatus --output text
else
  aws lambda create-function --function-name "$NAME" --runtime nodejs22.x \
    --handler index.handler --role "$ROLE_ARN" --zip-file "fileb://$ZIP" \
    --timeout 10 --memory-size 256 --architectures arm64 \
    --description "Public read-only MCP server for roganov.me (behind CloudFront /mcp)" \
    --query State --output text
  aws lambda wait function-active-v2 --function-name "$NAME"
  aws lambda create-function-url-config --function-name "$NAME" --auth-type NONE >/dev/null
  # A public function URL needs both permissions.
  aws lambda add-permission --function-name "$NAME" --statement-id public-url \
    --action lambda:InvokeFunctionUrl --principal '*' --function-url-auth-type NONE >/dev/null
  aws lambda add-permission --function-name "$NAME" --statement-id public-url-invoke \
    --action lambda:InvokeFunction --principal '*' --invoked-via-function-url >/dev/null \
    || echo "note: second permission not added (older AWS CLI); check the URL answers"
  # Cost cap: a flood of requests is throttled instead of billed.
  aws lambda put-function-concurrency --function-name "$NAME" --reserved-concurrent-executions 10 >/dev/null \
    || echo "note: concurrency cap not set"
  aws logs create-log-group --log-group-name "/aws/lambda/$NAME" 2>/dev/null || true
  aws logs put-retention-policy --log-group-name "/aws/lambda/$NAME" --retention-in-days 14
fi
rm -f "$ZIP"

aws lambda get-function-url-config --function-name "$NAME" --query FunctionUrl --output text
