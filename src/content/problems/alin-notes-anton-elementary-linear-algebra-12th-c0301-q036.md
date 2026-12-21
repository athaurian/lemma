---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q036"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 36
question_label: "4.9 Exercise 36"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q036.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

36. Confirm the results stated in Theorem 4.9.7 for the matrix
$$A = \begin{bmatrix} -2 & -5 & 8 & 0 & -17 \\ 1 & 3 & -5 & 1 & 5 \\ 3 & 11 & -19 & 7 & 1 \\ 1 & 7 & -13 & 5 & -3 \end{bmatrix}.$$

## Hint

Theorem 4.9.7 says the null space and row space are orthogonal complements in $\mathbb{R}^n$, and the null space of $A^T$ and the column space are orthogonal complements in $\mathbb{R}^m$. Compute bases for all four spaces, check orthogonality, and compare dimensions.

## Solution

Row reduce $A$:
$$A \to \begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & -2 & 0 & 3 \\ 0 & 0 & 0 & 1 & -5 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$
so $\operatorname{rank}(A) = 3$, $\operatorname{nullity}(A) = 2$ and the left nullity is $4 - 3 = 1$.

Bases:

**Row space:** $\mathbf{r}_1 = (1, 0, 1, 0, 1)$, $\mathbf{r}_2 = (0, 1, -2, 0, 3)$, $\mathbf{r}_3 = (0, 0, 0, 1, -5)$.

**Null space:** $\mathbf{v}_1 = (-1, 2, 1, 0, 0)$, $\mathbf{v}_2 = (-1, -3, 0, 5, 1)$.

**Column space:** the pivot columns of $A$,
$$\mathbf{c}_1 = \begin{bmatrix} -2 \\ 1 \\ 3 \\ 1 \end{bmatrix},\qquad \mathbf{c}_2 = \begin{bmatrix} -5 \\ 3 \\ 11 \\ 7 \end{bmatrix},\qquad \mathbf{c}_4 = \begin{bmatrix} 0 \\ 1 \\ 7 \\ 5 \end{bmatrix}.$$

**Null space of $A^T$:** $\mathbf{y} = \begin{bmatrix} -2 \\ -7 \\ 1 \\ 0 \end{bmatrix}$.

Check part (a), row space against null space:
$$\mathbf{r}_1 \cdot \mathbf{v}_1 = -1 + 0 + 1 + 0 + 0 = 0,\qquad \mathbf{r}_1 \cdot \mathbf{v}_2 = -1 + 0 + 0 + 0 + 1 = 0,$$
$$\mathbf{r}_2 \cdot \mathbf{v}_1 = 0 + 2 - 2 + 0 + 0 = 0,\qquad \mathbf{r}_2 \cdot \mathbf{v}_2 = 0 - 3 + 0 + 0 + 3 = 0,$$
$$\mathbf{r}_3 \cdot \mathbf{v}_1 = 0,\qquad \mathbf{r}_3 \cdot \mathbf{v}_2 = 0 + 0 + 0 + 5 - 5 = 0.$$
The dimensions are $3 + 2 = 5$, the number of columns, so the two spaces are orthogonal complements in $\mathbb{R}^5$.

Check part (b), column space against null space of $A^T$:
$$\mathbf{y} \cdot \mathbf{c}_1 = 4 - 7 + 3 + 0 = 0,\qquad \mathbf{y} \cdot \mathbf{c}_2 = 10 - 21 + 11 + 0 = 0,\qquad \mathbf{y} \cdot \mathbf{c}_4 = 0 - 7 + 7 + 0 = 0.$$
The dimensions are $3 + 1 = 4$, the number of rows, so the two spaces are orthogonal complements in $\mathbb{R}^4$.
