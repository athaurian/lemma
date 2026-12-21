---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 1
question_label: "Persamaan garis dengan SPL"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-4-rhkd-lsspkt-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (p. 6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide states the line through (1, 3) and (5, 2) but its worked solution substitutes (1, 5) and (3, 11) and concludes y = 3x + 2. This entry solves the stated problem."
---

## Problem

Tentukan persamaan garis melalui $(1, 3)$ dan $(5, 2)$.

## Hint

Write the line as $y = ax + b$. Each point gives one linear equation in the two unknowns $a$ and $b$.

## Solution

Substitute the two points into $y = ax + b$:

$$a + b = 3, \qquad 5a + b = 2.$$

Subtracting the first equation from the second gives $4a = -1$, so $a = -\frac{1}{4}$ and $b = 3 - a = \frac{13}{4}$.

$$\boxed{y = -\frac{1}{4}x + \frac{13}{4}}$$

Check: at $x = 1$, $-\frac{1}{4} + \frac{13}{4} = 3$, and at $x = 5$, $-\frac{5}{4} + \frac{13}{4} = 2$.
