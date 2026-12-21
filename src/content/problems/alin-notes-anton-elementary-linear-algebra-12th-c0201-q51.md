---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 51
question_label: "21"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 1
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

Compute the scalar triple product $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w})$.

$$\mathbf{u} = (-2, 0, 6), \quad \mathbf{v} = (1, -3, 1), \quad \mathbf{w} = (-5, -1, 1)$$

## Hint

Compute $\mathbf{v} \times \mathbf{w}$ first, or evaluate the 3 by 3 determinant whose rows are the three vectors.

## Solution

$$\mathbf{v} \times \mathbf{w} = ((-3) \cdot 1 - 1 \cdot (-1),\ 1 \cdot (-5) - 1 \cdot 1,\ 1 \cdot (-1) - (-3)(-5)) = (-2, -10, -16),$$
so $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = (-2)(-2) + 0(-10) + 6(-16) = 4 - 96 = -92$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $-92$
