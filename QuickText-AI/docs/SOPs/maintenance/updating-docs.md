# Updating Documentation

## When to Update Documentation

### Always Update
- New API endpoints added
- Database schema changes
- Architecture changes
- New features added
- Configuration changes

### Should Update
- Bug fixes that change behavior
- Performance improvements
- Security changes
- Dependency updates

### Optional Updates
- Code refactoring (if structure changes)
- Minor bug fixes
- Internal improvements

## What to Update

### API Changes
- **Files**: `docs/api/endpoints/server-endpoints.md`
- **Also**: `docs/api/contracts/api-overview.md` if needed
- **When**: New endpoints, changed endpoints, removed endpoints

### Database Changes
- **Files**: `docs/database/schema/current-schema.md`, `docs/database/schema/data-dictionary.md`
- **Also**: `docs/database/migrations/migration-history.md`
- **When**: Schema changes, new fields, removed fields

### Architecture Changes
- **Files**: `architecture/*.md` files
- **Also**: Create ADR if major change
- **When**: New components, changed patterns, infrastructure changes

### Feature Changes
- **Files**: `docs/features/[feature-name]/specification.md`
- **Also**: Create new feature spec if new feature
- **When**: New features, major feature changes

### Code Standards
- **Files**: `docs/standards/*.md`, `.cursor/rules/*.mdc`
- **When**: New patterns, changed conventions

## Update Process

### 1. Identify Changes
- Review code changes
- Identify affected documentation
- List files to update

### 2. Update Documentation
- Edit relevant files
- Keep existing valuable content
- Add new information
- Remove outdated information

### 3. Review
- Review for accuracy
- Check for completeness
- Verify examples work
- Ensure consistency

### 4. Commit
- Commit with documentation
- Use `docs:` commit prefix
- Link to related code changes

## Documentation Update Checklist

### For API Changes
- [ ] Update endpoint documentation
- [ ] Add request/response examples
- [ ] Update error responses
- [ ] Check API overview if needed

### For Database Changes
- [ ] Update schema documentation
- [ ] Update data dictionary
- [ ] Add migration history entry
- [ ] Update tables overview

### For Architecture Changes
- [ ] Update system architecture
- [ ] Update application architecture
- [ ] Update data flow if needed
- [ ] Create ADR if major change

### For Feature Changes
- [ ] Update feature specification
- [ ] Update API docs if endpoints changed
- [ ] Update architecture if structure changed
- [ ] Update changelog

## Using Cursor for Updates

### Full Documentation Sync
```
Sync all docs with current code
```

### Specific File Update
```
Update docs/api/endpoints/server-endpoints.md documentation
```

### After Feature Completion
```
Document the meeting-bot feature
```

## Best Practices

### Do
- Update docs with code changes
- Keep docs current and accurate
- Use examples from actual code
- Review before committing

### Don't
- Leave outdated documentation
- Skip documentation updates
- Write docs that don't match code
- Forget to update related docs

## Documentation Standards

### Accuracy
- Code is source of truth
- Docs must match code behavior
- Update docs when code changes
- Remove outdated information

### Completeness
- Document all public APIs
- Document all major features
- Document architecture decisions
- Document configuration options

### Clarity
- Use clear language
- Include examples
- Explain why, not just what
- Use consistent formatting

