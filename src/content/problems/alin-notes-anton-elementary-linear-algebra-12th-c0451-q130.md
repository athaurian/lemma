---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 130
question_label: "8.2 Exercise 26"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q130.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1 : P_n \to P_n$ and $T_2 : P_n \to P_n$ be the linear operators given by $T_1(p(x)) = p(x-1)$ and $T_2(p(x)) = p(x+1)$. Find $(T_1 \circ T_2)(p(x))$ and $(T_2 \circ T_1)(p(x))$.

## Hint

The shifts cancel: adding $1$ then subtracting $1$ (or the reverse) returns the original polynomial.

## Solution

$$(T_1 \circ T_2)(p(x)) = T_1(p(x+1)) = p((x+1)-1) = p(x),$$
$$(T_2 \circ T_1)(p(x)) = T_2(p(x-1)) = p((x-1)+1) = p(x).$$
Both compositions are the identity operator, so $T_1$ and $T_2$ are inverses of each other.
