---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 116
question_label: "12"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the set equipped with the given operations is a vector space. For those that are not vector spaces identify the vector space axioms that fail.

The set of polynomials of the form $a_0 + a_1x$ with the operations
$$(a_0 + a_1x) + (b_0 + b_1x) = (a_0 + b_0) + (a_1 + b_1)x$$
and
$$k(a_0 + a_1x) = (ka_0) + (ka_1)x.$$

## Hint

These are just the usual polynomial operations on $P_1$, written coordinatewise.

## Solution

It is a vector space. The operations are coordinatewise on the pair $(a_0, a_1)$, so the set behaves exactly like $\mathbb{R}^2$ with
$$(a_0, a_1) + (b_0, b_1) = (a_0 + b_0, a_1 + b_1), \qquad k(a_0, a_1) = (ka_0, ka_1).$$
All ten axioms hold, with zero vector $0 + 0x$.

## Rubric Notes

No official answer is printed for this exercise in the answer section consulted.
