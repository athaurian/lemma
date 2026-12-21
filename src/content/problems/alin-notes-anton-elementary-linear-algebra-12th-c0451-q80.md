---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 80
question_label: "8.1 Exercise 16"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q80.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_2$ be the contraction operator with factor $k = 1/4$.

a. Find $T(1 + 4x + 8x^{2})$.

b. Find the rank and nullity of $T$.

## Hint

A contraction with nonzero factor is invertible.

## Solution

**a.** $T(1+4x+8x^{2}) = \frac14(1+4x+8x^{2}) = \frac14 + x + 2x^{2}$.

**b.** Since $k = 1/4 \neq 0$, $T$ is invertible, so $\operatorname{rank}(T) = 3$ and $\operatorname{nullity}(T) = 0$.
