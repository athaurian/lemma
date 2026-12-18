# 0003. Paper type taxonomy

- Status: accepted
- Date: 2026-12-18
- Deciders: user, agent
- Related: `pipeline/SCHEMA.md`, `pipeline/scope.md`

## Context

Every problem carries `assessment_type`, and a paper takes its type from its problems. The enum had five values, with `other` as the catch-all that merged textbook exercise sets, lecture notes, and slide decks into one bucket. Of 107 papers, 59 contained `other` problems. The papers index had no type column, sorted by year before type, and the browser type filter had no icons. With most papers in one bucket, neither sorting nor icons could help navigation.

## Decision

The type set and listing order are:

| Type | Label | Icon | Assigned to | Papers |
| --- | --- | --- | --- | --- |
| `uas` | Final | GraduationCap | Final exams | 7 |
| `uts` | Midterm | ClipboardList | Midterm exams | 0 |
| `quiz` | Quiz | CircleQuestionMark | Quizzes | 24 |
| `worksheet` | Worksheet | SquarePen | Worksheets and graded assignments | 20 |
| `textbook` | Textbook | BookOpen | Textbook exercise sets and chapter reviews | 40 |
| `notes` | Notes | NotebookPen | Lecture-note sources | 2 |
| `slides` | Slides | Presentation | Slide decks | 14 |
| `other` | Other | FileText | Fallback, unused | 0 |

Paper listings sort by type first, then year descending, then title. The question jump list groups by paper type. The legacy `exam` filter key still expands to `uas` and `uts` so old URLs and saved preferences keep working.

## Consequences

- 59 papers were re-tagged, and 2,734 problem files changed because the type is stored per problem.
- The resulting paper counts are 40 textbook and 14 slides, plus 2 notes and 3 worksheet.
- Every paper has exactly one type. The previously mixed `calc1-slides-08-aplikasi-integral` is uniformly `slides`.
- Slug prefixes do not predict type. The `dm1-notes-*` and `calc1-notes-varberg-*` papers contain textbook content.
- The type filter lists one row per type, each with its icon, and the papers index shows the type as a column.

## Alternatives considered

- Keeping the four types leaves more than half the papers under one icon.
- Adding an `assignment` type for the three tugas papers would have grown the taxonomy for three entries. `worksheet` already covers assignments in `pipeline/scope.md`.
- Paper-level metadata would avoid the per-problem duplication, but the type is stored in the problem frontmatter and the content collection has no separate paper entry.
