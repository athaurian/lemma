---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 5
question_label: "4.4 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q05.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether the three vectors lie on the same line in $\mathbb{R}^3$.

a. $\mathbf{v}_1 = (-1, 2, 3)$, $\mathbf{v}_2 = (2, -4, -6)$, $\mathbf{v}_3 = (-3, 6, 0)$

b. $\mathbf{v}_1 = (2, -1, 4)$, $\mathbf{v}_2 = (4, 2, 3)$, $\mathbf{v}_3 = (2, 7, -6)$

c. $\mathbf{v}_1 = (4, 6, 8)$, $\mathbf{v}_2 = (2, 3, 4)$, $\mathbf{v}_3 = (-2, -3, -4)$

## Hint

Three vectors lie on one line through the origin exactly when they are all scalar multiples of a single vector, that is, when their span has dimension $1$.

## Solution

**a.** $\mathbf{v}_2 = -2\mathbf{v}_1$, but $\mathbf{v}_3 = 3\mathbf{v}_1 + (0, 0, -9)$ is not a multiple of $\mathbf{v}_1$ (the ratio of the first two components would give $3$, but the third component is $0 \neq 9$). The span has dimension $2$, so the vectors do not lie on the same line.

**b.** $\mathbf{v}_1$ and $\mathbf{v}_2$ are not scalar multiples of one another, so the vectors do not lie on the same line.

**c.** $\mathbf{v}_1 = 2\mathbf{v}_2$ and $\mathbf{v}_3 = -\mathbf{v}_2$, so all three are multiples of $(2, 3, 4)$. They lie on the same line.
