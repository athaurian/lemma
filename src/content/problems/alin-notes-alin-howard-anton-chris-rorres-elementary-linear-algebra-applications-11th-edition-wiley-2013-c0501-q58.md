---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q58.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find a $PLU$-decomposition of $A$, and use it to solve the linear system $A\mathbf{x} = \mathbf{b}$ by the method of Exercises 11 and 12.
$$A = \begin{bmatrix} 3 & -1 & 0 \\ 3 & -1 & 1 \\ 0 & 2 & 1 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} -2 \\ 1 \\ 4 \end{bmatrix}$$

## Hint

The first pivot is $3$. After eliminating column 1 a zero pivot appears, so interchange the remaining rows.

## Solution

Eliminating with row 1 gives rows $[0, 0, 1]$ and $[0, 2, 1]$. Interchanging these two rows, with
$$P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix},$$
gives
$$PA = \begin{bmatrix} 3 & -1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}\begin{bmatrix} 3 & -1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 1 \end{bmatrix}.$$
Now $P^{-1}\mathbf{b} = P\mathbf{b} = (-2, 4, 1)^T$. Solve $L\mathbf{y} = P^{-1}\mathbf{b}$: $y_1 = -2$, $y_2 = 4$, $y_1 + y_3 = 1 \Rightarrow y_3 = 3$.

Solve $U\mathbf{x} = \mathbf{y}$: $x_3 = 3$, $2x_2 + x_3 = 4 \Rightarrow x_2 = \frac{1}{2}$, $3x_1 - x_2 = -2 \Rightarrow x_1 = -\frac{1}{2}$.

Hence $\mathbf{x} = \left(-\frac{1}{2}, \frac{1}{2}, 3\right)$.
