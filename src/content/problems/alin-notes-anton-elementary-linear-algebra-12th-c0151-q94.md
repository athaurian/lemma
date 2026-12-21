---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q94.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

14. Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercise 12. Find the components of the vector $\mathbf{x}$ that satisfies the equation

$$2\mathbf{u} - \mathbf{v} + \mathbf{x} = 7\mathbf{x} + \mathbf{w}.$$

## Hint

Collect the $\mathbf{x}$ terms: $6\mathbf{x} = 2\mathbf{u} - \mathbf{v} - \mathbf{w}$.

## Solution

From Exercise 12, $\mathbf{u} = (1, 2, -3, 5, 0)$, $\mathbf{v} = (0, 4, -1, 1, 2)$, and $\mathbf{w} = (7, 1, -4, -2, 3)$. Rearranging gives $6\mathbf{x} = 2\mathbf{u} - \mathbf{v} - \mathbf{w}$:

$$2\mathbf{u} - \mathbf{v} - \mathbf{w} = (2, 4, -6, 10, 0) - (0, 4, -1, 1, 2) - (7, 1, -4, -2, 3) = (-5, -1, -1, 11, -5).$$

Therefore

$$\mathbf{x} = \left(-\frac{5}{6}, -\frac{1}{6}, -\frac{1}{6}, \frac{11}{6}, -\frac{5}{6}\right).$$
