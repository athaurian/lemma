---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 95
question_label: "4.6 Exercise T2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q95.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the row space of $A$ by starting at the top and successively removing each row that is a linear combination of its predecessors.
$$A = \begin{bmatrix} 3.4 & 2.2 & 1.0 & -1.8 \\ 2.1 & 3.6 & 4.0 & -3.4 \\ 8.9 & 8.0 & 6.0 & 7.0 \\ 7.6 & 9.4 & 9.0 & -8.6 \\ 1.0 & 2.2 & 0.0 & 2.2 \end{bmatrix}$$

## Hint

Compare the rank of the rows kept so far with the rank after adjoining the next row. If it does not increase, remove that row. Work with exact fractions, since floating-point ranks can be misleading for nearly dependent rows.

## Solution

Denote the rows by $\mathbf{r}_1, \ldots, \mathbf{r}_5$.

- $\mathbf{r}_1$ is kept.
- $\mathbf{r}_2$ is not a multiple of $\mathbf{r}_1$, so it is kept.
- $\mathbf{r}_3$ is not in $\operatorname{span}\{\mathbf{r}_1, \mathbf{r}_2\}$, so it is kept.
- $\mathbf{r}_4 = \mathbf{r}_1 + 2\mathbf{r}_2$, so it is removed.
- $\mathbf{r}_5$ is not in the span of the kept rows (adjoining it raises the rank from 3 to 4), so it is kept.

Hence a basis for the row space is
$$\{\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3, \mathbf{r}_5\},$$
that is, all rows except the fourth. The row space has dimension $4$.
