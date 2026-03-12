# Current Database Schema

## Database System
- **Type**: MongoDB (NoSQL document database)
- **Database Name**: `speakpad`
- **Collection Name**: `speakpad`
- **Client**: PyMongo

## Collection Schema

### `speakpad` Collection

Stores user authentication tokens and user information from Zoom OAuth.

#### Document Structure

```javascript
{
  "_id": ObjectId,                    // MongoDB auto-generated ID
  "user_info": {                      // Zoom user information object
    "id": String,                     // Zoom user ID
    "uuid": String,                   // Zoom user UUID
    "email": String,                  // User email address
    "first_name": String,             // User first name
    "last_name": String,              // User last name
    "display_name": String,           // Display name
    "type": Number,                   // User type (1 = Basic, 2 = Licensed, etc.)
    "role_name": String,              // User role name
    "pmi": Number,                    // Personal Meeting ID
    "use_pmi": Boolean,               // Use PMI for meetings
    "personal_meeting_url": String,   // Personal meeting URL
    "timezone": String,               // User timezone
    "verified": Number,                // Email verification status
    "dept": String,                   // Department
    "created_at": String,             // Account creation date
    "last_login_time": String,        // Last login timestamp
    "last_client_version": String,    // Last client version used
    "language": String,               // Language preference
    "phone_country": String,          // Phone country code
    "phone_number": String,           // Phone number
    "status": String,                 // Account status (active, inactive, etc.)
    "job_title": String,              // Job title
    "location": String,               // Location
    "login_types": [Number],         // Array of login types
    "role_id": String,               // Role ID
    "account_id": String,             // Account ID
    "account_number": Number,         // Account number
    "cluster": String                 // Data center cluster
  },
  "access_token": String,             // Zoom OAuth access token
  "refresh_token": String,           // Zoom OAuth refresh token
  "expires_in": Number,              // Token expiration time in seconds
  "token_acquired_at": DateTime      // UTC timestamp when token was acquired
}
```

## Field Descriptions

### Top-Level Fields

- **`_id`**: MongoDB ObjectId, auto-generated unique identifier
- **`user_info`**: Nested object containing all Zoom user profile information
- **`access_token`**: OAuth access token for Zoom API calls (JWT string)
- **`refresh_token`**: OAuth refresh token for obtaining new access tokens
- **`expires_in`**: Number of seconds until access token expires (typically 3600)
- **`token_acquired_at`**: UTC datetime when tokens were acquired/refreshed

### User Info Fields

- **`id`**: Primary identifier for user lookups
- **`uuid`**: Alternative identifier used in webhooks
- **`email`**: Primary email address (used for notifications)
- **`first_name`**, **`last_name`**: User's name
- **`display_name`**: Name displayed in meetings
- **`type`**: User account type (1=Basic, 2=Licensed, etc.)
- **`status`**: Account status (active, inactive, pending, etc.)

## Indexes

### Current Indexes
- **Default**: `_id` (automatic primary key)
- **Query Index**: Sort by `token_acquired_at` descending for latest token

### Query Patterns
```python
# Find user by UUID or host ID
query = {
    "$or": [
        {"user_info.uuid": uuid},
        {"user_info.id": host_id}
    ]
}
collection.find_one(query, sort=[("token_acquired_at", -1)])
```

## Data Relationships

### No Foreign Keys
- MongoDB is schema-less
- No formal relationships between collections
- All data in single collection

### Implicit Relationships
- User tokens linked to Zoom user via `user_info.id` or `user_info.uuid`
- Multiple token records possible per user (sorted by `token_acquired_at`)

## Constraints

### Application-Level Constraints
- `access_token` and `refresh_token` must be present
- `expires_in` must be a positive integer
- `token_acquired_at` must be a valid datetime
- `user_info.email` used for email notifications

### Validation
```python
if not (token_acquired_at and expires_in and access_token and refresh_token):
    return {"error": "Incomplete token data"}
```

## Sample Document

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "user_info": {
    "id": "abc123xyz",
    "uuid": "user-uuid-123",
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "display_name": "John Doe",
    "type": 2,
    "status": "active"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "refresh_token_string_here",
  "expires_in": 3600,
  "token_acquired_at": ISODate("2024-02-04T12:00:00Z")
}
```

