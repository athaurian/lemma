---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 81
question_label: "2"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q81.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat Exercise 1 for the vectors
$$\mathbf{u} = 3\mathbf{i} - 5\mathbf{j} + \mathbf{k}, \quad \mathbf{v} = -2\mathbf{i} + 2\mathbf{k}, \quad \mathbf{w} = -\mathbf{j} + 4\mathbf{k}.$$

## Hint

Write each vector in components, then repeat the operations of Exercise 1.

## Solution

In components, $\mathbf{u} = (3, -5, 1)$, $\mathbf{v} = (-2, 0, 2)$, and $\mathbf{w} = (0, -1, 4)$.

(a) $3\mathbf{v} - 2\mathbf{u} = (-6, 0, 6) - (6, -10, 2) = (-12, 10, 4)$.

(b) $\mathbf{u} + \mathbf{v} + \mathbf{w} = (1, -6, 7)$, whose norm is $\sqrt{1 + 36 + 49} = \sqrt{86}$.

(c) $-3\mathbf{u} = (-9, 15, -3)$ and $\mathbf{v} + 5\mathbf{w} = (-2, -5, 22)$. Their difference is $(-7, 20, -25)$, with norm $\sqrt{49 + 400 + 625} = \sqrt{1074}$.

(d) $\mathbf{u} \cdot \mathbf{w} = 5 + 4 = 9$ and $\mathbf{w} \cdot \mathbf{w} = 1 + 16 = 17$, so
$$\operatorname{proj}_{\mathbf{w}}\mathbf{u} = \tfrac{9}{17}(0, -1, 4) = \left(0, -\tfrac{9}{17}, \tfrac{36}{17}\right).$$

(e) $\mathbf{v} \times \mathbf{w} = (2, 8, 2)$, so $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = 6 - 40 + 2 = -32$.

(f) $\mathbf{u} \cdot \mathbf{v} = -6 + 0 + 2 = -4$, so $(\mathbf{u} \cdot \mathbf{v})\mathbf{w} = (0, 4, -16)$, and $-5\mathbf{v} + \mathbf{w} = (10, -1, -6)$. The cross product is
$$(-1 \cdot (-16) - (-6) \cdot 4,\ (-6) \cdot 0 - 10 \cdot (-16),\ 10 \cdot 4 - (-1) \cdot 0) = (40, 160, 40).$$
