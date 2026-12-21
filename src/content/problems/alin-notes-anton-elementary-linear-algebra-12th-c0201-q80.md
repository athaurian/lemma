---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 80
question_label: "1"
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

Let $\mathbf{u} = (-2, 0, 4)$, $\mathbf{v} = (3, -1, 6)$, and $\mathbf{w} = (2, -5, -5)$. Compute

(a) $3\mathbf{v} - 2\mathbf{u}$

(b) $\|\mathbf{u} + \mathbf{v} + \mathbf{w}\|$

(c) the distance between $-3\mathbf{u}$ and $\mathbf{v} + 5\mathbf{w}$

(d) $\operatorname{proj}_{\mathbf{w}}\mathbf{u}$

(e) $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w})$

(f) $(-5\mathbf{v} + \mathbf{w}) \times ((\mathbf{u} \cdot \mathbf{v})\mathbf{w})$

## Hint

Work componentwise. For (d) use $\operatorname{proj}_{\mathbf{w}}\mathbf{u} = \frac{\mathbf{u} \cdot \mathbf{w}}{\mathbf{w} \cdot \mathbf{w}}\mathbf{w}$, and for (c) use the norm of the difference.

## Solution

(a) $3\mathbf{v} - 2\mathbf{u} = (9, -3, 18) - (-4, 0, 8) = (13, -3, 10)$.

(b) $\mathbf{u} + \mathbf{v} + \mathbf{w} = (3, -6, 5)$, whose norm is $\sqrt{9 + 36 + 25} = \sqrt{70}$.

(c) $-3\mathbf{u} = (6, 0, -12)$ and $\mathbf{v} + 5\mathbf{w} = (13, -26, -19)$. Their difference is $(-7, 26, 7)$, with norm $\sqrt{49 + 676 + 49} = \sqrt{774} = 3\sqrt{86}$.

(d) $\mathbf{u} \cdot \mathbf{w} = -4 - 20 = -24$ and $\mathbf{w} \cdot \mathbf{w} = 4 + 25 + 25 = 54$, so
$$\operatorname{proj}_{\mathbf{w}}\mathbf{u} = \frac{-24}{54}(2, -5, -5) = \left(-\tfrac{8}{9}, \tfrac{20}{9}, \tfrac{20}{9}\right).$$

(e) $\mathbf{v} \times \mathbf{w} = ((-1)(-5) - 6(-5),\ 6 \cdot 2 - 3(-5),\ 3(-5) - (-1)2) = (35, 27, -13)$, so $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = -70 + 0 - 52 = -122$.

(f) $\mathbf{u} \cdot \mathbf{v} = -6 + 0 + 24 = 18$, so $(\mathbf{u} \cdot \mathbf{v})\mathbf{w} = (36, -90, -90)$, and $-5\mathbf{v} + \mathbf{w} = (-13, 0, -35)$. The cross product is
$$(0 \cdot (-90) - (-35)(-90),\ (-35)(36) - (-13)(-90),\ (-13)(-90) - 0 \cdot 36) = (-3150, -2430, 1170).$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23):

1. a. $(13, -3, 10)$ b. $\sqrt{70}$ c. $3\sqrt{86}$ d. $(-8/9, 20/9, 20/9)$ e. $-122$ f. $(-3150, -2430, 1170)$
