# Database Documentation

This directory contains documentation for the MongoDB database used by SpeakPad Backend.

## Documents

### Schema
- **[current-schema.md](schema/current-schema.md)**: Complete current database schema
- **[tables-overview.md](schema/tables-overview.md)**: Quick reference of collections
- **[data-dictionary.md](schema/data-dictionary.md)**: Detailed field definitions

### Migrations
- **[migration-policy.md](migrations/migration-policy.md)**: How schema changes are handled
- **[migration-history.md](migrations/migration-history.md)**: History of schema changes

### Rules
- **[naming-conventions.md](rules/naming-conventions.md)**: Collection and field naming rules
- **[indexing-strategy.md](rules/indexing-strategy.md)**: When and how to create indexes
- **[constraints-policy.md](rules/constraints-policy.md)**: Constraint enforcement approach
- **[data-types-standards.md](rules/data-types-standards.md)**: Standard data types used

## Quick Reference

### Database
- **Type**: MongoDB (NoSQL)
- **Database Name**: `speakpad`
- **Collection**: `speakpad` (user tokens)

### Key Fields
- `user_info`: Zoom user profile data
- `access_token`: OAuth access token
- `refresh_token`: OAuth refresh token
- `expires_in`: Token expiration (seconds)
- `token_acquired_at`: Token acquisition timestamp

### Query Pattern
```python
query = {
    "$or": [
        {"user_info.uuid": uuid},
        {"user_info.id": host_id}
    ]
}
user_doc = collection.find_one(query, sort=[("token_acquired_at", -1)])
```

## Related Documentation

- See `.cursor/rules/300-database.mdc` for database coding rules
- See `architecture/data-flow.md` for data flow documentation
- See `docs/api/` for API documentation that uses database
