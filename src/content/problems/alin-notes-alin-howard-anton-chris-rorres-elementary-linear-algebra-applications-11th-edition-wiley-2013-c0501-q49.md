---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q49.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 513 / book p. 499)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find an $LU$-decomposition of the coefficient matrix, and then use the method of Example 1 to solve the system.
$$\begin{bmatrix} -3 & 12 & -6 \\ 1 & -2 & 2 \\ 0 & 1 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -33 \\ 7 \\ -1 \end{bmatrix}$$

## Hint

Divide the first row by $-3$, then eliminate below each pivot.

## Solution

Elimination: the first pivot is $-3$, with multipliers $-\frac{1}{3}$ and $0$, giving rows $[0, 2, 0]$ and $[0, 1, 1]$. The second pivot is $2$ with multiplier $\frac{1}{2}$, giving $[0, 0, 1]$. Hence
$$\begin{bmatrix} -3 & 12 & -6 \\ 1 & -2 & 2 \\ 0 & 1 & 1 \end{bmatrix} = \begin{bmatrix} -3 & 0 & 0 \\ 1 & 2 & 0 \\ 0 & 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & -4 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
Solve $L\mathbf{y} = \mathbf{b} = (-33, 7, -1)^T$: $y_1 = 11$, then $y_1 + 2y_2 = 7 \Rightarrow y_2 = -2$, then $y_2 + y_3 = -1 \Rightarrow y_3 = 1$.

Solve $U\mathbf{x} = \mathbf{y}$: $x_3 = 1$, then $x_2 = -2$, then $x_1 - 4x_2 + 2x_3 = 11 \Rightarrow x_1 = 1$.

Hence $\mathbf{x} = (1, -2, 1)$.
