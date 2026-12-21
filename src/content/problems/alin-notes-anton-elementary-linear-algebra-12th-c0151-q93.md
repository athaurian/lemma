---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q93.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

13. Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercise 11. Find the components of the vector $\mathbf{x}$ that satisfies the equation

$$3\mathbf{u} + \mathbf{v} - 2\mathbf{w} = 3\mathbf{x} + 2\mathbf{w}.$$

## Hint

Solve for $\mathbf{x}$ first: $3\mathbf{x} = 3\mathbf{u} + \mathbf{v} - 4\mathbf{w}$.

## Solution

From Exercise 11, $\mathbf{u} = (-3, 2, 1, 0)$, $\mathbf{v} = (4, 7, -3, 2)$, and $\mathbf{w} = (5, -2, 8, 1)$. Rearranging,

$$\mathbf{x} = \mathbf{u} + \frac{1}{3}\mathbf{v} - \frac{4}{3}\mathbf{w}.$$

Now $3\mathbf{u} + \mathbf{v} - 2\mathbf{w} = (-9, 6, 3, 0) + (4, 7, -3, 2) - (10, -4, 16, 2) = (-15, 17, -16, 0)$, and $3\mathbf{x} = (-15, 17, -16, 0) - 2(5, -2, 8, 1) = (-25, 21, -32, -2)$. Therefore

$$\mathbf{x} = \left(-\frac{25}{3}, 7, -\frac{32}{3}, -\frac{2}{3}\right).$$
