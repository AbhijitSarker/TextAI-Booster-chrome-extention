# Developer Onboarding

## Prerequisites

- Docker and Docker Compose installed
- Node.js installed (for documentation scripts)
- Git installed
- Zoom Developer Account (for testing)

## Initial Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd speakpad-backend
```

### 2. Create Environment File
Create `.env` file in project root:
```env
ZOOM_APP_CLIENT_ID=your_client_id
ZOOM_APP_CLIENT_SECRET=your_client_secret
ZOOM_REDIRECT_URL=your_redirect_url
MONGO_URI=mongodb://localhost:27017
OPENAI_API_KEY=your_openai_key
AWS_S3_BUCKET_NAME=your_bucket
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
WEBHOOK_URL=your_webhook_url
```

### 3. Start Development Environment
```bash
docker compose up
```

### 4. Verify Setup
```bash
curl http://localhost:8021/ping
# Should return: {"status": "API is nicely running in server.py"}
```

## Development Workflow

### Running the Server
```bash
# In Docker container
docker compose run --rm develop
python sample_program/server.py

# Or locally (Linux only)
python sample_program/server.py
```

### Running Bot Tests
```bash
# In Docker container
python test_scripts/test_join_meeting.py
```

### Building SDK Bindings
```bash
# In Docker container
source scripts/build.sh
```

## First Tasks

### 1. Review Documentation
- Read `README.md`
- Review `architecture/system-architecture.md`
- Check `docs/api/endpoints/server-endpoints.md`

### 2. Explore Codebase
- Review `server.py` for API structure
- Review `meeting_bot.py` for bot logic
- Check service modules in `sample_program/`

### 3. Test Setup
- Test OAuth flow: Visit `/api/zoom-connect`
- Test webhook: Send test webhook to `/zoom-webhook`
- Test health check: `GET /ping`

## Development Tools

### Code Editor
- Recommended: VS Code or Cursor
- Python extension for syntax highlighting
- Docker extension for container management

### Testing
- Manual testing via API endpoints
- Test scripts in `test_scripts/`
- Integration testing via Docker

### Debugging
- Flask debug mode (development)
- Python logging for server logs
- Docker logs: `docker compose logs`

## Common Tasks

### Adding a New Endpoint
1. Add route in `server.py`
2. Implement handler function
3. Add error handling
4. Update API documentation
5. Test endpoint

### Adding a New Service
1. Create service file: `sample_program/new_service.py`
2. Implement service class
3. Use in `server.py` or `meeting_bot.py`
4. Add to imports

### Modifying SDK Bindings
1. Edit C++ files in `src/binding/`
2. Run `source scripts/build.sh`
3. Test bindings
4. Update documentation

## Getting Help

### Documentation
- Check `docs/` directory
- Review `architecture/` documentation
- See `docs/standards/` for coding standards

### Code Examples
- Review `server.py` for API patterns
- Review `meeting_bot.py` for bot patterns
- Check service modules for service patterns

### Questions
- Review existing code for patterns
- Check documentation first
- Ask team members

## Next Steps

1. Set up development environment
2. Review codebase structure
3. Run test endpoints
4. Make your first contribution

