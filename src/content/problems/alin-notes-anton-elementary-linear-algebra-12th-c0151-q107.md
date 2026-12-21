---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q107.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. 157)"
rubric_files: []
has_diagram: false
---

## Problem

27. Let $P$ be the point $(1, 3, 7)$. If the point $(4, 0, -6)$ is the midpoint of the line segment connecting $P$ and $Q$, what is $Q$?

## Hint

The midpoint is $\frac{1}{2}(P + Q)$. Solve for $Q$.

## Solution

If $M$ is the midpoint, $M = \frac{1}{2}(P + Q)$, so $Q = 2M - P$:

$$Q = 2(4, 0, -6) - (1, 3, 7) = (7, -3, -19).$$
