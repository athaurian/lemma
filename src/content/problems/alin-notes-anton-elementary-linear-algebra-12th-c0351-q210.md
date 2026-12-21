---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q210"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 210
question_label: "6.4 Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q210.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find the associated normal equation.

$$\begin{bmatrix} 2 & -1 & 0 \\ 3 & 1 & 2 \\ -1 & 4 & 5 \\ 1 & 2 & 4 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -1 \\ 0 \\ 1 \\ 2 \end{bmatrix}$$

## Hint

Compute $A^TA$ and $A^Tb$, then write $A^TAx = A^Tb$.

## Solution

$$A^TA = \begin{bmatrix} 15 & -1 & 5 \\ -1 & 22 & 30 \\ 5 & 30 & 45 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} -1 \\ 9 \\ 13 \end{bmatrix}.$$

The normal equation is

$$\begin{bmatrix} 15 & -1 & 5 \\ -1 & 22 & 30 \\ 5 & 30 & 45 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -1 \\ 9 \\ 13 \end{bmatrix}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q210.py` recomputes $A^TA$ and $A^Tb$.
