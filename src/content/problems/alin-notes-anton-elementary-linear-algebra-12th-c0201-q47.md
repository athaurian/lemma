---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 47
question_label: "17"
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

Find the volume of the parallelepiped with sides $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$.

$$\mathbf{u} = (2, -6, 2), \quad \mathbf{v} = (0, 4, -2), \quad \mathbf{w} = (2, 2, -4)$$

## Hint

The volume is $|\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w})|$.

## Solution

$\mathbf{v} \times \mathbf{w} = (4 \cdot (-4) - (-2) \cdot 2,\ (-2) \cdot 2 - 0 \cdot (-4),\ 0 \cdot 2 - 4 \cdot 2) = (-12, -4, -8)$, so
$$\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = 2(-12) + (-6)(-4) + 2(-8) = -24 + 24 - 16 = -16.$$
The volume is $|-16| = 16$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $16$
