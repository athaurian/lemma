---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

What can you say about an nth-order determinant all of whose entries are $1$? Explain.

## Hint

Consider the cases $n = 1$ and $n \ge 2$ separately.

## Solution

For $n = 1$ the determinant is the single entry $1$.

For $n \ge 2$ every row of the matrix is the same row of ones. Subtracting the first row from each other row produces $n-1$ zero rows, and since that row operation does not change the determinant,

$$\det = 0.$$

So the determinant equals $1$ when $n = 1$ and equals $0$ for every $n \ge 2$.
