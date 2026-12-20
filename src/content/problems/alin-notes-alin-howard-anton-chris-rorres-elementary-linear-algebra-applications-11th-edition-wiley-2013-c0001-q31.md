---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 36 / book p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the augmented matrix for a linear system has been reduced by row operations to the given row echelon form. Solve the system.

(a) $\begin{bmatrix} 1 & -3 & 4 & 7 \\ 0 & 1 & 2 & 2 \\ 0 & 0 & 1 & 5 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 & 8 & -5 & 6 \\ 0 & 1 & 4 & -9 & 3 \\ 0 & 0 & 1 & 1 & 2 \end{bmatrix}$

(c) $\begin{bmatrix} 1 & 7 & -2 & 0 & -8 & -3 \\ 0 & 0 & 1 & 1 & 6 & 5 \\ 0 & 0 & 0 & 1 & 3 & 9 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

(d) $\begin{bmatrix} 1 & -3 & 7 & 1 \\ 0 & 1 & 4 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Work upward from the bottom row: the last pivot fixes its variable, then back-substitute into the equations above.

## Solution

(a) $x_3 = 5$, then $x_2 = 2 - 2x_3 = -8$, then $x_1 = 7 + 3x_2 - 4x_3 = -37$. Solution: $(-37, -8, 5)$.

(b) The leading variables are $x_1, x_2, x_3$ and $x_4 = t$ is free. Then $x_3 = 2 - t$, $x_2 = 3 - 4x_3 + 9t = -5 + 13t$, and $x_1 = 6 - 8x_3 + 5t = -10 + 13t$.

(c) Leading variables $x_1, x_3, x_4$; free $x_2 = s$, $x_5 = t$. Then $x_4 = 9 - 3t$, $x_3 = 5 - x_4 - 6t = -4 - 3t$, and $x_1 = -3 - 7x_2 + 2x_3 + 8t = -11 - 7s + 2t$.

(d) Leading variables $x_1, x_2, x_4$; free $x_3 = t$. Then $x_4 = 1$, $x_2 = -4t$, and $x_1 = 1 + 3x_2 - 7t = 1 - 19t$.