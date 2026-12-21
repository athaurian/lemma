---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 33
question_label: "3"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercises 1-2. Use Lagrange's identity to rewrite the expression using only dot products and scalar multiplications, and then confirm your result by evaluating both sides of the identity.

$$\|\mathbf{u} \times \mathbf{w}\|^2$$

## Hint

Lagrange's identity states $\|\mathbf{x} \times \mathbf{y}\|^2 = \|\mathbf{x}\|^2\|\mathbf{y}\|^2 - (\mathbf{x} \cdot \mathbf{y})^2$.

## Solution

With $\mathbf{u} = (3, 2, -1)$ and $\mathbf{w} = (2, 6, 7)$,
$$\|\mathbf{u} \times \mathbf{w}\|^2 = \|\mathbf{u}\|^2\|\mathbf{w}\|^2 - (\mathbf{u} \cdot \mathbf{w})^2 = (14)(89) - 11^2 = 1246 - 121 = 1125.$$
Directly, $\mathbf{u} \times \mathbf{w} = (20, -23, 14)$ and $20^2 + (-23)^2 + 14^2 = 400 + 529 + 196 = 1125$, as expected.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $\|\mathbf{u} \times \mathbf{w}\|^2 = 1125$
