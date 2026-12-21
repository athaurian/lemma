---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q017"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 17
question_label: "4.9 Exercise 17"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q017.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 13"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q013"
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15-18 confirm the orthogonality statements in the two parts of Theorem 4.9.7 for the given matrix.

17. The matrix in Exercise 13.

## Hint

Theorem 4.9.7 says the null space of $A$ is the orthogonal complement of the row space in $\mathbb{R}^n$, and the null space of $A^T$ is the orthogonal complement of the column space in $\mathbb{R}^m$. Check orthogonality of basis vectors and that the dimensions add up.

## Solution

For $A = \begin{bmatrix} 0 & -1 & -4 \\ -1 & 0 & -4 \\ -2 & 3 & 4 \end{bmatrix}$ from Exercise 13, $\operatorname{rank}(A) = 2$.

**Part (a).** Basis of the row space: $\mathbf{r}_1 = \begin{bmatrix} 1 & 0 & 4 \end{bmatrix}$, $\mathbf{r}_2 = \begin{bmatrix} 0 & 1 & 4 \end{bmatrix}$. Basis of the null space: $\mathbf{v} = \begin{bmatrix} -4 \\ -4 \\ 1 \end{bmatrix}$. Then
$$\mathbf{r}_1 \cdot \mathbf{v} = -4 + 0 + 4 = 0,\qquad \mathbf{r}_2 \cdot \mathbf{v} = 0 - 4 + 4 = 0.$$
The dimensions are $2$ and $1$, which add to $3$, so the spaces are orthogonal complements in $\mathbb{R}^3$.

**Part (b).** Basis of the column space:
$$\mathbf{c}_1 = \begin{bmatrix} 0 \\ -1 \\ -2 \end{bmatrix},\qquad \mathbf{c}_2 = \begin{bmatrix} -1 \\ 0 \\ 3 \end{bmatrix},$$
and basis of the null space of $A^T$: $\mathbf{y} = \begin{bmatrix} 3 \\ -2 \\ 1 \end{bmatrix}$. Then
$$\mathbf{y} \cdot \mathbf{c}_1 = 0 + 2 - 2 = 0,\qquad \mathbf{y} \cdot \mathbf{c}_2 = -3 + 0 + 3 = 0.$$
The dimensions are $2$ and $1$, which add to $3$, so the spaces are orthogonal complements in $\mathbb{R}^3$.
