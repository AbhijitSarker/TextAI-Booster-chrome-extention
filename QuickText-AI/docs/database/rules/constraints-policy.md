# Constraints Policy

## Overview

MongoDB is schema-less and does not enforce database-level constraints. All constraints are enforced in application code.

## Constraint Types

### Required Fields
- Enforced in application code before insert/update
- Checked via validation functions
- Return errors if required fields missing

### Data Type Constraints
- Enforced in application code
- Type checking before database operations
- Convert types as needed (e.g., datetime parsing)

### Uniqueness Constraints
- Not enforced at database level
- Application logic handles uniqueness
- Use `find_one()` to check existence before insert

### Referential Integrity
- Not applicable (single collection)
- No foreign keys in MongoDB
- Relationships handled in application logic

## Application-Level Constraints

### Required Fields Validation
```python
# Check required fields
if not (token_acquired_at and expires_in and access_token):
    return {"error": "Incomplete token data"}
```

### Type Validation
```python
# Validate datetime
if isinstance(token_acquired_at, str):
    token_acquired_at = datetime.fromisoformat(token_acquired_at)
```

### Uniqueness (Future)
```python
# Check if user exists before insert
existing = collection.find_one({"user_info.uuid": uuid})
if existing:
    # Update instead of insert
    collection.update_one(...)
```

## Best Practices

### Do
- Validate all inputs before database operations
- Check required fields in application code
- Handle type conversions explicitly
- Return clear error messages

### Don't
- Rely on database constraints (none exist)
- Assume data types without validation
- Skip validation for "trusted" sources

## Future Considerations

### Schema Validation (MongoDB 3.6+)
If needed, can add JSON schema validation:
```python
validator = {
    "$jsonSchema": {
        "required": ["access_token", "refresh_token"],
        "properties": {
            "access_token": {"type": "string"},
            "expires_in": {"type": "int"}
        }
    }
}
collection.create_index(validator=validator)
```

### Application-Level Validation
Current approach (recommended):
- Validate in application code
- Use type hints and validation functions
- Return clear error messages

