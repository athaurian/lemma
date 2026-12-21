---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q020"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 20
question_label: "4.9 Exercise 20"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q020.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19-20 use the method of Example 5 to find bases for the four fundamental spaces of the matrix.

20. $A = \begin{bmatrix} 1 & 2 & 3 & 1 & 1 \\ 2 & 8 & 0 & 1 & 2 \\ 0 & 4 & -6 & 0 & 1 \\ 1 & 0 & 0 & 0 & 0 \end{bmatrix}$

## Hint

Reduce $A$ to reduced row echelon form. The nonzero rows give a basis of the row space, the pivot columns of $A$ give a basis of the column space, the solution of $A\mathbf{x} = \mathbf{0}$ gives a basis of the null space, and the solution of $A^T\mathbf{y} = \mathbf{0}$ gives a basis of the null space of $A^T$.

## Solution

Row reduce:
$$A \to \begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & \frac{1}{8} \\ 0 & 0 & 1 & 0 & -\frac{1}{12} \\ 0 & 0 & 0 & 1 & 1 \end{bmatrix}.$$
The rank is 4, the nullity is $5 - 4 = 1$, and the left nullity is $4 - 4 = 0$.

**Row space:** dimension 4, basis
$$\left\{\begin{bmatrix} 1 & 0 & 0 & 0 & 0 \end{bmatrix},\ \begin{bmatrix} 0 & 1 & 0 & 0 & \frac{1}{8} \end{bmatrix},\ \begin{bmatrix} 0 & 0 & 1 & 0 & -\frac{1}{12} \end{bmatrix},\ \begin{bmatrix} 0 & 0 & 0 & 1 & 1 \end{bmatrix}\right\}.$$

**Column space:** dimension 4, basis formed by the pivot columns of $A$ (columns 1 to 4):
$$\left\{\begin{bmatrix} 1 \\ 2 \\ 0 \\ 1 \end{bmatrix},\ \begin{bmatrix} 2 \\ 8 \\ 4 \\ 0 \end{bmatrix},\ \begin{bmatrix} 3 \\ 0 \\ -6 \\ 0 \end{bmatrix},\ \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix}\right\}.$$

**Null space:** dimension 1. From the reduced form, $x_1 = 0$, $x_2 = -\frac{1}{8}x_5$, $x_3 = \frac{1}{12}x_5$ and $x_4 = -x_5$, so a basis is $\left\{\begin{bmatrix} 0 \\ -\frac{1}{8} \\ \frac{1}{12} \\ -1 \\ 1 \end{bmatrix}\right\}$.

**Null space of $A^T$:** dimension 0, basis $\emptyset$ (it is $\{\mathbf{0}\}$).

Check: $4 + 1 = 5$ columns and $4 + 0 = 4$ rows.
