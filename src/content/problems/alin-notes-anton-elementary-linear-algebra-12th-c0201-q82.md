---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 82
question_label: "3"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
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

Repeat parts (a)-(d) of Exercise 1 using the vectors
$$\mathbf{u} = (-2, 6, 2, 1), \quad \mathbf{v} = (-3, 0, 8, 0), \quad \mathbf{w} = (9, 1, -6, -6).$$

## Hint

The same formulas work in $\mathbb{R}^4$: for (d) use $\operatorname{proj}_{\mathbf{w}}\mathbf{u} = \frac{\mathbf{u} \cdot \mathbf{w}}{\mathbf{w} \cdot \mathbf{w}}\mathbf{w}$, and for (c) use the norm of the difference.

## Solution

(a) $3\mathbf{v} - 2\mathbf{u} = (-9, 0, 24, 0) - (-4, 12, 4, 2) = (-5, -12, 20, -2)$.

(b) $\mathbf{u} + \mathbf{v} + \mathbf{w} = (4, 7, 4, -5)$, whose norm is $\sqrt{16 + 49 + 16 + 25} = \sqrt{106}$.

(c) $-3\mathbf{u} = (6, -18, -6, -3)$ and $\mathbf{v} + 5\mathbf{w} = (42, 5, -22, -30)$. Their difference is $(-36, -23, 16, 27)$, with norm $\sqrt{1296 + 529 + 256 + 729} = \sqrt{2810}$.

(d) $\mathbf{u} \cdot \mathbf{w} = -18 + 6 - 12 - 6 = -30$ and $\mathbf{w} \cdot \mathbf{w} = 81 + 1 + 36 + 36 = 154$, so
$$\operatorname{proj}_{\mathbf{w}}\mathbf{u} = \frac{-30}{154}(9, 1, -6, -6) = \left(-\tfrac{135}{77}, -\tfrac{15}{77}, \tfrac{90}{77}, \tfrac{90}{77}\right).$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23):

3. a. $(-5, -12, 20, -2)$ b. $\sqrt{106}$ c. $\sqrt{2810}$ d. $(-135/77, -15/77, 90/77, 90/77)$
