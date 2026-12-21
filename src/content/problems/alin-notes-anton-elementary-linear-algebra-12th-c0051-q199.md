---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q199.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

36. Find all $3\times3$ diagonal matrices $A$ that satisfy $A^2-3A-4I=0$.

## Hint

If $A=\operatorname{diag}(d_1,d_2,d_3)$, the matrix equation is equivalent to the scalar equation $d^2-3d-4=0$ for each diagonal entry.

## Solution

Let $A=\operatorname{diag}(d_1,d_2,d_3)$. Then

$$A^2-3A-4I=\operatorname{diag}(d_1^2-3d_1-4,\ d_2^2-3d_2-4,\ d_3^2-3d_3-4)$$

so the equation holds exactly when each $d_i$ satisfies

$$d^2-3d-4=(d-4)(d+1)=0$$

that is, each $d_i$ is $4$ or $-1$. Hence the solutions are all matrices

$$A=\operatorname{diag}(d_1,d_2,d_3),\qquad d_1,d_2,d_3\in\{4,-1\}$$

There are $2^3=8$ of them, from $\operatorname{diag}(-1,-1,-1)$ to $\operatorname{diag}(4,4,4)$.
