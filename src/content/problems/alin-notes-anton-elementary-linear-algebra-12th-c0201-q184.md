---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 184
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q184.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 240)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $\mathbf{v}_1 = (2, 1, 0, 3)$, $\mathbf{v}_2 = (3, -1, 5, 2)$, and $\mathbf{v}_3 = (-1, 0, 2, 1)$. Which of the following vectors are in $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$?

(a) $(2, 3, -7, 3)$

(b) $(0, 0, 0, 0)$

(c) $(1, 1, 1, 1)$

(d) $(-4, 6, -13, 4)$

## Hint

A vector $\mathbf{x}$ is in the span exactly when the system with augmented matrix $[\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3\ |\ \mathbf{x}]$ is consistent.

## Solution

Solving $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{x}$ for each target:

(a) $(2, 3, -7, 3) = 2\mathbf{v}_1 - \mathbf{v}_2 - \mathbf{v}_3$, so it is in the span.

(b) $(0, 0, 0, 0) = 0\mathbf{v}_1 + 0\mathbf{v}_2 + 0\mathbf{v}_3$, so it is in the span.

(c) The system for $(1, 1, 1, 1)$ is inconsistent, so it is not in the span.

(d) $(-4, 6, -13, 4) = 3\mathbf{v}_1 - 3\mathbf{v}_2 + \mathbf{v}_3$, so it is in the span.
