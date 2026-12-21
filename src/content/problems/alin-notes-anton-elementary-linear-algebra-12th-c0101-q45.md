---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q45.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

Find the standard matrix $A$ for the linear transformation $T : R^2 \to R^2$ for which
$$T\left(\begin{bmatrix} 1 \\ 1 \end{bmatrix}\right) = \begin{bmatrix} 1 \\ -2 \end{bmatrix},\qquad T\left(\begin{bmatrix} 2 \\ 3 \end{bmatrix}\right) = \begin{bmatrix} -2 \\ 5 \end{bmatrix}.$$

## Hint

Write $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and solve the resulting linear systems from $A\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$ and $A\begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} -2 \\ 5 \end{bmatrix}$, or note that $A = B X^{-1}$ where the columns of $X$ are the inputs and the columns of $B$ are the outputs.

## Solution

Let $X = \begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}$ (input columns) and $B = \begin{bmatrix} 1 & -2 \\ -2 & 5 \end{bmatrix}$ (output columns). Then $AX = B$, and $X^{-1} = \begin{bmatrix} 3 & -2 \\ -1 & 1 \end{bmatrix}$, so
$$A = BX^{-1} = \begin{bmatrix} 1 & -2 \\ -2 & 5 \end{bmatrix}\begin{bmatrix} 3 & -2 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & -4 \\ -11 & 9 \end{bmatrix}.$$

Check: $A\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$ and $A\begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} -2 \\ 5 \end{bmatrix}$.
