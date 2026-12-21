---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if a square matrix $A$ satisfies
$$A^3 + 4A^2 - 2A + 7I = 0$$
then so does $A^T$.

## Hint

Take the transpose of the whole equation and use $(A^k)^T = (A^T)^k$.

## Solution

Taking the transpose of both sides of $A^3 + 4A^2 - 2A + 7I = 0$ gives
$$(A^3)^T + 4(A^2)^T - 2A^T + 7I^T = 0^T.$$
For every positive integer $k$, $(A^k)^T = (A^T)^k$, because a product of $k$ factors $A$ transposes to a product of $k$ factors $A^T$. Also $I^T = I$ and $0^T = 0$. Hence
$$(A^T)^3 + 4(A^T)^2 - 2A^T + 7I = 0,$$
so $A^T$ satisfies the same polynomial equation.
