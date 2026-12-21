---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 36
question_label: "6"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q36.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercises 1-2. Compute the vector triple product directly, and check your result by using parts (d) and (e) of Theorem 3.5.1.

$$(\mathbf{u} \times \mathbf{v}) \times \mathbf{w}$$

## Hint

Compute $\mathbf{u} \times \mathbf{v}$ first, then cross it with $\mathbf{w}$. Theorem 3.5.1(e) gives $(\mathbf{x} \times \mathbf{y}) \times \mathbf{z} = (\mathbf{x} \cdot \mathbf{z})\mathbf{y} - (\mathbf{y} \cdot \mathbf{z})\mathbf{x}$.

## Solution

From Exercise 2, $\mathbf{u} \times \mathbf{v} = (-4, 9, 6)$. Then
$$(\mathbf{u} \times \mathbf{v}) \times \mathbf{w} = (9 \cdot 7 - 6 \cdot 6,\ 6 \cdot 2 - (-4) \cdot 7,\ (-4) \cdot 6 - 9 \cdot 2) = (27, 40, -42).$$
Check with Theorem 3.5.1(e): $\mathbf{u} \cdot \mathbf{w} = 11$ and $\mathbf{v} \cdot \mathbf{w} = 0 - 21 = -9$, so
$$(\mathbf{u} \cdot \mathbf{w})\mathbf{v} - (\mathbf{v} \cdot \mathbf{w})\mathbf{u} = 11(0, 2, -3) + 9(3, 2, -1) = (27, 40, -42).$$
