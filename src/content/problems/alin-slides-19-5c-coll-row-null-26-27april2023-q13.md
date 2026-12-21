---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 13
question_label: "Tentukan basis ruang Null"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 48)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$A = \begin{bmatrix} 1 & 1 & 1 & 4 \\ 4 & 1 & 2 & 4 \\ 10 & 10 & 10 & 40 \\ 0 & 2 & 0 & 4 \end{bmatrix}, \qquad ebt(A) = \begin{bmatrix} 1 & 0 & 0 & -1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

Tentukan basis ruang $\operatorname{Null}(A)$ (beserta nulitas dan rank $A$).

## Hint

Solve $ebt(A)\mathbf{x} = \mathbf{0}$. The pivot variables are $x_1, x_2, x_3$ and $x_4$ is the only free parameter.

## Solution

Let $\mathbf{x} = (x_1, x_2, x_3, x_4)^{T}$. Since row operations preserve the solution set, $A\mathbf{x} = \mathbf{0}$ is equivalent to $ebt(A)\mathbf{x} = \mathbf{0}$:

$$x_1 - x_4 = 0, \qquad x_2 + 2x_4 = 0, \qquad x_3 + 3x_4 = 0.$$

With the free parameter $x_4 = t$:

$$x_1 = t, \qquad x_2 = -2t, \qquad x_3 = -3t,$$

so

$$\mathbf{x} = t\begin{bmatrix} 1 \\ -2 \\ -3 \\ 1 \end{bmatrix}, \qquad t \in \mathbb{R},$$

and

$$\operatorname{Basis Null}(A) = \left\{\begin{bmatrix} 1 \\ -2 \\ -3 \\ 1 \end{bmatrix}\right\}.$$

There is one free parameter, so $\operatorname{nulitas}(A) = 1$, and with $4$ columns the rank-nullity relation gives $\operatorname{rank}(A) = 4 - 1 = 3$, matching the three pivots of $ebt(A)$.
