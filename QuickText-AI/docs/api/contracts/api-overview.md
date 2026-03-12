# API Overview

## Base URL

- **Development**: `http://localhost:8021`
- **Production**: Configurable (set via environment)

## API Style

- **Type**: RESTful API
- **Framework**: Flask
- **Response Format**: JSON
- **Content-Type**: `application/json` (standard), `multipart/form-data` (file uploads)

## Authentication

### OAuth 2.0 Flow
- **Provider**: Zoom OAuth 2.0
- **Flow**: Authorization Code flow
- **Endpoints**:
  - `GET /api/zoom-connect` - Initiate OAuth
  - `GET /redirect` - OAuth callback

### Token Management
- Tokens stored in MongoDB
- Automatic token refresh when expired
- Tokens used for Zoom API calls (not API authentication)

### Webhook Authentication
- Webhooks from Zoom (no authentication required)
- Validate webhook payload structure
- Lookup user tokens from database

## Standard Response Format

### Success Response
```json
{
    "status": "success",
    "message": "Operation completed",
    "data": {...}  // Optional additional data
}
```

### Error Response
```json
{
    "error": "Error message",
    "status": "error"  // Optional
}
```

## HTTP Status Codes

- **200 OK**: Success
- **400 Bad Request**: Missing/invalid parameters
- **401 Unauthorized**: Missing/invalid authentication
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Unexpected server error
- **501 External Service Error**: Zoom API or token refresh failure
- **502 External API Error**: Zoom API error
- **503 Service Unavailable**: Service temporarily unavailable
- **504 Bot Operation Failed**: Bot failed to join meeting

## Request Headers

### Standard Headers
- `Content-Type: application/json` (for JSON requests)
- `Content-Type: multipart/form-data` (for file uploads)

### Response Headers
- `Content-Type: application/json`
- Standard HTTP headers

## Error Handling

### Error Response Format
```json
{
    "error": "Descriptive error message"
}
```

### Error Logging
- All errors logged server-side with full context
- Client receives generic error messages
- Stack traces never exposed to clients

## Rate Limiting

- **Current Status**: No rate limiting implemented
- **Future**: Add rate limiting for production

## CORS

- **Current Status**: No CORS configuration
- **Future**: Add CORS headers if frontend needed

## Versioning

- **Current Status**: No versioning (all endpoints unversioned)
- **Future**: Add `/api/v1/` prefix if needed

## Endpoints Overview

### Health Check
- `GET /ping` - Health check

### OAuth
- `GET /api/zoom-connect` - Initiate OAuth flow
- `GET /redirect` - OAuth callback

### Meetings
- `POST /join` - Manually join a meeting
- `POST /zoom-webhook` - Zoom webhook listener

### Processing
- `POST /process-transcript` - Process transcript and generate summary

## Examples

### Health Check
```bash
curl http://localhost:8021/ping
# Response: {"status": "API is nicely running in server.py"}
```

### Join Meeting
```bash
curl -X POST http://localhost:8021/join \
  -H "Content-Type: application/json" \
  -d '{"meeting_id": "123456789", "password": "pass"}'
```

### Process Transcript
```bash
curl -X POST http://localhost:8021/process-transcript \
  -F "file=@transcript.txt" \
  -F "transcription=@raw_transcript.txt" \
  -F "email=user@example.com" \
  -F "topic=Meeting Topic" \
  -F "summary_key=summary/path/key.txt"
```

