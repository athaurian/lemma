---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q46.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

Find the standard matrix $A$ for the linear transformation $T : R^3 \to R^3$ for which
$$T\left(\begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}\right) = \begin{bmatrix} 2 \\ -3 \\ 10 \end{bmatrix},\quad T\left(\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}\right) = \begin{bmatrix} 1 \\ 3 \\ 8 \end{bmatrix},\quad T\left(\begin{bmatrix} -3 \\ -1 \\ 2 \end{bmatrix}\right) = \begin{bmatrix} -5 \\ -11 \\ 7 \end{bmatrix}.$$

## Hint

$A = BX^{-1}$, where the columns of $X$ are the given input vectors and the columns of $B$ are their images.

## Solution

Let
$$X = \begin{bmatrix} 1 & 1 & -3 \\ 0 & 1 & -1 \\ 2 & 1 & 2 \end{bmatrix},\qquad B = \begin{bmatrix} 2 & 1 & -5 \\ -3 & 3 & -11 \\ 10 & 8 & 7 \end{bmatrix}.$$
Since $AX = B$ and $\det X = 7 \neq 0$,
$$A = BX^{-1} = \begin{bmatrix} 2 & -1 & 0 \\ 1 & 4 & -2 \\ 0 & 3 & 5 \end{bmatrix}.$$

Check: $A\begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix} = \begin{bmatrix} 2 \\ -3 \\ 10 \end{bmatrix}$, $A\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 3 \\ 8 \end{bmatrix}$, and $A\begin{bmatrix} -3 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} -5 \\ -11 \\ 7 \end{bmatrix}$.
