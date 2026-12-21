---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

35. Can a matrix with a row of zeros or a column of zeros have an inverse? Explain.

## Hint

A zero row or column survives multiplication by any matrix.

## Solution

No. If $A$ has a row of zeros and $AB$ is defined, then that row of $AB$ is the zero row times $B$, hence is zero. But $I$ has no zero row, so $AB\neq I$. Similarly, if $A$ has a column of zeros, then $BA$ has a zero column for every $B$, so $BA\neq I$. Therefore such a matrix is not invertible.
