---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 151
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $\mathbb{R}^4$.

(a) All vectors of the form $(a, a^2, a^3, a^4)$.

(b) All vectors of the form $(a, 0, b, 0)$.

## Hint

For (a) test closure under addition. For (b) check the three conditions directly.

## Solution

(a) Not a subspace: $(1, 1, 1, 1) + (2, 4, 8, 16) = (3, 5, 9, 17)$ is not of the form $(a, a^2, a^3, a^4)$ since $3^2 = 9 \neq 5$.

(b) Subspace: it contains $(0, 0, 0, 0)$, and sums and scalar multiples of vectors with second and fourth coordinates zero keep those coordinates zero.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): (b)
