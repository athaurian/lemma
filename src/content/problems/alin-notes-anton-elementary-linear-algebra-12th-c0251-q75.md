---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 75
question_label: "4.6 Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q75.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the dimension of the subspace of $P_3$ consisting of all polynomials $a_0 + a_1x + a_2x^2 + a_3x^3$ for which $a_0 = 0$.

## Hint

The condition removes only the constant term.

## Solution

Such a polynomial is $a_1x + a_2x^2 + a_3x^3$, a combination of $x, x^2, x^3$. These three are linearly independent, so they form a basis and the dimension is $3$.
