---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 36
question_label: "36"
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

36. Can a matrix with two identical rows or two identical columns have an inverse? Explain.

## Hint

Look at what identical rows or columns become after multiplication on the appropriate side.

## Solution

No. If rows $i$ and $j$ of $A$ are identical, then for any matrix $B$ rows $i$ and $j$ of $AB$ are the same, since each is the common row times $B$. But the identity matrix has distinct rows, so $AB\neq I$. If columns $i$ and $j$ of $A$ are identical, then columns $i$ and $j$ of $BA$ are identical for every $B$, so $BA\neq I$. Hence such a matrix cannot be invertible.
