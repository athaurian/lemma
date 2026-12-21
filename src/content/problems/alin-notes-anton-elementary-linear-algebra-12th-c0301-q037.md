---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q037"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 37
question_label: "4.9 Exercise 37"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q037.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

37. In each part, state whether the system is overdetermined or underdetermined. If overdetermined, find all values of the b's for which it is inconsistent, and if underdetermined, find all values of the b's for which it is inconsistent and all values for which it has infinitely many solutions.

a. $\begin{bmatrix} 1 & -1 \\ -3 & 1 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \\ b_3 \end{bmatrix}$

b. $\begin{bmatrix} 1 & -3 & 4 \\ -2 & -6 & 8 \end{bmatrix} \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \end{bmatrix}$

c. $\begin{bmatrix} 1 & -3 & 0 \\ -1 & 1 & 1 \end{bmatrix} \begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \end{bmatrix}$

## Hint

Compare the number of equations with the number of unknowns, then row reduce the augmented matrix to find when the last column becomes a pivot column.

## Solution

**a.** There are 3 equations and 2 unknowns, so the system is overdetermined. Row reduce the augmented matrix:
$$\begin{bmatrix} 1 & -1 & b_1 \\ -3 & 1 & b_2 \\ 0 & 1 & b_3 \end{bmatrix} \to \begin{bmatrix} 1 & -1 & b_1 \\ 0 & -2 & b_2 + 3b_1 \\ 0 & 1 & b_3 \end{bmatrix} \to \begin{bmatrix} 1 & -1 & b_1 \\ 0 & 1 & b_3 \\ 0 & 0 & \frac{b_2 + 3b_1}{2} + b_3 \end{bmatrix}.$$
The system is inconsistent exactly when the last row is a pivot row, that is when
$$\frac{3b_1 + b_2}{2} + b_3 \ne 0 \iff 3b_1 + b_2 + 2b_3 \ne 0.$$
When $3b_1 + b_2 + 2b_3 = 0$ the system is consistent and the solution is unique, $y = b_3$ and $x = b_1 + b_3$.

**b.** There are 2 equations and 3 unknowns, so the system is underdetermined. The two rows are not multiples of each other, so the coefficient matrix has rank 2 and the system is consistent for every choice of $\mathbf{b}$. For every $\mathbf{b}$ it has infinitely many solutions (one parameter). There is no $\mathbf{b}$ for which it is inconsistent.

**c.** There are 2 equations and 3 unknowns, so the system is underdetermined. The two rows are not multiples of each other, so the coefficient matrix has rank 2 and the system is consistent for every choice of $\mathbf{b}$. For every $\mathbf{b}$ it has infinitely many solutions (one parameter). There is no $\mathbf{b}$ for which it is inconsistent.
