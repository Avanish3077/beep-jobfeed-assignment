# Implementation Notes
- Fixed case-sensitive city alias lookup by normalizing dictionary keys at lookup.
- Fixed experience parsing to return the minimum number of years.
- Fixed duplicate detection using normalized company, title and city values.
- Added case-insensitive search, city filtering and newest-first sorting.
- Implemented FastAPI endpoints for jobs and available cities.
- Built an optional mobile-first React interface with live filtering.
- All 10 Python tests passed; original tests remain unchanged.
- Resolved Node.js compatibility and dependency installation issues; frontend build and lint passed.
- Used ChatGPT for debugging, implementation and testing guidance; hidden tests remain unverified.