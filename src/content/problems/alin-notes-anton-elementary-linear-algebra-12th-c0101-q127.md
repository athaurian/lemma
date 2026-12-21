---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

Consider an open economy with consumption matrix
$$C = \begin{bmatrix} \frac{1}{2} & 0 \\ 0 & 1 \end{bmatrix}.$$

(a) Show that the economy can meet a demand of $d_1 = 2$ units from the first sector and $d_2 = 0$ units from the second sector, but it cannot meet a demand of $d_1 = 2$ units from the first sector and $d_2 = 1$ unit from the second sector.

(b) Give both a mathematical and an economic explanation of the result in part (a).

## Hint

Write out the two equations of $(I - C)\mathbf{x} = \mathbf{d}$ for this matrix.

## Solution

Here
$$I - C = \begin{bmatrix} \frac{1}{2} & 0 \\ 0 & 0 \end{bmatrix},$$
so the Leontief equation $(I - C)\mathbf{x} = \mathbf{d}$ is the pair of equations
$$\frac{1}{2}x_1 = d_1, \qquad 0 = d_2.$$

(a) For $\mathbf{d} = \begin{bmatrix} 2 \\ 0 \end{bmatrix}$ the equations are $\frac{1}{2}x_1 = 2$ and $0 = 0$, so $x_1 = 4$ and $x_2$ is free. Taking $\mathbf{x} = \begin{bmatrix} 4 \\ 0 \end{bmatrix}$ gives a nonnegative production vector, so this demand can be met.

For $\mathbf{d} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$ the second equation reads $0 = 1$, which is impossible, so this demand cannot be met.

(b) Mathematically, $I - C$ is singular: its second row is zero, so the system is consistent only for demand vectors with $d_2 = 0$, and for those it has infinitely many solutions because $x_2$ is free. Economically, producing one dollar of sector 2's output requires one dollar of sector 2's own output, so sector 2 consumes everything it produces and has nothing left for the open sector. Sector 1 keeps only half of its output, so it can supply the outside demand.
