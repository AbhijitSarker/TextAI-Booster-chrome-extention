# API Versioning Policy

## Current Status

- **Versioning**: Not implemented
- **All Endpoints**: Unversioned (no `/v1/` prefix)
- **Base Path**: Direct paths (e.g., `/join`, `/process-transcript`)

## Versioning Strategy (Future)

### URL Versioning
- Use URL path versioning: `/api/v1/join`, `/api/v2/join`
- Version in URL path, not headers
- Default to latest version if unspecified

### Version Format
- **Format**: `v1`, `v2`, `v3`, etc.
- **Example**: `/api/v1/join`, `/api/v2/process-transcript`

## When to Version

### Breaking Changes Require New Version
- Removing endpoints
- Changing request/response structure
- Changing authentication requirements
- Removing required parameters

### Non-Breaking Changes Don't Require Version
- Adding optional parameters
- Adding new endpoints
- Adding response fields
- Performance improvements

## Version Lifecycle

### Version Support
- Support multiple versions simultaneously
- Maintain backward compatibility
- Document deprecation timeline

### Deprecation Process
1. Announce deprecation (3+ months notice)
2. Mark endpoints as deprecated
3. Provide migration guide
4. Sunset after grace period

## Migration Strategy

### Client Migration
- Provide migration guides
- Support both versions during transition
- Clear deprecation timeline

### Server Migration
- Maintain multiple route handlers
- Share service layer code
- Version-specific validation if needed

## Examples (Future)

### Versioned Endpoint
```
GET /api/v1/join
GET /api/v2/join  # New version with changes
```

### Deprecated Endpoint
```json
{
    "status": "deprecated",
    "message": "This endpoint is deprecated. Use /api/v2/join instead.",
    "deprecated_until": "2024-06-01"
}
```

## Best Practices

### Do
- Version when making breaking changes
- Maintain backward compatibility
- Provide clear migration paths
- Document version differences

### Don't
- Version for every change
- Break existing clients unnecessarily
- Remove versions abruptly
- Create too many versions

