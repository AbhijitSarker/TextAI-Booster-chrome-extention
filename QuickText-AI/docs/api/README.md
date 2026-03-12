# API Documentation

This directory contains API documentation for the SpeakPad Backend REST API.

## Documents

### Contracts
- **[api-overview.md](contracts/api-overview.md)**: API overview, authentication, response formats
- **[versioning-policy.md](contracts/versioning-policy.md)**: API versioning approach

### Endpoints
- **[server-endpoints.md](endpoints/server-endpoints.md)**: Detailed endpoint documentation

## Quick Reference

### Base URL
- Development: `http://localhost:8021`
- Production: Configurable

### Key Endpoints
- `GET /ping` - Health check
- `GET /api/zoom-connect` - OAuth initiation
- `GET /redirect` - OAuth callback
- `POST /join` - Join meeting
- `POST /zoom-webhook` - Zoom webhook
- `POST /process-transcript` - Process transcript

### Response Format
```json
{
    "status": "success",
    "message": "Operation completed"
}
```

## Related Documentation

- See `.cursor/rules/400-api-design.mdc` for API design rules
- See `architecture/data-flow.md` for data flow documentation
- See `docs/features/` for feature specifications
