---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q214"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 214
question_label: "6.4 Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q214.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–6, find the least squares solution of the equation $Ax = b$.

$$A = \begin{bmatrix} 2 & 0 & -1 \\ 1 & -2 & 2 \\ 2 & -1 & 0 \\ 0 & 1 & -1 \end{bmatrix}, \quad b = \begin{bmatrix} 0 \\ 6 \\ 0 \\ 6 \end{bmatrix}$$

## Hint

Solve the normal equation $A^TAx = A^Tb$.

## Solution

$$A^TA = \begin{bmatrix} 9 & -4 & 0 \\ -4 & 6 & -5 \\ 0 & -5 & 6 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 6 \\ -6 \\ 6 \end{bmatrix}.$$

Solving gives $x = (14, 30, 26)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q214.py` checks that $A^T(b-Ax) = 0$.
