---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 8
question_label: "8"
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

How many flops are required to compute $A + B$?

## Hint

Count one addition per entry.

## Solution

The sum $A + B$ has $n^2$ entries, each requiring one addition. Hence $A + B$ costs $n^2$ flops (additions).
