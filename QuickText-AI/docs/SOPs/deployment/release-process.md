# Release Process

## Overview

This document outlines the process for releasing new versions of SpeakPad Backend.

## Pre-Release Checklist

### Code Quality
- [ ] All tests pass
- [ ] Code reviewed and approved
- [ ] No known critical bugs
- [ ] Documentation updated

### Configuration
- [ ] Environment variables documented
- [ ] Docker image builds successfully
- [ ] Dependencies up to date
- [ ] Version numbers updated

### Testing
- [ ] Manual testing completed
- [ ] Integration tests pass
- [ ] Performance tested
- [ ] Security reviewed

## Release Steps

### 1. Version Bump
- Update version in `pyproject.toml`
- Update version in `README.md` (if applicable)
- Create git tag: `git tag v0.0.22`

### 2. Build and Test
```bash
# Build Docker image
docker compose build

# Test locally
docker compose up
```

### 3. Update Changelog
- Add release notes to `docs/changelog.md`
- Document new features, fixes, changes
- Include migration notes if needed

### 4. Create Release
- Push tags: `git push origin --tags`
- Create release on GitHub/GitLab
- Add release notes
- Attach artifacts if needed

### 5. Deploy
- Deploy to staging first
- Verify staging deployment
- Deploy to production
- Monitor for issues

## Deployment Environments

### Development
- **Purpose**: Local development
- **Deployment**: `docker compose up`
- **Database**: Local MongoDB

### Staging (Future)
- **Purpose**: Pre-production testing
- **Deployment**: Container orchestration
- **Database**: Staging MongoDB instance

### Production (Future)
- **Purpose**: Live service
- **Deployment**: Container orchestration
- **Database**: Production MongoDB (Atlas)
- **Monitoring**: Enabled

## Rollback Procedure

### If Issues Detected
1. Identify the issue
2. Check logs for errors
3. Decide: fix forward or rollback
4. If rollback: follow rollback procedure
5. Document issue and resolution

### Rollback Steps
1. Revert to previous version
2. Redeploy previous Docker image
3. Verify service restored
4. Investigate issue
5. Fix and retest before redeploy

## Post-Release

### Verification
- [ ] Health check passes
- [ ] Key endpoints working
- [ ] No errors in logs
- [ ] Monitoring shows normal metrics

### Monitoring
- Monitor error rates
- Check response times
- Verify bot processes
- Watch for anomalies

### Documentation
- Update deployment docs if needed
- Document any issues encountered
- Update runbooks if procedures changed

## Release Notes Template

```markdown
## Version X.Y.Z - YYYY-MM-DD

### Added
- New feature 1
- New feature 2

### Changed
- Changed behavior 1
- Updated dependency

### Fixed
- Bug fix 1
- Bug fix 2

### Security
- Security fix (if applicable)
```

## Best Practices

### Do
- Test thoroughly before release
- Deploy to staging first
- Monitor after deployment
- Document all changes
- Communicate releases

### Don't
- Release on Fridays (unless critical)
- Skip testing
- Deploy without backup plan
- Ignore monitoring alerts
- Release breaking changes without notice

