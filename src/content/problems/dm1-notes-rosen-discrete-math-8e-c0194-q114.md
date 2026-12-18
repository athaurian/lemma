---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q114"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 114
question_label: "2.6 #25"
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
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q114.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 218)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q107
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q113
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Use Exercises 18 and 24 to solve the system

$$
\begin{aligned}
7x_1 - 8x_2 + 5x_3 &= 5 \\
-4x_1 + 5x_2 - 3x_3 &= -3 \\
x_1 - x_2 + x_3 &= 0
\end{aligned}
$$

## Hint

The coefficient matrix is the one inverted in Exercise 18. Compute $X = A^{-1}B$ with $B = \begin{bmatrix} 5 & -3 & 0 \end{bmatrix}^t$.

## Solution

Here $A = \begin{bmatrix} 7 & -8 & 5 \\ -4 & 5 & -3 \\ 1 & -1 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 5 \\ -3 \\ 0 \end{bmatrix}$. By Exercise 18,

$$
A^{-1} = \begin{bmatrix} 2 & 3 & -1 \\ 1 & 2 & 1 \\ -1 & -1 & 3 \end{bmatrix}.
$$

By Exercise 24, $X = A^{-1}B$:

$$
X = \begin{bmatrix} 2 & 3 & -1 \\ 1 & 2 & 1 \\ -1 & -1 & 3 \end{bmatrix}\begin{bmatrix} 5 \\ -3 \\ 0 \end{bmatrix} = \begin{bmatrix} 10 - 9 \\ 5 - 6 \\ -5 + 3 \end{bmatrix} = \boxed{\begin{bmatrix} 1 \\ -1 \\ -2 \end{bmatrix}}.
$$

So $x_1 = 1$, $x_2 = -1$, $x_3 = -2$. Substitution checks: $7 + 8 - 10 = 5$, $-4 - 5 + 6 = -3$, $1 + 1 - 2 = 0$.
