---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, suppose $A$ and $B$ are $n \times n$ matrices and $c$ is a real number.

How many flops are required to compute $cA$?

## Hint

Count one multiplication per entry.

## Solution

The matrix $cA$ has $n^2$ entries, each requiring one multiplication by $c$. Hence $cA$ costs $n^2$ flops (multiplications).
