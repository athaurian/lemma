---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q92.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

12. Let $\mathbf{u} = (1, 2, -3, 5, 0)$, $\mathbf{v} = (0, 4, -1, 1, 2)$, and $\mathbf{w} = (7, 1, -4, -2, 3)$. Find the components of

a. $\mathbf{v} + \mathbf{w}$ b. $3(2\mathbf{u} - \mathbf{v})$ c. $(3\mathbf{u} - \mathbf{v}) - (2\mathbf{u} + 4\mathbf{w})$ d. $\frac{1}{2}(\mathbf{w} - 5\mathbf{v} + 2\mathbf{u}) + \mathbf{v}$

## Hint

Work component by component, and multiply before adding or subtracting.

## Solution

a. $(0, 4, -1, 1, 2) + (7, 1, -4, -2, 3) = (7, 5, -5, -1, 5)$.

b. $3[(2, 4, -6, 10, 0) - (0, 4, -1, 1, 2)] = 3(2, 0, -5, 9, -2) = (6, 0, -15, 27, -6)$.

c. $[(3, 6, -9, 15, 0) - (0, 4, -1, 1, 2)] - [(2, 4, -6, 10, 0) + (28, 4, -16, -8, 12)] = (3, 2, -8, 14, -2) - (30, 8, -22, 2, 12) = (-27, -6, 14, 12, -14)$.

d. $\frac{1}{2}[(7, 1, -4, -2, 3) - (0, 20, -5, 5, 10) + (2, 4, -6, 10, 0)] + (0, 4, -1, 1, 2) = \frac{1}{2}(9, -15, -5, 3, -7) + (0, 4, -1, 1, 2) = \left(\frac{9}{2}, -\frac{7}{2}, -\frac{7}{2}, \frac{5}{2}, -\frac{3}{2}\right)$.
