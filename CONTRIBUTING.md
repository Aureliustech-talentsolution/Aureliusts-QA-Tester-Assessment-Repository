# Contributing to QA Assessment Project

## ⚠️ Important Notice

This repository contains a **QA Assessment Application** with **intentionally planted bugs** for testing purposes.

## For QA Candidates

If you are taking the QA assessment:
- **DO NOT** fix bugs or submit pull requests
- **DO NOT** modify the application code
- Follow the assessment instructions in the README.md
- Submit your findings using the provided templates

## For Maintainers

If you are maintaining this assessment:

### Adding New Bugs
- Ensure bugs are realistic and commonly found in production
- Document the bug type and expected difficulty level
- Add comments in code indicating intentional bugs
- Update the internal bug list for evaluators

### Updating the Assessment
- Test all functionality after changes
- Ensure all templates are up to date
- Verify setup instructions work on fresh environments
- Update difficulty expectations if needed

### Security Considerations
- Keep intentional security bugs realistic but not exploitable
- Ensure no real sensitive data is exposed
- Regularly update dependencies for security patches
- Review hardcoded secrets periodically

## Bug Categories

Current intentional bugs include:
- **Critical**: Data persistence issues, security vulnerabilities
- **High**: Search functionality, validation failures
- **Medium**: UI/UX issues, performance problems
- **Low**: Cosmetic issues, minor inconsistencies

## Testing the Assessment

Before releasing updates:
1. Run `npm run install-deps`
2. Run `npm run dev`
3. Test all major workflows
4. Verify intentional bugs are working
5. Test on multiple browsers if possible

## Questions

For questions about maintaining this assessment, contact the assessment team.