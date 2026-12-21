---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q48.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 513 / book p. 499)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find an $LU$-decomposition of the coefficient matrix, and then use the method of Example 1 to solve the system.
$$\begin{bmatrix} 2 & -2 & -2 \\ 0 & -2 & 2 \\ -1 & 5 & 2 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -4 \\ -2 \\ 6 \end{bmatrix}$$

## Hint

Reduce the coefficient matrix to a row echelon form without row interchanges, keeping track of the multipliers.

## Solution

Elimination: multipliers $0$ (row 2) and $-\frac{1}{2}$ (row 3) for column 1, giving rows $[0, -2, 2]$ and $[0, 4, 1]$. Then the multiplier for row 3 in column 2 is $-2$, giving $[0, 0, 5]$. Hence
$$\begin{bmatrix} 2 & -2 & -2 \\ 0 & -2 & 2 \\ -1 & 5 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 0 & 0 \\ 0 & -2 & 0 \\ -1 & 4 & 5 \end{bmatrix}\begin{bmatrix} 1 & -1 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}.$$
Solve $L\mathbf{y} = \mathbf{b} = (-4, -2, 6)^T$: $y_1 = -2$, then $y_2 = 1$, then $-y_1 + 4y_2 + 5y_3 = 6 \Rightarrow y_3 = 0$.

Solve $U\mathbf{x} = \mathbf{y}$: $x_3 = 0$, then $x_2 - x_3 = 1 \Rightarrow x_2 = 1$, then $x_1 - x_2 - x_3 = -2 \Rightarrow x_1 = -1$.

Hence $\mathbf{x} = (-1, 1, 0)$.
