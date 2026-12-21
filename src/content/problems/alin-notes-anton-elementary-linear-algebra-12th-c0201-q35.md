---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 35
question_label: "5"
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

Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercises 1-2. Compute the vector triple product directly, and check your result by using parts (d) and (e) of Theorem 3.5.1.

$$\mathbf{u} \times (\mathbf{v} \times \mathbf{w})$$

## Hint

Compute $\mathbf{v} \times \mathbf{w}$ first, then cross it with $\mathbf{u}$. Theorem 3.5.1(d) gives $\mathbf{x} \times (\mathbf{y} \times \mathbf{z}) = (\mathbf{x} \cdot \mathbf{z})\mathbf{y} - (\mathbf{x} \cdot \mathbf{y})\mathbf{z}$.

## Solution

From Exercise 1, $\mathbf{v} \times \mathbf{w} = (32, -6, -4)$. Then
$$\mathbf{u} \times (\mathbf{v} \times \mathbf{w}) = (2 \cdot (-4) - (-1) \cdot (-6),\ (-1) \cdot 32 - 3 \cdot (-4),\ 3 \cdot (-6) - 2 \cdot 32) = (-14, -20, -82).$$
Check with Theorem 3.5.1(d): $\mathbf{u} \cdot \mathbf{w} = 11$ and $\mathbf{u} \cdot \mathbf{v} = 7$, so
$$(\mathbf{u} \cdot \mathbf{w})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{w} = 11(0, 2, -3) - 7(2, 6, 7) = (-14, -20, -82).$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $\mathbf{u} \times (\mathbf{v} \times \mathbf{w}) = (-14, -20, -82)$
