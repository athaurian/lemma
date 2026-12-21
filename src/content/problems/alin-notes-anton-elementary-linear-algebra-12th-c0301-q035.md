---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q035"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 35
question_label: "4.9 Exercise 35"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q035.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

35. In Example 6 of Section 4.7 we showed that the row space and the null space of the matrix
$$A = \begin{bmatrix} 1 & 3 & -2 & 0 & 2 & 0 \\ 2 & 6 & -5 & -2 & 4 & -3 \\ 0 & 0 & 5 & 10 & 0 & 15 \\ 2 & 6 & 0 & 8 & 4 & 18 \end{bmatrix}$$
are orthogonal complements in $\mathbb{R}^6$, as guaranteed by part (a) of Theorem 4.9.7. Show that null space of $A^T$ and the column space of $A$ are orthogonal complements in $\mathbb{R}^4$, as guaranteed by part (b) of Theorem 4.9.7. [Suggestion: Show that each column vector of $A$ is orthogonal to each vector in a basis for the null space of $A^T$.]

## Hint

Find a basis for the null space of $A^T$ by solving $A^T\mathbf{y} = \mathbf{0}$, find a basis for the column space, check that every basis vector of one is orthogonal to every basis vector of the other, and compare dimensions.

## Solution

Row reduce $A$:
$$A \to \begin{bmatrix} 1 & 3 & 0 & 4 & 2 & 0 \\ 0 & 0 & 1 & 2 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$
so $\operatorname{rank}(A) = 3$, $\operatorname{nullity}(A) = 3$ and the left nullity is $4 - 3 = 1$.

A basis for the column space is given by the pivot columns of $A$ (columns 1, 3 and 6):
$$\mathbf{c}_1 = \begin{bmatrix} 1 \\ 2 \\ 0 \\ 2 \end{bmatrix},\qquad \mathbf{c}_3 = \begin{bmatrix} -2 \\ -5 \\ 5 \\ 0 \end{bmatrix},\qquad \mathbf{c}_6 = \begin{bmatrix} 0 \\ -3 \\ 15 \\ 18 \end{bmatrix}.$$
Solving $A^T\mathbf{y} = \mathbf{0}$, that is $y_1\mathbf{r}_1 + y_2\mathbf{r}_2 + y_3\mathbf{r}_3 + y_4\mathbf{r}_4 = \mathbf{0}$ on the rows of $A$, gives a 1-dimensional space with basis
$$\mathbf{y} = \begin{bmatrix} -10 \\ 5 \\ 1 \\ 0 \end{bmatrix}.$$
Check the orthogonality:
$$\mathbf{y} \cdot \mathbf{c}_1 = -10 + 10 + 0 + 0 = 0,\qquad \mathbf{y} \cdot \mathbf{c}_3 = 20 - 25 + 5 + 0 = 0,\qquad \mathbf{y} \cdot \mathbf{c}_6 = 0 - 15 + 15 + 0 = 0.$$
So each column of $A$ is orthogonal to $\mathbf{y}$, hence the column space and the null space of $A^T$ are orthogonal. Their dimensions are $3$ and $1$, which add to $4$, the number of rows, so they are orthogonal complements in $\mathbb{R}^4$.
