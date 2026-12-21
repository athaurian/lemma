---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q241"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 241
question_label: "6.4 Exercise T1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q241.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 399 / book p. 385)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Use Theorem 6.4.4 to show that the following linear system has a unique least squares solution, and use the method of Example 1 to find it.

$$x_1+x_2+x_3 = 1$$
$$4x_1+2x_2+x_3 = 10$$
$$9x_1+3x_2+x_3 = 9$$
$$16x_1+4x_2+x_3 = 16$$

b. Check your result in part (a) using Formula (9).

## Hint

Show that the columns of the coefficient matrix are linearly independent, then solve the normal equation.

## Solution

The coefficient matrix is

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 4 & 2 & 1 \\ 9 & 3 & 1 \\ 16 & 4 & 1 \end{bmatrix}.$$

Its columns are linearly independent (for example $A^TA$ is invertible), so by Theorem 6.4.4 the system has a unique least squares solution $x = (A^TA)^{-1}A^Tb$.

$$A^TA = \begin{bmatrix} 378 & 100 & 30 \\ 100 & 30 & 10 \\ 30 & 10 & 4 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 480 & 130 & 36 \end{bmatrix}^T$$

Solving $A^TAx = A^Tb$ gives

$$x = \left(-\tfrac12, \tfrac{69}{10}, -\tfrac92\right).$$

b. Formula (9), $x = (A^TA)^{-1}A^Tb$, gives the same vector, since the inverse computation

$$(A^TA)^{-1} = \begin{bmatrix} 1/4 & -5/4 & 5/4 \\ -5/4 & 79/20 & -5/2 \\ 5/4 & -5/2 & 31/10 \end{bmatrix}$$

produces $x = (-1/2, 69/10, -9/2)$ again.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q241.py` checks the solution against the normal equation and Formula (9).
