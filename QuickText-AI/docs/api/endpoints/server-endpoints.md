# Server API Endpoints

This document describes all API endpoints in the Flask server (`server.py`).

## Health Check

### GET /ping

Health check endpoint to verify API is running.

**Request**:
```http
GET /ping
```

**Response** (200 OK):
```json
{
    "status": "API is nicely running in server.py"
}
```

**Example**:
```bash
curl http://localhost:8021/ping
```

---

## OAuth Flow

### GET /api/zoom-connect

Initiates Zoom OAuth 2.0 authorization flow.

**Request**:
```http
GET /api/zoom-connect
```

**Response** (302 Redirect):
- Redirects to Zoom OAuth authorization page
- URL: `https://zoom.us/oauth/authorize?response_type=code&client_id=...&redirect_uri=...`

**Query Parameters**: None

**Example**:
```bash
curl -L http://localhost:8021/api/zoom-connect
```

---

### GET /redirect

OAuth callback handler. Receives authorization code from Zoom and exchanges it for tokens.

**Request**:
```http
GET /redirect?code=AUTHORIZATION_CODE
```

**Query Parameters**:
- `code` (required): Authorization code from Zoom

**Response** (302 Redirect):
- Redirects to: `https://speakpad.managedcoder.com/thank-you`
- Or (on error): JSON error response

**Success Flow**:
1. Exchange code for tokens
2. Fetch user info from Zoom API
3. Store tokens and user info in MongoDB
4. Redirect to thank-you page

**Error Responses**:
- `400`: Missing code parameter
- `400`: No access token found
- `500`: Failed to store user info
- `501`: Failed to fetch token

**Example**:
```bash
curl "http://localhost:8021/redirect?code=abc123"
```

---

## Meeting Operations

### POST /join

Manually join a Zoom meeting by spawning a bot process.

**Request**:
```http
POST /join
Content-Type: application/json

{
    "meeting_id": "123456789",
    "password": "meeting_password"
}
```

**Request Body**:
- `meeting_id` (required): Zoom meeting ID
- `password` (required): Meeting password

**Response** (200 OK):
```json
{
    "status": "joining meeting",
    "recording_token": "123456789"
}
```

**Error Responses**:
- `400`: Missing meeting_id or password
- `500`: Error spawning bot process

**Example**:
```bash
curl -X POST http://localhost:8021/join \
  -H "Content-Type: application/json" \
  -d '{"meeting_id": "123456789", "password": "pass123"}'
```

**Notes**:
- Spawns separate bot process (`sample.py`)
- Bot runs independently of API server
- Returns immediately after spawning

---

### POST /zoom-webhook

Zoom webhook listener. Receives `meeting.started` events and automatically spawns bot to join meeting.

**Request**:
```http
POST /zoom-webhook
Content-Type: application/json

{
    "event": "meeting.started",
    "payload": {
        "account_id": "account123",
        "object": {
            "id": "123456789",
            "uuid": "meeting-uuid",
            "host_id": "host123",
            "topic": "Meeting Topic"
        }
    }
}
```

**Request Body**:
- `event` (required): Event type (must be "meeting.started")
- `payload` (required): Event payload
  - `payload.account_id`: Account ID
  - `payload.object.id`: Meeting ID
  - `payload.object.uuid`: Meeting UUID
  - `payload.object.host_id`: Host user ID
  - `payload.object.topic`: Meeting topic

**Response** (200 OK):
```json
{
    "status": "success",
    "message": "Webhook processed, bot attempting to join meeting.",
    "meeting_info": {
        "meeting_id": "123456789",
        "password": "encrypted_password",
        "topic": "Meeting Topic"
    }
}
```

**Error Responses**:
- `200`: Event ignored (not "meeting.started")
- `400`: Invalid webhook payload
- `401`: Missing meeting or user identifiers
- `404`: User tokens not found
- `500`: Incomplete token data
- `501`: Failed to refresh token
- `502`: Error fetching meeting info
- `503`: Unhandled exception
- `504`: Bot failed to join meeting

**Processing Flow**:
1. Validate webhook payload
2. Check if event is "meeting.started"
3. Extract meeting_id, host_id, uuid
4. Lookup user tokens in MongoDB
5. Check and refresh tokens if expired
6. Fetch meeting info from Zoom API
7. Get ZAK token for recording
8. Spawn bot process to join meeting

**Example**:
```bash
curl -X POST http://localhost:8021/zoom-webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "meeting.started",
    "payload": {
        "account_id": "acc123",
        "object": {
            "id": "123456789",
            "host_id": "host123",
            "topic": "Test Meeting"
        }
    }
}'
```

---

## Transcript Processing

### POST /process-transcript

Processes transcript files and generates AI summary. Replaces n8n workflow.

**Request**:
```http
POST /process-transcript
Content-Type: multipart/form-data

file: [transcript file]
transcription: [raw transcription file]
email: user@example.com
topic: Meeting Topic
summary_key: summary/2024/02/04/meeting_summary.txt
```

**Form Data**:
- `file` (required): Transcript file (Whisper API output format)
- `transcription` (required): Raw transcription file with timestamps
- `email` (required): Recipient email address
- `topic` (required): Meeting topic/title
- `summary_key` (optional): S3 key for summary storage

**Response** (200 OK):
```json
{
    "status": "success",
    "message": "Transcript processed and summary sent",
    "email_sent": true,
    "s3_uploaded": true,
    "vector_stored": true
}
```

**Error Responses**:
- `400`: No transcript content available
- `500`: Summary generation failed
- `500`: Error processing transcript

**Processing Steps**:
1. Extract segments from transcript file
2. Extract timestamps from transcription
3. Merge segment data with timestamps
4. Clean transcript text
5. Format transcript with timestamps
6. Generate AI summary (HTML or BD format)
7. Upload summary to S3 (if summary_key provided)
8. Send email with summary
9. Store embeddings in vector database (optional)

**Example**:
```bash
curl -X POST http://localhost:8021/process-transcript \
  -F "file=@transcript.txt" \
  -F "transcription=@raw_transcript.txt" \
  -F "email=user@example.com" \
  -F "topic=Weekly Standup" \
  -F "summary_key=summary/2024/02/04/standup.txt"
```

**Notes**:
- Email sending is non-blocking (continues on failure)
- S3 upload is optional (requires summary_key)
- Vector storage is optional (may fail silently)

---

## Endpoint Summary

| Method | Path | Purpose | Auth Required |
|--------|------|---------|---------------|
| GET | `/ping` | Health check | No |
| GET | `/api/zoom-connect` | Initiate OAuth | No |
| GET | `/redirect` | OAuth callback | No |
| POST | `/join` | Join meeting | No |
| POST | `/zoom-webhook` | Zoom webhook | No |
| POST | `/process-transcript` | Process transcript | No |

**Note**: Currently no API authentication required. Webhooks validated by payload structure.

