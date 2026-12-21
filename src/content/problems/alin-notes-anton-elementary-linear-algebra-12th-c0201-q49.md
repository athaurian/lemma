---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 49
question_label: "19"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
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

Determine whether $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ lie in the same plane when positioned so that their initial points coincide.

$$\mathbf{u} = (-1, -2, 1), \quad \mathbf{v} = (3, 0, -2), \quad \mathbf{w} = (5, -4, 0)$$

## Hint

The three vectors are coplanar exactly when the scalar triple product $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w})$ is zero.

## Solution

$$\mathbf{v} \times \mathbf{w} = (0 \cdot 0 - (-2)(-4),\ (-2) \cdot 5 - 3 \cdot 0,\ 3 \cdot (-4) - 0 \cdot 5) = (-8, -10, -12),$$
so $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = (-1)(-8) + (-2)(-10) + 1(-12) = 8 + 20 - 12 = 16 \neq 0$. The vectors do not lie in the same plane.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): The vectors do not lie in the same plane.
