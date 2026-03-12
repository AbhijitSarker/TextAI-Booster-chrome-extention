# Migration History

## Overview

This project uses MongoDB, which is schema-less and does not require formal migrations. Schema changes are handled in application code.

## Migration History

### No Formal Migrations
- **Current Status**: No migration files exist
- **Reason**: MongoDB schema-less design
- **Approach**: Schema evolution handled in application code

## Schema Evolution Timeline

### Initial Schema (Current)
- Collection: `speakpad`
- Fields: `user_info`, `access_token`, `refresh_token`, `expires_in`, `token_acquired_at`
- No versioning system

## Future Migrations

If formal migrations are needed in the future, they will be documented here with:
- Date
- Description
- Script name (if applicable)
- Impact

