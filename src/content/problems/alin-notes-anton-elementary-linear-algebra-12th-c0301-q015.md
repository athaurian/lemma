---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q015"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 15
question_label: "4.9 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q015.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 11"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q011"
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15-18 confirm the orthogonality statements in the two parts of Theorem 4.9.7 for the given matrix.

15. The matrix in Exercise 11.

## Hint

Theorem 4.9.7 says the null space of $A$ is the orthogonal complement of the row space in $\mathbb{R}^n$, and the null space of $A^T$ is the orthogonal complement of the column space in $\mathbb{R}^m$. Check orthogonality of basis vectors and that the dimensions add up.

## Solution

For $A = \begin{bmatrix} 1 & 4 \\ 0 & 3 \\ -9 & 0 \end{bmatrix}$ from Exercise 11, $\operatorname{rank}(A) = 2$.

**Part (a).** The null space of $A$ is $\{\mathbf{0}\}$ (nullity $0$) and the row space is all of $\mathbb{R}^2$ (dimension 2). The orthogonal complement of $\mathbb{R}^2$ is $\{\mathbf{0}\}$, which is exactly the null space, and $0 + 2 = 2$ is the number of columns.

**Part (b).** A basis for the column space is
$$\mathbf{c}_1 = \begin{bmatrix} 1 \\ 0 \\ -9 \end{bmatrix},\qquad \mathbf{c}_2 = \begin{bmatrix} 4 \\ 3 \\ 0 \end{bmatrix},$$
and a basis for the null space of $A^T$ is
$$\mathbf{y} = \begin{bmatrix} 9 \\ -12 \\ 1 \end{bmatrix}.$$
Then
$$\mathbf{y} \cdot \mathbf{c}_1 = 9 \cdot 1 + (-12) \cdot 0 + 1 \cdot (-9) = 0,\qquad \mathbf{y} \cdot \mathbf{c}_2 = 9 \cdot 4 + (-12) \cdot 3 + 1 \cdot 0 = 36 - 36 = 0.$$
So the two spaces are orthogonal. Their dimensions are $2$ and $1$, which add to $3$, the number of rows, so they are orthogonal complements in $\mathbb{R}^3$.
