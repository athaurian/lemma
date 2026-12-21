---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 196
question_label: "20"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q196.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{v}_1 = (1, 6, 4)$, $\mathbf{v}_2 = (2, 4, -1)$, $\mathbf{v}_3 = (-1, 2, 5)$, and $\mathbf{w}_1 = (1, -2, -5)$, $\mathbf{w}_2 = (0, 8, 9)$. Use Theorem 4.3.2 to show that $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = \operatorname{span}\{\mathbf{w}_1, \mathbf{w}_2\}$.

## Hint

Express each $\mathbf{w}$ as a combination of the $\mathbf{v}$'s and each $\mathbf{v}$ as a combination of the $\mathbf{w}$'s.

## Solution

Solving the two systems gives
$$\mathbf{v}_1 = \mathbf{w}_1 + \mathbf{w}_2, \qquad \mathbf{v}_2 = 2\mathbf{w}_1 + \mathbf{w}_2, \qquad \mathbf{v}_3 = -\mathbf{w}_1,$$
and conversely
$$\mathbf{w}_1 = -\mathbf{v}_1 + \mathbf{v}_2, \qquad \mathbf{w}_2 = 2\mathbf{v}_1 - \mathbf{v}_2.$$
Each set is expressible in terms of the other, so by Theorem 4.3.2 the two spans are equal.
