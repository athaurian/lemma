---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 132
question_label: "4.8 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q132.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Use the methods of Examples 6 and 7 to find bases for the row space and column space of the matrix
$$A = \begin{bmatrix} 1 & -2 & 5 & 0 & 3 \\ -2 & 5 & -7 & 0 & -6 \\ -1 & 3 & -2 & 1 & -3 \\ -3 & 8 & -9 & 1 & -9 \end{bmatrix}$$

b. Use the method of Example 9 to find a basis for the row space of $A$ that consists entirely of row vectors of $A$.

## Hint

Reduce $A$ to reduced row echelon form $R$. Its nonzero rows form a basis for the row space, and the pivot columns of $R$ identify which columns of $A$ form a basis for the column space.

## Solution

**a.** The reduced row echelon form is
$$R = \begin{bmatrix} 1 & 0 & 11 & 0 & 3 \\ 0 & 1 & 3 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$
A basis for the row space is the set of nonzero rows
$$\{(1, 0, 11, 0, 3), (0, 1, 3, 0, 0), (0, 0, 0, 1, 0)\}.$$
The pivot columns are columns $1$, $2$, and $4$, so a basis for the column space consists of those columns of $A$:
$$\left\{\begin{bmatrix} 1 \\ -2 \\ -1 \\ -3 \end{bmatrix}, \begin{bmatrix} -2 \\ 5 \\ 3 \\ 8 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}\right\}.$$

**b.** The first three rows of $A$,
$$\mathbf{r}_1 = (1, -2, 5, 0, 3), \quad \mathbf{r}_2 = (-2, 5, -7, 0, -6), \quad \mathbf{r}_3 = (-1, 3, -2, 1, -3),$$
are linearly independent. The fourth row is
$$\mathbf{r}_4 = \mathbf{r}_2 + \mathbf{r}_3 = (-3, 8, -9, 1, -9),$$
so a basis consisting of rows of $A$ is $\{\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3\}$.
