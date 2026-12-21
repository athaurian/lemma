---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q213"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 213
question_label: "6.4 Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q213.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–6, find the least squares solution of the equation $Ax = b$.

$$A = \begin{bmatrix} 1 & 0 & -1 \\ 2 & 1 & -2 \\ 1 & 1 & 0 \\ 1 & 1 & -1 \end{bmatrix}, \quad b = \begin{bmatrix} 6 \\ 0 \\ 9 \\ 3 \end{bmatrix}$$

## Hint

Form the normal equation and solve it.

## Solution

$$A^TA = \begin{bmatrix} 7 & 4 & -6 \\ 4 & 3 & -3 \\ -6 & -3 & 6 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 18 \\ 12 \\ -9 \end{bmatrix}.$$

Solving $A^TAx = A^Tb$ gives $x = (12, -3, 9)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q213.py` checks that $A^T(b-Ax) = 0$.
