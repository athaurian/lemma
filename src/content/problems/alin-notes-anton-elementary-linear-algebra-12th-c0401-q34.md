---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 34
question_label: "6 Supplementary Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. Show that if $\mathbf{x}$ and $\mathbf{y}$ are vectors in an inner product space and $c$ is any scalar, then
$$\|c\mathbf{x} + \mathbf{y}\|^2 = c^2\|\mathbf{x}\|^2 + 2c\langle\mathbf{x}, \mathbf{y}\rangle + \|\mathbf{y}\|^2.$$

## Hint

Expand $\langle c\mathbf{x} + \mathbf{y}, c\mathbf{x} + \mathbf{y}\rangle$ using linearity in each argument.

## Solution

By definition and the linearity of the inner product in each argument,
$$\|c\mathbf{x} + \mathbf{y}\|^2 = \langle c\mathbf{x} + \mathbf{y}, c\mathbf{x} + \mathbf{y}\rangle = c^2\langle\mathbf{x}, \mathbf{x}\rangle + c\langle\mathbf{x}, \mathbf{y}\rangle + c\langle\mathbf{y}, \mathbf{x}\rangle + \langle\mathbf{y}, \mathbf{y}\rangle.$$
Using $\langle\mathbf{x}, \mathbf{x}\rangle = \|\mathbf{x}\|^2$, $\langle\mathbf{y}, \mathbf{y}\rangle = \|\mathbf{y}\|^2$, and $\langle\mathbf{y}, \mathbf{x}\rangle = \langle\mathbf{x}, \mathbf{y}\rangle$ gives
$$\|c\mathbf{x} + \mathbf{y}\|^2 = c^2\|\mathbf{x}\|^2 + 2c\langle\mathbf{x}, \mathbf{y}\rangle + \|\mathbf{y}\|^2.$$
