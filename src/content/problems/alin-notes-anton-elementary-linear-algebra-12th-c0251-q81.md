---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 81
question_label: "4.6 Exercise 16"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q81.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The vectors $\mathbf{v}_1 = (1, 0, 0, 0)$ and $\mathbf{v}_2 = (1, 1, 0, 0)$ are linearly independent. Enlarge $\{\mathbf{v}_1, \mathbf{v}_2\}$ to a basis for $\mathbb{R}^4$.

## Hint

Add the standard vectors that point in the remaining coordinate directions.

## Solution

Add $\mathbf{e}_3 = (0, 0, 1, 0)$ and $\mathbf{e}_4 = (0, 0, 0, 1)$. Then
$$\mathbf{e}_1 = \mathbf{v}_1, \qquad \mathbf{e}_2 = \mathbf{v}_2 - \mathbf{v}_1, \qquad \mathbf{e}_3 = \mathbf{e}_3, \qquad \mathbf{e}_4 = \mathbf{e}_4,$$
so the set spans $\mathbb{R}^4$, and it is linearly independent (the four vectors are triangular with ones on the diagonal when written in the order $\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_3, \mathbf{e}_4$). Hence $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_3, \mathbf{e}_4\}$ is a basis.
