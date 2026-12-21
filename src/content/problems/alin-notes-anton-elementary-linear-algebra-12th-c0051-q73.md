---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

34. Is it possible for $A^3$ to be an identity matrix without $A$ being invertible? Explain.

## Hint

$A^3=I$ exhibits an explicit inverse candidate for $A$.

## Solution

No. If $A^3=I$, then $A\cdot A^2=I$ and $A^2\cdot A=I$, so $A$ has the inverse $A^2$. Hence $A$ is invertible (its inverse is $A^2=A^{-1}$).
