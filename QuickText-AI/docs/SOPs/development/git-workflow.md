# Git Workflow

## Branch Strategy

### Main Branch
- **Name**: `main` (or `master`)
- **Purpose**: Production-ready code
- **Protection**: No direct commits, PR required

### Feature Branches
- **Naming**: `feature/description` or `fix/description`
- **Purpose**: New features or bug fixes
- **Lifecycle**: Create → Develop → PR → Merge → Delete

### Hotfix Branches
- **Naming**: `hotfix/description`
- **Purpose**: Critical production fixes
- **Lifecycle**: Create from main → Fix → PR → Merge → Delete

## Workflow

### 1. Create Feature Branch
```bash
git checkout main
git pull origin main
git checkout -b feature/my-feature
```

### 2. Make Changes
```bash
# Make code changes
git add .
git commit -m "feat: add new endpoint"
```

### 3. Push and Create PR
```bash
git push origin feature/my-feature
# Create PR on GitHub/GitLab
```

### 4. Review and Merge
- Address review comments
- Update PR
- Merge after approval
- Delete branch

## Commit Messages

### Format
```
type: brief description

Detailed explanation if needed
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Test additions/changes
- `chore`: Maintenance tasks

### Examples
```
feat: add transcript processing endpoint

Adds POST /process-transcript endpoint that processes
transcript files and generates summaries.

fix: handle expired tokens in webhook handler

Automatically refreshes tokens when expired before
making Zoom API calls.

docs: update API endpoint documentation

Updates server-endpoints.md with new endpoint details.
```

## Pull Request Process

### PR Description Template
```markdown
## Description
[What changes were made]

## Related Issue
[Link to issue if applicable]

## Testing
[How was this tested]

## Checklist
- [ ] Code follows standards
- [ ] Tests added/updated
- [ ] Documentation updated
```

### Review Requirements
- At least one approval required
- All CI checks must pass
- No merge conflicts
- Documentation updated

## Best Practices

### Do
- Create feature branches for changes
- Write clear commit messages
- Keep PRs focused and small
- Update documentation
- Test before pushing

### Don't
- Commit directly to main
- Force push to shared branches
- Commit secrets or credentials
- Leave TODO comments without issues
- Merge without review

## Branch Naming

### Patterns
- `feature/endpoint-name`
- `fix/bug-description`
- `hotfix/critical-fix`
- `docs/documentation-update`
- `refactor/module-name`

### Examples
- `feature/transcript-processing`
- `fix/token-refresh-error`
- `hotfix/webhook-timeout`
- `docs/api-documentation`

## Merge Strategy

### Squash and Merge (Recommended)
- Combines all commits into one
- Clean history
- Use for feature branches

### Merge Commit
- Preserves commit history
- Use for important features
- Creates merge commit

### Rebase and Merge
- Linear history
- Use for small changes
- Requires force push (use carefully)

