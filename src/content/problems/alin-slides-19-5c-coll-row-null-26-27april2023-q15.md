---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 15
question_label: "Contoh: rank dan nulitas matriks"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 52-54, 77-78)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "The example is stated on page 52 and solved across pages 53-54 and 77-78."
  - "Academic year and term are not printed on the slides."
---

## Problem

Tentukan rank dan nulitas dari matriks

$$A = \begin{bmatrix} -1 & 2 & 0 & 4 & 5 & -3 \\ 3 & -7 & 2 & 0 & 1 & 4 \\ 2 & -5 & 2 & 4 & 6 & 1 \\ 4 & -9 & 2 & -4 & -4 & 7 \end{bmatrix}.$$

## Hint

Reduce $A$ to reduced row echelon form. Rank is the number of pivots (nonzero rows), and nullity is the number of columns minus rank, equal to the number of free parameters of $A\mathbf{x} = \mathbf{0}$.

## Solution

**Reduction.** Row-reducing $A$ gives

$$EBT(A) = \begin{bmatrix} 1 & 0 & -4 & -28 & -37 & 13 \\ 0 & 1 & -2 & -12 & -16 & 5 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$

**Rank.** There are two nonzero rows, hence two pivots:

$$\operatorname{rank}(A) = 2.$$

Equivalently, $\operatorname{rank}(A) = \dim \operatorname{Row}(A) = \dim \operatorname{Coll}(A) = 2$.

**Nulitas.** The matrix has $6$ columns, so

$$\operatorname{nulitas}(A) = 6 - 2 = 4.$$

The two equations are $x_1 - 4x_3 - 28x_4 - 37x_5 + 13x_6 = 0$ and $x_2 - 2x_3 - 12x_4 - 16x_5 + 5x_6 = 0$, which give

$$x_1 = 4x_3 + 28x_4 + 37x_5 - 13x_6, \qquad x_2 = 2x_3 + 12x_4 + 16x_5 - 5x_6.$$

With $x_3 = r$, $x_4 = s$, $x_5 = t$, $x_6 = u$:

$$\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \\ x_6 \end{bmatrix} = r\begin{bmatrix} 4 \\ 2 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix} + s\begin{bmatrix} 28 \\ 12 \\ 0 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} 37 \\ 16 \\ 0 \\ 0 \\ 1 \\ 0 \end{bmatrix} + u\begin{bmatrix} -13 \\ -5 \\ 0 \\ 0 \\ 0 \\ 1 \end{bmatrix}.$$

The four vectors on the right are independent and span $\operatorname{Null}(A)$, so they form a basis and $\operatorname{nulitas}(A) = 4$, as expected.
