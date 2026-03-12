# Coding Style Guide

## Python Style

### PEP 8 Compliance
- Follow PEP 8 style guide
- Use 4 spaces for indentation (no tabs)
- Maximum line length: 100 characters (soft limit)
- Use blank lines to separate functions and classes

### Imports
```python
# Standard library imports
import os
import sys
from datetime import datetime

# Third-party imports
from flask import Flask
from pymongo import MongoClient

# Local imports
from email_service import EmailService
from s3_service import S3Service
```

### Naming Conventions
- **Variables/Functions**: `snake_case` - `meeting_id`, `get_meeting_info()`
- **Classes**: `PascalCase` - `MeetingBot`, `EmailService`
- **Constants**: `UPPER_SNAKE_CASE` - `MAX_RETRIES`, `DEFAULT_PORT`
- **Private**: Prefix with `_` - `_internal_method()`

### Type Hints
```python
def get_meeting_info(access_token: str, meeting_id: str) -> dict:
    """Get meeting info from Zoom API"""
    # Implementation
```

### Docstrings
```python
def process_transcript():
    """
    Processes transcript and generates summary - replaces n8n workflow.
    Receives the same data format as n8n webhook.
    """
    # Implementation
```

## Code Organization

### File Structure
```python
# 1. Imports (standard, third-party, local)
# 2. Constants
# 3. Classes/Functions
# 4. Main execution (if applicable)
```

### Class Structure
```python
class MyService:
    def __init__(self):
        """Initialize service"""
        # Initialization
    
    def public_method(self):
        """Public method"""
        # Implementation
    
    def _private_method(self):
        """Private method"""
        # Implementation
```

## Formatting

### Line Breaks
- Break long lines at logical points
- Use parentheses for line continuation
- Align continuation lines

### Spacing
- One space around operators: `x = y + z`
- No space inside function calls: `func(arg)`
- Space after commas: `[1, 2, 3]`

### Quotes
- Use double quotes for strings: `"Hello"`
- Use single quotes inside double quotes if needed
- Be consistent within a file

## Comments

### When to Comment
- Complex business logic
- Non-obvious algorithms
- Workarounds for SDK limitations
- Public API methods

### Comment Style
```python
# Single-line comment
def function():
    # Inline comment explaining why
    code_here()

"""
Multi-line comment
for complex explanations
"""
```

## Best Practices

### Do
- Use descriptive variable names
- Write self-documenting code
- Add type hints
- Use docstrings for public APIs
- Keep functions focused

### Don't
- Use single-letter variables (except in loops)
- Write overly complex code
- Leave TODO comments without issues
- Comment obvious code
- Mix concerns in functions

