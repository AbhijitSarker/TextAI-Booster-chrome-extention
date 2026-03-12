# Data Types Standards

## Standard Data Types

### Strings
- **Usage**: IDs, tokens, emails, names, URLs
- **Examples**: `"abc123xyz"`, `"user@example.com"`, `"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."`
- **Validation**: Non-empty strings, format validation for emails/URLs

### Numbers
- **Usage**: Expiry times, user types, counts
- **Types**: Integer (`expires_in`), Float (timestamps)
- **Examples**: `3600`, `2`, `123456789`
- **Validation**: Positive integers for durations, valid ranges

### DateTime
- **Usage**: Timestamps, token acquisition times
- **Format**: UTC datetime objects or ISO 8601 strings
- **Examples**: `datetime.utcnow()`, `"2024-02-04T12:00:00Z"`
- **Storage**: Convert to datetime objects for calculations
- **Validation**: Parse strings to datetime, handle timezone

### Booleans
- **Usage**: Flags, status indicators
- **Examples**: `true`, `false`
- **Validation**: Explicit boolean values

### Objects (Nested Documents)
- **Usage**: Complex data structures (user_info)
- **Examples**: `{"id": "123", "email": "user@example.com"}`
- **Validation**: Check required nested fields

### Arrays
- **Usage**: Lists of values
- **Examples**: `["type1", "type2"]`, `[1, 2, 3]`
- **Validation**: Check array contents if needed

## Type Mapping

### Python to MongoDB
- `str` → String
- `int` → Number (Integer)
- `float` → Number (Double)
- `bool` → Boolean
- `datetime` → DateTime
- `dict` → Object
- `list` → Array
- `None` → Null

### MongoDB to Python
- String → `str`
- Number (Integer) → `int`
- Number (Double) → `float`
- Boolean → `bool`
- DateTime → `datetime` (via PyMongo)
- Object → `dict`
- Array → `list`
- Null → `None`

## Type Handling Examples

### DateTime Handling
```python
# Store as datetime
data_to_store = {
    "token_acquired_at": datetime.utcnow()
}

# Parse from string if needed
if isinstance(token_acquired_at, str):
    token_acquired_at = datetime.fromisoformat(token_acquired_at)
```

### Number Handling
```python
# Store as integer
"expires_in": 3600

# Validate before use
if isinstance(expires_in, str):
    expires_in = int(expires_in)
```

## Best Practices

### Do
- Use appropriate types for data
- Convert types explicitly when needed
- Validate types before database operations
- Use datetime objects for timestamps

### Don't
- Mix string and number types for same field
- Store timestamps as strings unnecessarily
- Assume types without validation
- Use ambiguous types (e.g., "123" vs 123)

