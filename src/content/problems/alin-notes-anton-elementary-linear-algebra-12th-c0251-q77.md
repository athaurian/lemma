---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 77
question_label: "4.6 Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q77.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a standard basis vector for $\mathbb{R}^3$ that can be added to the set $\{\mathbf{v}_1, \mathbf{v}_2\}$ to produce a basis for $\mathbb{R}^3$.

a. $\mathbf{v}_1 = (-1, 2, 3)$, $\mathbf{v}_2 = (1, -2, -2)$

b. $\mathbf{v}_1 = (1, -1, 0)$, $\mathbf{v}_2 = (3, 1, -2)$

## Hint

Test a standard basis vector by computing the determinant of the $3 \times 3$ matrix it completes.

## Solution

**a.** Take $\mathbf{e}_1 = (1, 0, 0)$. Then
$$\det\begin{bmatrix} -1 & 1 & 1 \\ 2 & -2 & 0 \\ 3 & -2 & 0 \end{bmatrix} = 2 \neq 0,$$
so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_1\}$ is a basis. (Here $\mathbf{e}_2$ would also work, while $\mathbf{e}_3$ would not.)

**b.** Take $\mathbf{e}_1 = (1, 0, 0)$. Then
$$\det\begin{bmatrix} 1 & 3 & 1 \\ -1 & 1 & 0 \\ 0 & -2 & 0 \end{bmatrix} = 2 \neq 0,$$
so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_1\}$ is a basis. (In fact $\mathbf{e}_2$ and $\mathbf{e}_3$ also work here.)
