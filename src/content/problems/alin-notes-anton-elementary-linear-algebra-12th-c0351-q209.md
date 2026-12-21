---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q209"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 209
question_label: "6.4 Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q209.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find the associated normal equation.

$$\begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix}$$

## Hint

The normal equation associated with $Ax = b$ is $A^TAx = A^Tb$.

## Solution

$$A^TA = \begin{bmatrix} 1 & 2 & 4 \\ -1 & 3 & 5 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 21 & 25 \\ 25 & 35 \end{bmatrix},$$

$$A^Tb = \begin{bmatrix} 1 & 2 & 4 \\ -1 & 3 & 5 \end{bmatrix}\begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix} = \begin{bmatrix} 20 \\ 20 \end{bmatrix}.$$

The normal equation is

$$\begin{bmatrix} 21 & 25 \\ 25 & 35 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 20 \\ 20 \end{bmatrix}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q209.py` recomputes $A^TA$ and $A^Tb$.
