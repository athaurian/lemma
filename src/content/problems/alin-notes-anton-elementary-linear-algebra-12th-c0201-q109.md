---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 109
question_label: "5"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 223)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Determine whether the set equipped with the given operations is a vector space. For those that are not vector spaces identify the vector space axioms that fail.

The set of all pairs of real numbers of the form $(x, y)$, where $x \ge 0$, with the standard operations on $\mathbb{R}^2$.

## Hint

Test closure under scalar multiplication with a negative scalar, and look for additive inverses.

## Solution

It is not a vector space. The set is not closed under scalar multiplication (Axiom 6): $(-1)(1, 0) = (-1, 0)$ has first coordinate negative. Axiom 5 also fails: for $(1, 0)$ an additive inverse would be $(-1, 0)$, which is not in the set.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): Not a vector space; Axioms 5 and 6 fail.
