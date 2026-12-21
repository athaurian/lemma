---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 203)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Find vector and parametric equations of the plane in $\mathbb{R}^3$ that passes through the origin and is orthogonal to $\mathbf{v}$.

$$\mathbf{v} = (4, 0, -5)$$

[Hint: Construct two nonparallel vectors orthogonal to $\mathbf{v}$ in $\mathbb{R}^3$.]

## Hint

The plane is $4x - 5z = 0$. Two nonparallel vectors in it are found by setting one coordinate pair at a time, for example $(5, 0, 4)$ and $(0, 1, 0)$.

## Solution

The plane consists of all $(x, y, z)$ with $4x - 5z = 0$, that is, $z = \tfrac{4}{5}x$ with $y$ free. Taking $x = 5t_1$ and $y = t_2$ gives
$$(x, y, z) = t_1(5, 0, 4) + t_2(0, 1, 0)$$
and parametric equations $x = 5t_1$, $y = t_2$, $z = 4t_1$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23):

Vector equation: $(x, y, z) = t_1(5, 0, 4) + t_2(0, 1, 0)$; parametric equations: $x = 5t_1$, $y = t_2$, and $z = 4t_1$
