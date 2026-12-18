---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q95"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 95
question_label: "2.6 #6"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q95.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Find a matrix $A$ such that

$$
\begin{bmatrix} 1 & 3 & 2 \\ 2 & 1 & 1 \\ 4 & 0 & 3 \end{bmatrix} A = \begin{bmatrix} 7 & 1 & 3 \\ 1 & 0 & 3 \\ -1 & -3 & 7 \end{bmatrix}.
$$

## Hint

The coefficient matrix has determinant $-11 \ne 0$, so it is invertible and $A$ is its inverse times the right-hand side.

## Solution

Let $M = \begin{bmatrix} 1 & 3 & 2 \\ 2 & 1 & 1 \\ 4 & 0 & 3 \end{bmatrix}$ and $N = \begin{bmatrix} 7 & 1 & 3 \\ 1 & 0 & 3 \\ -1 & -3 & 7 \end{bmatrix}$. Since $\det M = -11 \ne 0$,

$$
M^{-1} = -\frac{1}{11} \begin{bmatrix} 3 & -9 & 1 \\ -2 & -5 & 3 \\ -4 & 12 & -5 \end{bmatrix},
$$

and therefore

$$
A = M^{-1} N = \boxed{\begin{bmatrix} -1 & 0 & 1 \\ 2 & 1 & 0 \\ 1 & -1 & 1 \end{bmatrix}}.
$$

Indeed, multiplying $M$ by this $A$ returns $N$.
