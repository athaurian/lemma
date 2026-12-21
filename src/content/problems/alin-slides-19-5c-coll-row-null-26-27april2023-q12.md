---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 12
question_label: "Basis ruang null"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 46-47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$A = \begin{bmatrix} -2 & -5 & 8 & 0 & -17 \\ 1 & 3 & -5 & 1 & 5 \\ 3 & 11 & -19 & 7 & 1 \\ 1 & 7 & -13 & 5 & -3 \end{bmatrix}, \qquad EBT(A) = \begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & -2 & 0 & 3 \\ 0 & 0 & 0 & 1 & -5 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$

Tentukan basis $\operatorname{Null}(A)$.

## Hint

Solve $EBT(A)\mathbf{x} = \mathbf{0}$: the pivot variables are $x_1$, $x_2$, $x_4$ and the free parameters are $x_3$ and $x_5$. Write each pivot variable in terms of the free ones.

## Solution

Let $\mathbf{x} = (x_1, x_2, x_3, x_4, x_5)^{T}$. The row operations preserve the solution set, so solve $EBT(A)\mathbf{x} = \mathbf{0}$:

$$x_1 + x_3 + x_5 = 0, \qquad x_2 - 2x_3 + 3x_5 = 0, \qquad x_4 - 5x_5 = 0.$$

With free parameters $x_3 = s$ and $x_5 = t$:

$$x_1 = -s - t, \qquad x_2 = 2s - 3t, \qquad x_4 = 5t.$$

Hence

$$\mathbf{x} = s\begin{bmatrix} -1 \\ 2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ -3 \\ 0 \\ 5 \\ 1 \end{bmatrix}, \qquad s, t \in \mathbb{R},$$

and

$$\operatorname{Basis Null}(A) = \left\{\begin{bmatrix} -1 \\ 2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -1 \\ -3 \\ 0 \\ 5 \\ 1 \end{bmatrix}\right\}.$$

The two vectors are independent (each has a $1$ in a position where the other has $0$), so $\operatorname{nulitas}(A) = 2$. With $\operatorname{rank}(A) = 3$ this agrees with $\operatorname{rank}(A) + \operatorname{nulitas}(A) = 3 + 2 = 5$, the number of columns.
