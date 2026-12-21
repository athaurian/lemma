---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 513 / book p. 499)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 1 and the $LU$-decomposition
$$\begin{bmatrix} 3 & -6 \\ -2 & 5 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ -2 & 1 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$$
to solve the system
$$3x_1 - 6x_2 = 0, \qquad -2x_1 + 5x_2 = 1.$$

## Hint

First solve $L\mathbf{y} = \mathbf{b}$ by forward substitution, then solve $U\mathbf{x} = \mathbf{y}$ by back substitution.

## Solution

With $L = \begin{bmatrix} 3 & 0 \\ -2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$:

Forward substitution in $L\mathbf{y} = \mathbf{b}$: $3y_1 = 0$, so $y_1 = 0$. Then $-2y_1 + y_2 = 1$, so $y_2 = 1$.

Back substitution in $U\mathbf{x} = \mathbf{y}$: $x_2 = 1$. Then $x_1 - 2x_2 = 0$, so $x_1 = 2$.

Hence $x_1 = 2$, $x_2 = 1$.
