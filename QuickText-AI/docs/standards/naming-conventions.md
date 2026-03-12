# Naming Conventions

## Python Naming

### Variables and Functions
- **Format**: `snake_case`
- **Examples**: `meeting_id`, `get_meeting_info()`, `on_user_join_callback()`
- **Descriptive**: Use full words, not abbreviations
- **Boolean**: Prefix with `is_`, `has_`, `can_` - `is_running`, `can_rec`

### Classes
- **Format**: `PascalCase`
- **Examples**: `MeetingBot`, `EmailService`, `S3UploadManager`
- **Nouns**: Classes represent things
- **Suffixes**: `Service` for services, `Manager` for managers

### Constants
- **Format**: `UPPER_SNAKE_CASE`
- **Examples**: `MAX_RETRIES`, `DEFAULT_PORT`, `ZOOM_APP_CLIENT_ID`
- **Group**: Related constants together

### Private Members
- **Format**: Prefix with `_`
- **Examples**: `_internal_method()`, `_private_variable`
- **Usage**: Internal implementation details

## File and Directory Naming

### Python Files
- **Format**: `snake_case.py`
- **Examples**: `meeting_bot.py`, `email_service.py`, `transcript_processor.py`
- **Match**: File name should match main class/function

### Directories
- **Format**: `snake_case` or `lowercase`
- **Examples**: `sample_program/`, `test_scripts/`, `src/`

## Database Naming

### Collections
- **Format**: Singular `lowercase`
- **Example**: `speakpad` (not `speakpads`)

### Fields
- **Format**: `snake_case`
- **Examples**: `user_info`, `access_token`, `token_acquired_at`

### Nested Fields
- **Format**: `snake_case` with dot notation
- **Examples**: `user_info.email`, `user_info.uuid`

## API Naming

### Endpoints
- **Format**: `lowercase` with hyphens for multi-word
- **Examples**: `/api/zoom-connect`, `/process-transcript`
- **Nouns**: Use nouns for resources
- **Verbs**: Use verbs for actions when appropriate

### Request/Response Fields
- **Format**: `snake_case`
- **Examples**: `meeting_id`, `access_token`, `user_info`

## C++ Naming (SDK Bindings)

### Files
- **Format**: `snake_case.cpp` or `snake_case.h`
- **Examples**: `meeting_service_interface_binding.cpp`

### Functions/Classes
- **Format**: Follow Zoom SDK conventions
- **Examples**: `CreateMeetingService()`, `MeetingServiceEventCallbacks`

## Environment Variables

### Format
- **UPPER_SNAKE_CASE**
- **Descriptive**: Full words, not abbreviations
- **Prefix**: Service prefix when applicable

### Examples
- `ZOOM_APP_CLIENT_ID`
- `MONGO_URI`
- `AWS_S3_BUCKET_NAME`
- `OPENAI_API_KEY`

## Best Practices

### Do
- Use descriptive names
- Be consistent
- Follow project conventions
- Use full words (not abbreviations)

### Don't
- Use single letters (except in loops)
- Use abbreviations
- Mix naming styles
- Use reserved keywords

## Examples

### Good Naming
```python
def get_meeting_info(access_token: str, meeting_id: str) -> dict:
    """Get meeting info from Zoom API"""
    pass

class EmailService:
    def send_summary_email(self, to_email: str, subject: str):
        pass
```

### Bad Naming
```python
def get_mi(a: str, m: str):  # Too abbreviated
    pass

class email_service:  # Should be PascalCase
    def send(self, e: str, s: str):  # Too abbreviated
        pass
```

