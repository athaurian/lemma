# 0004. Course expansion and the course switcher

- Status: accepted
- Date: 2026-12-18
- Deciders: user, agent
- Related: `src/lib/courses.ts`, `pipeline/taxonomy.json`, `pipeline/scope.md`, `architecture/specs/requirements.md`

## Context

The source archive gained semester 2 material on 2026-12-18. Two Drive mirrors under `npc-guide/semester-2/` and `previous-years/ik-22/semester-2/` carry quizzes, exams, lesson plans, teaching slides, and asistensi sets for Aljabar Linear, Kalkulus 2, and Matematika Diskrit 2, and `textbooks/` carries Anton 11e, Varberg 9e, and Rosen 7e international for them. Each course has a current BRP with a topic list and a weekly plan.

The site modeled the course as a union type and a names record in `src/lib/problems.ts`, and repeated the two ids in the routes, the client script, and the switcher. Adding a course meant finding every repetition, and the nav-bar switcher had one link per course, which does not scale past two.

## Decision

### Course registry

`src/lib/courses.ts` stores one table of courses with an id, a display name, and a semester. The module stays free of `astro:content` imports because client scripts import it. `Course` and `COURSE_NAMES` move there, and `src/lib/problems.ts` re-exports them, which leaves existing imports unchanged.

| Id | Name | Semester | Scope |
| --- | --- | --- | --- |
| `calc1` | Calculus 1 | 1 | Post-midterm weeks |
| `dm1` | Discrete Mathematics 1 | 1 | Post-midterm weeks |
| `alin` | Linear Algebra | 2 | Full semester |
| `calc2` | Calculus 2 | 2 | Full semester |
| `dm2` | Discrete Mathematics 2 | 2 | Full semester |

Problem ids keep the course id as their prefix, which means `courseOfId` reads the registry instead of a local list.

### Semester boundary

`calc1` and `dm1` track a live semester, because their scope stays post-midterm. The three semester 2 courses cover week 1 through the final exam, because the archive contains material from earlier offerings and no live teaching plan exists yet. Each course keeps its UTS week as a term boundary for the `term` field only.

### Switcher

`CourseViewTabs.astro` replaces the per-course links with a `<details>` disclosure menu. The summary names the active course and carries the active border, and the panel groups every registry course under a semester heading. Native summary toggling keeps it usable without client script, and a later semester appends one group.

### Visibility

All five courses are visible after this change. A course with no extracted problems renders the same pages with zero states. The question browser shows "No problems have been transcribed yet for this course.", the papers index shows its existing empty line, and the topics index lists the taxonomy topics with zero counts.

## Consequences

- `pipeline/taxonomy.json` moves to version 2 with 19 new topic slugs: 8 for `alin`, 7 for `calc2`, and 4 for `dm2`, in each BRP's weekly order with English and Indonesian aliases.
- `COURSES` in `pipeline/lib/problem_schema.mjs` gains the three ids, and the problem frontmatter validator accepts them.
- The home page groups course cards by semester, and the meta description and the requirement spec name all five courses.
- Course ids and names are permanent in problem ids, URLs, and the taxonomy, which means a later rename is a data migration.
- Extraction volume is the largest consequence. Full-semester coverage for three courses roughly doubles the corpus, and `calc2` weeks 1-2 repeat the derivative and integral techniques that `calc1` already covers, which means the `duplicate_of` and `also_appeared_in` fields carry the overlap.

## Alternatives considered

- Post-midterm scope for the new courses, matching the existing invariant, would have cut the extraction set by about half. The user chose full semester because the archive contains past-year material for courses the student is about to take.
- A JavaScript menu in `browser.ts` would add click-outside close behavior, at the cost of client script for a control that requires only native disclosure.
- A native `<select>` also runs without script, but its dropdown list cannot carry the hairline border and semester headings that the design system uses.
- Hiding the new courses until the first extraction batch lands would keep the live site at two courses. The user chose to publish the zero states instead, which means the scope expansion is visible immediately.