---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q94"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 94
question_label: "2.6 #5"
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
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q94.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Find a matrix $A$ such that

$$
\begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix} A = \begin{bmatrix} 3 & 0 \\ 1 & 2 \end{bmatrix}.
$$

[Hint: Finding $A$ requires that you solve systems of linear equations.]

## Hint

The coefficient matrix $M = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}$ is invertible since its determinant is $5$, so $A = M^{-1}\begin{bmatrix} 3 & 0 \\ 1 & 2 \end{bmatrix}$.

## Solution

For $M = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}$, $\det M = 8 - 3 = 5$ and

$$
M^{-1} = \frac15 \begin{bmatrix} 4 & -3 \\ -1 & 2 \end{bmatrix}.
$$

Hence

$$
A = M^{-1} \begin{bmatrix} 3 & 0 \\ 1 & 2 \end{bmatrix}
= \frac15 \begin{bmatrix} 4 & -3 \\ -1 & 2 \end{bmatrix} \begin{bmatrix} 3 & 0 \\ 1 & 2 \end{bmatrix}
= \frac15 \begin{bmatrix} 9 & -6 \\ -1 & 4 \end{bmatrix}
= \boxed{\begin{bmatrix} \frac95 & -\frac65 \\ -\frac15 & \frac45 \end{bmatrix}}.
$$

Equivalently, solving the two linear systems $2a + 3c = 3$, $a + 4c = 1$ and $2b + 3d = 0$, $b + 4d = 2$ gives the same columns.
