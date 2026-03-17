# Specification

## Summary
**Goal:** Build TournaTrak, a tournament tracking app for managing student participation records with a bold dark navy and gold sporty theme.

**Planned changes:**
- Backend: Single Motoko actor with stable storage implementing CRUD for Students (name, grade/class, optional contact), Tournaments (name, sport/category, date, location), and Participation Records (student-tournament link with rank, optional score, optional notes); support queries by student ID and tournament ID
- Dashboard page with stat cards (total students, tournaments, participations) and a recent activity feed of the 5 latest participation records
- Students management page with searchable/filterable card/table list, add/edit/delete via modal form, and navigation to Student Profile view
- Student Profile view showing all tournaments a student participated in with rank and score, plus summary stats (total participations, best rank)
- Tournaments management page with card/table list, add/edit/delete via modal form, and navigation to Tournament Detail view
- Tournament Detail view showing all participating students sorted by rank as a leaderboard
- Participation Records page with dropdowns to select student and tournament, fields for rank/score/notes, filterable records list, and delete action
- Consistent dark navy and gold theme with bold typography, card-based layouts, and trophy/medal iconography across all pages
- Header banner image and app logo displayed in the app layout as static assets
