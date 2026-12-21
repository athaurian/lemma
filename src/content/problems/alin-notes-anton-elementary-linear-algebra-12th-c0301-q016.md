---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q016"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 16
question_label: "4.9 Exercise 16"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q016.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 12"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q012"
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15-18 confirm the orthogonality statements in the two parts of Theorem 4.9.7 for the given matrix.

16. The matrix in Exercise 12.

## Hint

Theorem 4.9.7 says the null space of $A$ is the orthogonal complement of the row space in $\mathbb{R}^n$, and the null space of $A^T$ is the orthogonal complement of the column space in $\mathbb{R}^m$. Check orthogonality of basis vectors and that the dimensions add up.

## Solution

For $A = \begin{bmatrix} 1 & 2 & 4 \\ 2 & 4 & 8 \end{bmatrix}$ from Exercise 12, $\operatorname{rank}(A) = 1$.

**Part (a).** A basis for the row space is $\mathbf{r} = \begin{bmatrix} 1 & 2 & 4 \end{bmatrix}$, and a basis for the null space is
$$\mathbf{v}_1 = \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix},\qquad \mathbf{v}_2 = \begin{bmatrix} -4 \\ 0 \\ 1 \end{bmatrix}.$$
Then $\mathbf{r} \cdot \mathbf{v}_1 = -2 + 2 + 0 = 0$ and $\mathbf{r} \cdot \mathbf{v}_2 = -4 + 0 + 4 = 0$. The dimensions are $1$ and $2$, which add to $3$, the number of columns, so the spaces are orthogonal complements in $\mathbb{R}^3$.

**Part (b).** A basis for the column space is $\mathbf{c} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ and a basis for the null space of $A^T$ is $\mathbf{w} = \begin{bmatrix} -2 \\ 1 \end{bmatrix}$. Then $\mathbf{c} \cdot \mathbf{w} = -2 + 2 = 0$, and $1 + 1 = 2$ is the number of rows, so these spaces are orthogonal complements in $\mathbb{R}^2$.
