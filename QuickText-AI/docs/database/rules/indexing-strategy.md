# Indexing Strategy

## Current Indexes

### Default Index
- **`_id`**: Automatic primary key index (always present)

### Query-Based Indexes
- **Sort Index**: Queries sort by `token_acquired_at` descending
  - Pattern: `sort=[("token_acquired_at", -1)]`
  - Purpose: Get latest token for user

## When to Add Indexes

### Add Indexes For
- Fields used in `find()` queries: `user_info.uuid`, `user_info.id`
- Fields used in `sort()` operations: `token_acquired_at`
- Compound queries: Multiple fields in query

### Current Query Patterns
```python
# Query by UUID or ID
query = {
    "$or": [
        {"user_info.uuid": uuid},
        {"user_info.id": host_id}
    ]
}
# Sort by token_acquired_at descending
collection.find_one(query, sort=[("token_acquired_at", -1)])
```

## Index Creation

### Explicit Index Creation (Future)
```python
# Create index on user_info.uuid
collection.create_index("user_info.uuid")

# Create compound index
collection.create_index([
    ("user_info.uuid", 1),
    ("token_acquired_at", -1)
])
```

## Index Considerations

### Performance
- Indexes speed up queries but slow down writes
- Only create indexes for frequently queried fields
- Monitor query performance

### Storage
- Indexes consume storage space
- Compound indexes use more space
- Balance between performance and storage

## Best Practices

### Do
- Create indexes for frequently queried fields
- Use compound indexes for multi-field queries
- Monitor index usage and performance
- Remove unused indexes

### Don't
- Create indexes on rarely queried fields
- Create too many indexes (slows writes)
- Create indexes without testing performance impact

## Future Indexes

### Recommended Indexes
- **`user_info.uuid`**: For webhook lookups
- **`user_info.id`**: For user ID lookups
- **Compound**: `[("user_info.uuid", 1), ("token_acquired_at", -1)]`

### Implementation
Add indexes via migration script or application initialization:
```python
# In application startup
collection.create_index("user_info.uuid")
collection.create_index("user_info.id")
collection.create_index([("user_info.uuid", 1), ("token_acquired_at", -1)])
```

