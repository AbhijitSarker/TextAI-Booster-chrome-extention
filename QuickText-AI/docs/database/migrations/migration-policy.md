# Migration Policy

## Overview

This project uses MongoDB, which is a schema-less NoSQL database. Unlike SQL databases, MongoDB does not require formal migrations for schema changes. However, this document outlines the approach for handling schema evolution.

## Migration Approach

### No Formal Migrations
- MongoDB is schema-less by design
- Schema changes happen in application code
- No migration files or versioning system
- Backward compatibility handled in code

### Schema Evolution Strategy

#### Adding New Fields
- Add fields to documents without breaking existing code
- Use `get()` with defaults: `user_info.get("new_field", "")`
- Handle missing fields gracefully

#### Modifying Existing Fields
- Update field values in application code
- Use `update_one()` or `update_many()` as needed
- Ensure backward compatibility

#### Removing Fields
- Mark fields as deprecated in code
- Stop writing to fields
- Remove read logic after sufficient time
- No database-level field removal needed

## Code-Level Changes

### When Adding Fields
```python
# Good: Handle missing fields
email = user_info.get("email", "unknown")

# Bad: Assume field exists
email = user_info["email"]  # May raise KeyError
```

### When Updating Documents
```python
# Update tokens
collection.update_one(
    {"_id": user_doc["_id"]},
    {"$set": {
        "access_token": new_token,
        "token_acquired_at": datetime.utcnow()
    }}
)
```

## Versioning Strategy

### Document Versioning (Future)
If needed, add a `schema_version` field:
```python
{
    "_id": ObjectId(...),
    "schema_version": 1,
    "user_info": {...},
    ...
}
```

### Migration Scripts (Future)
If formal migrations are needed:
- Create Python scripts in `scripts/migrations/`
- Name: `YYYYMMDD_description.py`
- Run manually or via deployment script

## Best Practices

### Do
- Always use `get()` with defaults for optional fields
- Validate required fields before use
- Handle missing fields gracefully
- Test with existing documents

### Don't
- Assume fields exist without checking
- Break backward compatibility unnecessarily
- Remove fields abruptly
- Use hardcoded field names without validation

## Examples

### Good: Backward Compatible
```python
# Handle both old and new formats
if "new_field" in user_info:
    value = user_info["new_field"]
else:
    value = default_value
```

### Bad: Breaking Change
```python
# Assumes field always exists
value = user_info["new_field"]  # Breaks on old documents
```

