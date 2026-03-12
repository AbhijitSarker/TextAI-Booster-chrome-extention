# Meeting Bot Feature Specification

**Feature Name**: Automated Zoom Meeting Bot  
**Status**: Completed  
**Created**: 2024-02-04  
**Last Updated**: 2024-02-04  
**Owner**: SpeakPad Team  
**Priority**: High

## Overview

### Goal
Automatically join Zoom meetings when they start, record audio/video, transcribe content, and generate summaries.

### Problem Statement
Users need an automated way to record and transcribe Zoom meetings without manual intervention. The bot should join meetings automatically when they start and process recordings afterward.

### Success Criteria
- Bot automatically joins meetings when webhook received
- Audio and video are recorded successfully
- Transcripts are generated and processed
- Summaries are sent to participants via email
- Files are uploaded to S3 and cleaned up

## Requirements

### Functional Requirements
- Automatically join Zoom meetings via webhook
- Record audio in PCM format
- Record video frames (optional)
- Convert audio to WAV for transcription
- Transcribe audio using OpenAI Whisper
- Generate AI summaries using OpenAI GPT
- Upload recordings and transcripts to S3
- Send summary emails to participants
- Store transcript embeddings in vector database
- Clean up temporary files automatically

### Non-Functional Requirements
- Bot must join within 30 seconds of webhook
- Recording must not impact meeting quality
- Transcripts must be accurate (Whisper API)
- Summaries must be generated within 5 minutes
- Files must be cleaned up within 24 hours

## User Stories

### As a Zoom User
- I want to **automatically have a bot join my meetings**, so that **meetings are recorded without manual action**
- I want to **receive email summaries**, so that **I can review meeting content quickly**
- I want to **access recordings and transcripts**, so that **I can reference meeting details**

### As a Meeting Participant
- I want to **receive meeting summaries**, so that **I can catch up on missed meetings**
- I want to **search past meeting transcripts**, so that **I can find specific information**

## Technical Design

### Architecture
- Flask API server receives webhooks
- Server spawns bot process per meeting
- Bot uses Zoom SDK to join and record
- Services handle transcription, summarization, uploads

### Database Changes
- No schema changes (uses existing MongoDB collection)
- Stores user tokens for authentication

### API Changes
- `POST /zoom-webhook` - Receives meeting.started events
- `POST /process-transcript` - Processes transcripts and generates summaries

### Dependencies
- Zoom Meeting SDK (C++)
- OpenAI API (Whisper + GPT)
- AWS S3 (storage)
- SMTP (email)
- MongoDB (user tokens)
- Supabase (vector database)

## Implementation Details

### Components
- **MeetingBot** (`meeting_bot.py`): Core bot logic, SDK wrapper
- **ZoomBotRunner** (`sample.py`): Bot process runner, lifecycle management
- **PcmToWavConverter**: Audio format conversion
- **TranscriptProcessor**: Transcript cleaning and formatting
- **SummaryGenerator**: AI summary generation
- **EmailService**: Email delivery
- **S3UploadManager**: Background file uploads
- **VectorStoreService**: Embedding storage

### Data Flow
1. Webhook → Server → Spawn Bot
2. Bot → Join Meeting → Record Audio/Video
3. Meeting Ends → Convert Audio → Transcribe
4. Transcript → Process → Generate Summary
5. Summary → Upload S3 → Send Email → Store Embeddings

### Business Logic
- Bot joins as "SpeakPad AI Notetaker"
- Requests recording privilege from host
- Records only when privilege granted
- Processes recordings after meeting ends
- Different summary formats for client vs internal meetings

## API Specification

### Endpoints
- `POST /zoom-webhook` - Receives meeting.started webhook
- `POST /process-transcript` - Processes transcript files

See `docs/api/endpoints/server-endpoints.md` for details.

## Database Schema
No changes. Uses existing `speakpad` collection for user tokens.

## Security Considerations

### Authentication
- Zoom OAuth 2.0 for user authorization
- JWT tokens for SDK authentication
- ZAK tokens for recording permissions

### Authorization
- Only authorized users can have bots join
- Bot requests recording privilege from host
- Host must grant permission

### Data Protection
- Meeting recordings contain sensitive information
- Transcripts stored securely in S3
- Email addresses protected
- Tokens stored securely in MongoDB

## Testing Strategy

### Unit Tests
- Test transcript processing functions
- Test summary generation
- Test email sending (mocked)

### Integration Tests
- Test webhook processing
- Test bot joining flow
- Test file upload flow

### E2E Tests
- Full meeting join → record → process flow
- Webhook → bot → summary → email flow

### Test Cases
- Bot joins meeting successfully
- Recording starts when privilege granted
- Transcript generated correctly
- Summary sent via email
- Files uploaded to S3

## Edge Cases

### Error Scenarios
- **Token expired**: Refresh token automatically
- **User not found**: Return 404 error
- **Meeting join failed**: Log error, return 504
- **Transcription failed**: Continue with available data
- **Email send failed**: Log warning, continue processing

### Boundary Conditions
- Very long meetings (>2 hours): Chunk audio for transcription
- Large transcript files: Process in chunks
- Multiple simultaneous meetings: Spawn separate bot processes

## Performance Considerations

### Expected Load
- 10-50 meetings per day
- 1-5 concurrent bot processes
- Transcript processing: 1-5 minutes per meeting

### Optimization
- Background upload queue for S3
- Async email sending
- Chunked audio processing for large files
- Automatic file cleanup

### Monitoring
- Bot process count
- Meeting join success rate
- Transcription accuracy
- Summary generation time
- Email delivery rate

## Rollout Plan

### Phases
1. **Phase 1**: Basic bot joining and recording (Completed)
2. **Phase 2**: Transcript processing and summaries (Completed)
3. **Phase 3**: Vector storage and search (Completed)

### Rollback Plan
- Disable webhook endpoint
- Stop spawning bot processes
- Continue manual meeting joins if needed

## Documentation
- API endpoint documentation
- Bot configuration guide
- Troubleshooting guide

## Timeline

### Milestones
- [x] **Milestone 1**: Bot joining meetings (Completed)
- [x] **Milestone 2**: Recording and transcription (Completed)
- [x] **Milestone 3**: Summary generation and email (Completed)

### Estimated Completion
Completed

## Open Questions
None currently

## References
- Zoom Meeting SDK Documentation
- OpenAI Whisper API Documentation
- Architecture documentation: `architecture/system-architecture.md`
- API documentation: `docs/api/endpoints/server-endpoints.md`

