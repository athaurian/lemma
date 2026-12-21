---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 92
question_label: "13"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Find vector and parametric equations for the plane in $\mathbb{R}^3$ that contains the points $P(-2, 1, 3)$, $Q(-1, -1, 1)$, and $R(3, 0, -2)$.

## Hint

Take the point $P$ and the two direction vectors $\overrightarrow{PQ}$ and $\overrightarrow{PR}$.

## Solution

$\overrightarrow{PQ} = (1, -2, -2)$ and $\overrightarrow{PR} = (5, -1, -5)$, so
$$(x, y, z) = (-2, 1, 3) + t_1(1, -2, -2) + t_2(5, -1, -5)$$
and parametric equations are
$$x = -2 + t_1 + 5t_2, \quad y = 1 - 2t_1 - t_2, \quad z = 3 - 2t_1 - 5t_2.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23):

Vector equation: $(x, y, z) = (-2, 1, 3) + t_1(1, -2, -2) + t_2(5, -1, -5)$; parametric equations: $x = -2 + t_1 + 5t_2$, $y = 1 - 2t_1 - t_2$, $z = 3 - 2t_1 - 5t_2$
