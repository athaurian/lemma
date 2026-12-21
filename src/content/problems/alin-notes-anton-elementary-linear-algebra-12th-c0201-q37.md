---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 37
question_label: "7"
language: "en"
topics:
  - "vectors-in-plane-and-space"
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

Use the cross product to find a vector that is orthogonal to both $\mathbf{u}$ and $\mathbf{v}$.

$$\mathbf{u} = (-6, 4, 2), \qquad \mathbf{v} = (3, 1, 5)$$

## Hint

The cross product $\mathbf{u} \times \mathbf{v}$ is orthogonal to both factors.

## Solution

$$\mathbf{u} \times \mathbf{v} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ -6 & 4 & 2 \\ 3 & 1 & 5 \end{vmatrix} = (4 \cdot 5 - 2 \cdot 1,\ 2 \cdot 3 - (-6) \cdot 5,\ (-6) \cdot 1 - 4 \cdot 3) = (18, 36, -18).$$
Check: $(18, 36, -18) \cdot (-6, 4, 2) = -108 + 144 - 36 = 0$ and $(18, 36, -18) \cdot (3, 1, 5) = 54 + 36 - 90 = 0$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $\mathbf{u} \times \mathbf{v} = (18, 36, -18)$
