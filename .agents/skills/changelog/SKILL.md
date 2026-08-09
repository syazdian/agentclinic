---
name: changelog
description: >-
  Maintains and updates CHANGELOG.md in the project root with date-based headings and concise bullet points.
  Use this skill whenever the user asks to update the changelog, generate a changelog from git commits,
  or perform pre-merge changelog updates.
---

# Changelog Maintenance Skill

Use this skill to create, update, and maintain `CHANGELOG.md` at the root of the project before merging feature branches or completing phases.

## Workflow Instructions

1. **Locate or Create `CHANGELOG.md`**:
   - Check if `CHANGELOG.md` exists in the project root.
   - If `CHANGELOG.md` does not exist, inspect git commits (`git log --date=short --pretty=format:"%ad - %s"`) and generate an initial `CHANGELOG.md` grouped under date headings (`## YYYY-MM-DD`).

2. **Inspect Unreleased Changes & Recent Commits**:
   - Run `git status` and `git log -n 10 --oneline` to review all recent modifications, added features, bug fixes, refactorings, or specification updates.

3. **Update `CHANGELOG.md`**:
   - Ensure the entry is placed under today's date heading (`## YYYY-MM-DD`).
   - If today's date heading already exists, append concise, high-level bullet points under that date section.
   - If today's date heading does not exist, insert `## YYYY-MM-DD` directly below `# Changelog` header.
   - Keep bullet points clear, focusing on key features, fixes, and architecture/spec changes.

4. **Validation**:
   - Confirm `CHANGELOG.md` is formatted in valid markdown with clean line breaks and correct GitHub-style headings.
