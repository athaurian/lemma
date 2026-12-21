---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q212"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 212
question_label: "6.4 Exercise 4"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q212.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–6, find the least squares solution of the equation $Ax = b$.

$$A = \begin{bmatrix} 2 & -2 \\ 1 & 1 \\ 3 & 1 \end{bmatrix}, \quad b = \begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}$$

## Hint

Solve $A^TAx = A^Tb$.

## Solution

$$A^TA = \begin{bmatrix} 14 & 0 \\ 0 & 6 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 6 \\ -4 \end{bmatrix},$$

so $14x_1 = 6$ and $6x_2 = -4$, that is $x = \left(\tfrac{3}{7}, -\tfrac{2}{3}\right)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q212.py` checks that $A^T(b-Ax) = 0$.
