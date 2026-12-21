---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q211"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 211
question_label: "6.4 Exercise 3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q211.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–6, find the least squares solution of the equation $Ax = b$.

$$A = \begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix}, \quad b = \begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix}$$

## Hint

Solve the normal equation $A^TAx = A^Tb$.

## Solution

From Exercise 1, the normal equation is

$$\begin{bmatrix} 21 & 25 \\ 25 & 35 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 20 \\ 20 \end{bmatrix}.$$

Its determinant is $21\cdot35-25^2 = 735-625 = 110 \neq 0$, and solving,

$$x_1 = \frac{20\cdot35-25\cdot20}{110} = \frac{200}{110} = \frac{20}{11}, \quad x_2 = \frac{21\cdot20-25\cdot20}{110} = \frac{-80}{110} = -\frac{8}{11}.$$

So $x = \left(\tfrac{20}{11}, -\tfrac{8}{11}\right)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q211.py` checks that $A^T(b-Ax) = 0$.
