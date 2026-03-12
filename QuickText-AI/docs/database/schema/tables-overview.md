# Database Tables Overview

## Database: MongoDB

### Collection: `speakpad`

**Purpose**: Stores Zoom OAuth user tokens and user profile information

**Primary Use**: 
- Lookup user tokens for webhook processing
- Store OAuth tokens for API authentication
- Track token expiration and refresh

**Key Fields**:
- `user_info`: Zoom user profile data
- `access_token`: OAuth access token
- `refresh_token`: OAuth refresh token
- `token_acquired_at`: Token acquisition timestamp

**Query Patterns**:
- Find by `user_info.uuid` or `user_info.id`
- Sort by `token_acquired_at` descending for latest token

**Notes**: 
- MongoDB is schema-less (no formal tables)
- Single collection stores all user token data
- Multiple documents per user possible (latest used)

