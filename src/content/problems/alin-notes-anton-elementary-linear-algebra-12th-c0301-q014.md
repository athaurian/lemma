---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q014"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 14
question_label: "4.9 Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q014.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11-14 find the dimensions and bases for the four fundamental spaces of the matrix.

14. $A = \begin{bmatrix} 3 & 4 & 0 & 7 \\ 1 & -5 & 2 & -2 \\ -1 & 4 & 0 & -3 \\ 1 & -1 & 2 & 2 \end{bmatrix}$

## Hint

Compute the rank first. If the rank is full, the row and column spaces are all of $\mathbb{R}^4$ and both null spaces are trivial.

## Solution

Row reduction gives $\operatorname{rank}(A) = 4$, for instance
$$A \to \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix},$$
so $A$ is invertible. Hence the nullity is $4 - 4 = 0$ and the left nullity is also $4 - 4 = 0$.

- **Row space:** dimension 4, basis $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3, \mathbf{e}_4\}$ (equivalently, the rows of $A$).
- **Column space:** dimension 4, basis $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3, \mathbf{e}_4\}$ (equivalently, the columns of $A$).
- **Null space:** dimension 0, basis $\emptyset$ (it is $\{\mathbf{0}\}$).
- **Null space of $A^T$:** dimension 0, basis $\emptyset$ (it is $\{\mathbf{0}\}$).

Check: $4 + 0 = 4$ in both $\mathbb{R}^4$.
