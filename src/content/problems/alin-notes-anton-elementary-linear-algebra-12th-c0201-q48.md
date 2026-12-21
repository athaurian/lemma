---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 48
question_label: "18"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q48.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Find the volume of the parallelepiped with sides $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$.

$$\mathbf{u} = (3, 1, 2), \quad \mathbf{v} = (4, 5, 1), \quad \mathbf{w} = (1, 2, 4)$$

## Hint

The volume is $|\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w})|$.

## Solution

$\mathbf{v} \times \mathbf{w} = (5 \cdot 4 - 1 \cdot 2,\ 1 \cdot 1 - 4 \cdot 4,\ 4 \cdot 2 - 5 \cdot 1) = (18, -15, 3)$, so
$$\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = 3(18) + 1(-15) + 2(3) = 54 - 15 + 6 = 45.$$
The volume is $45$.
