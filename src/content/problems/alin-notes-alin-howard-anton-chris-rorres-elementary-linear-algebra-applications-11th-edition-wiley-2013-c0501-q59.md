---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q59.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find a $PLU$-decomposition of $A$, and use it to solve the linear system $A\mathbf{x} = \mathbf{b}$ by the method of Exercises 11 and 12.
$$A = \begin{bmatrix} 0 & 3 & -2 \\ 1 & 1 & 4 \\ 2 & 2 & 5 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 7 \\ 5 \\ -2 \end{bmatrix}$$

## Hint

The $(1,1)$ entry is zero, so interchange rows 1 and 2 first.

## Solution

Interchange rows 1 and 2, with $P = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$. Then $PA = \begin{bmatrix} 1 & 1 & 4 \\ 0 & 3 & -2 \\ 2 & 2 & 5 \end{bmatrix}$ and elimination with multiplier $2$ gives
$$PA = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 & 4 \\ 0 & 3 & -2 \\ 0 & 0 & -3 \end{bmatrix}.$$
Now $P^{-1}\mathbf{b} = P\mathbf{b} = (5, 7, -2)^T$. Solve $L\mathbf{y} = P^{-1}\mathbf{b}$: $y_1 = 5$, $y_2 = 7$, $2y_1 + y_3 = -2 \Rightarrow y_3 = -12$.

Solve $U\mathbf{x} = \mathbf{y}$: $-3x_3 = -12 \Rightarrow x_3 = 4$, $3x_2 - 2x_3 = 7 \Rightarrow x_2 = 5$, $x_1 + x_2 + 4x_3 = 5 \Rightarrow x_1 = -16$.

Hence $\mathbf{x} = (-16, 5, 4)$.
