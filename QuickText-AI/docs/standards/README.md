# Coding Standards

This directory contains coding standards and conventions for the SpeakPad Backend project.

## Documents

- **[coding-style.md](coding-style.md)**: Python coding style guide
- **[error-handling.md](error-handling.md)**: Error handling patterns and standards
- **[logging-standards.md](logging-standards.md)**: Logging levels, format, and practices
- **[naming-conventions.md](naming-conventions.md)**: Naming rules for code, files, and APIs

## Quick Reference

### Naming
- Variables/Functions: `snake_case`
- Classes: `PascalCase`
- Constants: `UPPER_SNAKE_CASE`
- Files: `snake_case.py`

### Error Handling
- Return JSON with error key
- Use appropriate HTTP status codes
- Log errors before returning
- Don't expose stack traces

### Logging
- ERROR: System errors
- WARN: Non-critical issues
- INFO: Important events
- DEBUG: Detailed debugging

## Related Documentation

- See `.cursor/rules/100-global-conventions.mdc` for Cursor rules
- See `docs/SOPs/development/` for development procedures
- See `architecture/` for architecture documentation
