# Data Dictionary

## Collection: `speakpad`

### Field Definitions

#### `_id`
- **Type**: ObjectId
- **Required**: Yes (auto-generated)
- **Description**: MongoDB unique document identifier
- **Example**: `ObjectId("507f1f77bcf86cd799439011")`

#### `user_info`
- **Type**: Object (nested document)
- **Required**: Yes
- **Description**: Complete Zoom user profile information from `/v2/users/me` API
- **Nested Fields**: See user_info fields below

#### `user_info.id`
- **Type**: String
- **Required**: Yes
- **Description**: Zoom user ID, used for user lookups
- **Example**: `"abc123xyz"`
- **Used In**: Webhook user matching

#### `user_info.uuid`
- **Type**: String
- **Required**: Yes
- **Description**: Zoom user UUID, alternative identifier
- **Example**: `"user-uuid-123"`
- **Used In**: Webhook user matching

#### `user_info.email`
- **Type**: String
- **Required**: Yes
- **Description**: User email address
- **Example**: `"user@example.com"`
- **Used In**: Email notifications, user identification

#### `user_info.first_name`
- **Type**: String
- **Required**: No
- **Description**: User's first name
- **Example**: `"John"`

#### `user_info.last_name`
- **Type**: String
- **Required**: No
- **Description**: User's last name
- **Example**: `"Doe"`

#### `user_info.display_name`
- **Type**: String
- **Required**: No
- **Description**: Name displayed in meetings
- **Example**: `"John Doe"`

#### `user_info.type`
- **Type**: Number
- **Required**: No
- **Description**: User account type (1=Basic, 2=Licensed, 3=On-prem)
- **Example**: `2`

#### `user_info.status`
- **Type**: String
- **Required**: No
- **Description**: Account status (active, inactive, pending)
- **Example**: `"active"`

#### `access_token`
- **Type**: String (JWT)
- **Required**: Yes
- **Description**: Zoom OAuth access token for API authentication
- **Example**: `"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."`
- **Security**: Sensitive, never log or expose
- **Expiry**: See `expires_in`

#### `refresh_token`
- **Type**: String
- **Required**: Yes
- **Description**: OAuth refresh token for obtaining new access tokens
- **Example**: `"refresh_token_string_here"`
- **Security**: Sensitive, never log or expose
- **Usage**: Used to refresh expired access tokens

#### `expires_in`
- **Type**: Number (integer)
- **Required**: Yes
- **Description**: Number of seconds until access token expires
- **Example**: `3600` (1 hour)
- **Typical Value**: 3600 seconds (1 hour)
- **Usage**: Calculate expiry: `token_acquired_at + timedelta(seconds=expires_in)`

#### `token_acquired_at`
- **Type**: DateTime (UTC)
- **Required**: Yes
- **Description**: UTC timestamp when tokens were acquired or last refreshed
- **Example**: `ISODate("2024-02-04T12:00:00Z")`
- **Format**: ISO 8601 datetime string or Python datetime object
- **Usage**: Calculate token expiry, sort for latest token

## Field Usage Patterns

### Required Fields for Token Lookup
- `user_info.uuid` OR `user_info.id`
- `access_token`
- `refresh_token`
- `expires_in`
- `token_acquired_at`

### Optional but Common Fields
- `user_info.email` (used for notifications)
- `user_info.first_name`, `user_info.last_name`
- Other `user_info.*` fields from Zoom API

## Data Validation Rules

### Application-Level Validation
```python
# Required fields check
if not (token_acquired_at and expires_in and access_token and refresh_token):
    raise ValueError("Incomplete token data")

# User identification check
if not (user_info.get("uuid") or user_info.get("id")):
    raise ValueError("Missing user identifier")
```

### Type Validation
- `expires_in`: Must be positive integer
- `token_acquired_at`: Must be valid datetime (UTC)
- `access_token`, `refresh_token`: Must be non-empty strings

## Notes

- MongoDB is schema-less, so fields may vary
- Additional `user_info` fields may exist from Zoom API
- Fields are added/updated based on Zoom API response
- No database-level constraints (validation in application code)

