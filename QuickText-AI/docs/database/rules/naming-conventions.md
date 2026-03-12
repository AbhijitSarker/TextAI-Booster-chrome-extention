# Database Naming Conventions

## Collection Names
- Use **singular lowercase** names: `speakpad` (not `speakpads`)
- Collection names should be descriptive of their purpose
- Keep names short but clear

## Document Field Names
- Use **snake_case** for all field names: `user_info`, `access_token`, `token_acquired_at`
- Be descriptive: `token_acquired_at` not `timestamp`
- Use consistent naming across documents

## Nested Object Fields
- Use **snake_case** for nested object fields: `user_info.email`, `user_info.first_name`
- Prefix with parent object name when appropriate: `user_info.*` for user data
- Keep nesting levels reasonable (max 2-3 levels)

## Index Names
- Indexes are created implicitly by MongoDB
- Use descriptive field names for indexed fields
- Compound indexes: `{"user_info.uuid": 1, "token_acquired_at": -1}`

## Examples

### Good Naming
```python
{
    "user_info": {
        "email": "user@example.com",
        "first_name": "John"
    },
    "access_token": "...",
    "token_acquired_at": datetime.utcnow()
}
```

### Bad Naming
```python
{
    "userInfo": {...},        # Should be snake_case
    "accessToken": "...",     # Should be snake_case
    "timestamp": datetime     # Should be descriptive
}
```

## Consistency Rules
- Always use snake_case
- Always use descriptive names
- Always use consistent prefixes for related fields
- Never use camelCase or PascalCase

