# Code Review Process

## Overview

Code reviews ensure code quality, consistency, and knowledge sharing. All code changes should be reviewed before merging.

## Review Checklist

### Functionality
- [ ] Code works as intended
- [ ] Edge cases handled
- [ ] Error handling implemented
- [ ] No breaking changes (or documented)

### Code Quality
- [ ] Follows coding standards (see `docs/standards/`)
- [ ] No code duplication
- [ ] Functions are focused and single-purpose
- [ ] Variable names are descriptive
- [ ] Comments explain why, not what

### Architecture
- [ ] Follows architectural patterns
- [ ] Proper layer separation
- [ ] No circular dependencies
- [ ] Services are independent

### Security
- [ ] No hardcoded secrets
- [ ] Input validation implemented
- [ ] Error messages don't expose internals
- [ ] Authentication/authorization correct

### Testing
- [ ] Manual testing completed
- [ ] Edge cases tested
- [ ] Error scenarios tested
- [ ] Integration tested if applicable

### Documentation
- [ ] Code comments added where needed
- [ ] API documentation updated (if applicable)
- [ ] Architecture docs updated (if applicable)

## Review Process

### 1. Create Pull Request
- Create feature branch
- Make changes
- Push to remote
- Create PR with description

### 2. Self-Review
- Review your own changes first
- Run tests
- Check for obvious issues
- Update documentation

### 3. Request Review
- Assign reviewers
- Add context in PR description
- Link related issues
- Mark as ready for review

### 4. Review Feedback
- Address all comments
- Ask for clarification if needed
- Update code and documentation
- Re-request review when ready

### 5. Approval and Merge
- Get approval from reviewers
- Ensure CI checks pass
- Merge to main branch
- Delete feature branch

## Review Guidelines

### For Reviewers
- Be constructive and respectful
- Explain reasoning for suggestions
- Approve if changes are good
- Request changes if issues found

### For Authors
- Respond to all comments
- Don't take feedback personally
- Ask questions if unclear
- Thank reviewers

## Common Issues

### Code Style
- Inconsistent naming
- Missing type hints
- Poor error handling
- Missing comments

### Architecture
- Wrong layer usage
- Circular dependencies
- Tight coupling
- Missing abstractions

### Security
- Exposed secrets
- Missing validation
- Unsafe operations
- Poor error messages

## Best Practices

### Do
- Review promptly
- Provide specific feedback
- Suggest improvements
- Approve when ready

### Don't
- Nitpick unnecessarily
- Block on style preferences
- Approve without reviewing
- Merge without approval

