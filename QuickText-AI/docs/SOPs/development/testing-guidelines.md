# Testing Guidelines

## Overview

This document outlines testing strategies and guidelines for the SpeakPad Backend project.

## Testing Types

### Unit Tests
- **Purpose**: Test individual functions and classes
- **Location**: `test_scripts/` (current), future: `tests/unit/`
- **Framework**: Python unittest or pytest (future)
- **Coverage**: Service classes, utility functions

### Integration Tests
- **Purpose**: Test component interactions
- **Location**: Future: `tests/integration/`
- **Coverage**: API endpoints, service integrations, database operations

### End-to-End Tests
- **Purpose**: Test complete workflows
- **Location**: Future: `tests/e2e/`
- **Coverage**: OAuth flow, webhook → bot → summary flow

### Manual Testing
- **Purpose**: Verify functionality in real environment
- **Approach**: Test via API endpoints, Docker environment
- **Coverage**: All major features

## Current Testing

### Test Scripts
- `test_scripts/test.py`: General tests
- `test_scripts/test_join_meeting.py`: Meeting join tests
- `test_scripts/binding_coverage.py`: SDK binding coverage

### Manual Testing
- Health check: `GET /ping`
- OAuth flow: `/api/zoom-connect` → `/redirect`
- Webhook: `POST /zoom-webhook`
- Bot joining: Spawn bot process

## Testing Strategy

### What to Test

#### API Endpoints
- Request validation
- Error handling
- Response format
- Status codes

#### Services
- Service initialization
- Method execution
- Error handling
- External API calls (mocked)

#### Bot Logic
- SDK initialization
- Meeting join/leave
- Recording start/stop
- Callback handling

### What Not to Test
- Third-party libraries (Zoom SDK, OpenAI API)
- External services (MongoDB, S3, SMTP)
- System-level operations (use mocks)

## Test Organization

### Future Structure
```
tests/
├── unit/
│   ├── test_email_service.py
│   ├── test_s3_service.py
│   └── test_transcript_processor.py
├── integration/
│   ├── test_api_endpoints.py
│   └── test_webhook_flow.py
└── e2e/
    └── test_meeting_flow.py
```

## Writing Tests

### Test Naming
- Use descriptive names: `test_send_email_success()`
- Group related tests in classes
- Use fixtures for setup/teardown

### Test Structure
```python
def test_function_name():
    # Arrange
    service = EmailService()
    
    # Act
    result = service.send_summary_email(...)
    
    # Assert
    assert result == True
```

### Mocking
- Mock external APIs (Zoom, OpenAI, S3)
- Mock database operations
- Mock file system operations

## Test Coverage Goals

### Current
- Minimal test coverage
- Manual testing primary method

### Future Goals
- 70%+ code coverage
- All critical paths tested
- Integration tests for key flows
- E2E tests for main workflows

## Running Tests

### Current
```bash
# Manual testing
python test_scripts/test.py

# Binding coverage
python test_scripts/binding_coverage.py
```

### Future
```bash
# Unit tests
pytest tests/unit/

# Integration tests
pytest tests/integration/

# All tests
pytest tests/
```

## Best Practices

### Do
- Write tests for new features
- Test error cases
- Use descriptive test names
- Mock external dependencies
- Keep tests independent

### Don't
- Test third-party code
- Write tests that depend on each other
- Skip error case testing
- Write flaky tests

## Continuous Integration

### Future CI Setup
- Run tests on PR
- Check code coverage
- Lint code
- Build Docker image

