---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 124
question_label: "8.2 Exercise 20"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q124.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether $T : \mathbb{R}^{n} \to \mathbb{R}^{n}$ is one-to-one. If so, find $T^{-1}(x_1, x_2, \ldots, x_n)$.

a. $T(x_1, x_2, \ldots, x_n) = (0, x_1, x_2, \ldots, x_{n-1})$

b. $T(x_1, x_2, \ldots, x_n) = (x_n, x_{n-1}, \ldots, x_2, x_1)$

c. $T(x_1, x_2, \ldots, x_n) = (x_2, x_3, \ldots, x_n, x_1)$

## Hint

For each map, find the kernel, and when the map is invertible, reverse the operation.

## Solution

**a. One-to-one** (the kernel is zero), but $T$ is not onto (first coordinate is always $0$), so $T^{-1}$ does not exist as a map $\mathbb{R}^{n} \to \mathbb{R}^{n}$.

**b. One-to-one**, and the map is its own inverse:
$$T^{-1}(x_1, \ldots, x_n) = (x_n, \ldots, x_1).$$

**c. One-to-one**, with inverse the left cyclic shift:
$$T^{-1}(x_1, \ldots, x_n) = (x_2, x_3, \ldots, x_n, x_1).$$
