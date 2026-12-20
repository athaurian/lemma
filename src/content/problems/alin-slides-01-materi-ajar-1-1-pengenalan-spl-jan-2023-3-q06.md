---
id: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Pengenalan Sistem Persamaan Linear (Materi Ajar 1_1, Jan 2023)"
paper_slug: "alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3"
question_number: 6
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-01-materi-ajar-1-1-pengenalan-spl-jan-2023-3-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/01_Materi Ajar 1_1 Pengenalan SPL Jan 2023 (3).pptx (slide 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Pengenalan SPL deck."
---

## Problem

Tentukan penyelesaian sistem persamaan linear berikut dengan metode geometris.

a. $2x + y = 4$ dan $x - y = 2$

b. $2x + y = 2$ dan $4x + 2y = 4$

## Hint

Draw each line from its intercepts. Compare the slopes: equal slopes with equal intercepts mean coincident lines, equal slopes with different intercepts mean parallel lines.

## Solution

**a.** The line $2x + y = 4$ has intercepts $(0, 4)$ and $(2, 0)$. The line $x - y = 2$ has intercepts $(0, -2)$ and $(2, 0)$. Both lines pass through $(2, 0)$, and adding the equations gives $3x = 6$, so $x = 2$ and $y = 0$. The lines meet in exactly one point, so the system has the unique solution $(2, 0)$.

**b.** The second equation is twice the first, $4x + 2y = 2(2x + y) = 4$, so both equations describe the same line with intercepts $(0, 2)$ and $(1, 0)$. The lines coincide, so the system has infinitely many solutions: every $(x, y)$ with $2x + y = 2$.
