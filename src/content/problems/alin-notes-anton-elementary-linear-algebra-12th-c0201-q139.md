---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 139
question_label: "1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 232)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $\mathbb{R}^3$.

(a) All vectors of the form $(a, 0, 0)$.

(b) All vectors of the form $(a, 1, 1)$.

(c) All vectors of the form $(a, b, c)$, where $b = a + c$.

## Hint

Apply the three conditions: the set contains $\mathbf{0}$, is closed under addition, and is closed under scalar multiplication.

## Solution

(a) It is a subspace: it contains $(0, 0, 0)$, and $(a, 0, 0) + (a', 0, 0) = (a + a', 0, 0)$, $k(a, 0, 0) = (ka, 0, 0)$.

(b) It is not a subspace: it does not contain $\mathbf{0} = (0, 0, 0)$ since the second and third coordinates would have to be $1$.

(c) It is a subspace: it contains $(0, 0, 0)$, and if $b = a + c$ and $b' = a' + c'$ then $(b + b') = (a + a') + (c + c')$, and $kb = k(a + c) = ka + kc$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): (a), (c)
