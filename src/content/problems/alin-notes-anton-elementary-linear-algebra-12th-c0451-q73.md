---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 73
question_label: "8.1 Exercise 9"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q73.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

$T : \mathbb{R}^{\infty} \to \mathbb{R}^{\infty}$, where
$$T(a_0, a_1, a_2, \ldots, a_n, \ldots) = (0, a_0, a_1, a_2, \ldots, a_n, \ldots)$$

## Hint

The map shifts a sequence one place to the right. Check the two linearity properties coordinatewise.

## Solution

The map is **linear**: for sequences $\mathbf{a}$ and $\mathbf{b}$ and scalar $k$, the shifted sequences satisfy $T(\mathbf{a}+\mathbf{b}) = T(\mathbf{a})+T(\mathbf{b})$ and $T(k\mathbf{a}) = kT(\mathbf{a})$ coordinate by coordinate.

Its kernel is $\{0\}$: if $T(\mathbf{a}) = (0, a_0, a_1, \ldots) = (0,0,0,\ldots)$, then $a_0 = a_1 = \cdots = 0$.
