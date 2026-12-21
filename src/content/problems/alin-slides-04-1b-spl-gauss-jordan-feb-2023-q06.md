---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 6
question_label: "Bentuk EB"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Bentuk EB.

Diberikan
$$A = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 1 & 1 & 0 \end{bmatrix}.$$

Tentukan bentuk-bentuk eselon baris dari matriks $A$. Tentukan $\operatorname{EBT}(A)$. Ada berapa bentuk eselon baris dari $A$? Ada berapa bentuk eselon baris tereduksi dari $A$?

## Hint

Reduce $A$ to echelon form first, then keep reducing. Stop once the leading 1s are the only nonzero entries of their columns, since that form is unique.

## Solution

One reduction path:
$$
\begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 1 & 1 & 0 \end{bmatrix}
\xrightarrow{R_3 \leftarrow R_3 - R_1}
\begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 0 & -1 & -3 \end{bmatrix}
\xrightarrow{R_3 \leftarrow R_3 + \frac{1}{2}R_2}
\begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & -\frac{5}{2} \end{bmatrix}.
$$
Normalizing the pivots and clearing upward:
$$
\xrightarrow{R_3 \leftarrow -\frac{2}{5}R_3}
\begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & 1 \end{bmatrix}
\xrightarrow{R_2 \leftarrow \frac{1}{2}(R_2 - R_3)}
\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\xrightarrow{R_1 \leftarrow R_1 - 2R_2 - 3R_3}
\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.
$$
Thus
$$\operatorname{EBT}(A) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = I_3.$$
This matches $\det A = -5 \neq 0$.

The row echelon form is not unique: because $A$ is nonsingular, every echelon form is upper triangular with 1s on the diagonal and zeros below it, while the entries above the diagonal can be changed freely by adding multiples of lower rows to upper rows. For instance
$$
\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\quad\text{and}\quad
\begin{bmatrix} 1 & 0 & 7 \\ 0 & 1 & 4 \\ 0 & 0 & 1 \end{bmatrix}
$$
are both echelon forms of $A$. Hence there are infinitely many echelon forms, but exactly one reduced echelon form.
