---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 5
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-08-2b-inverse-matriks-feb-2023-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The worked answer slide 21 uses different numbers than this exercise (E1 with 4 and E3 with -4), so the inverses are recomputed from the printed matrices."
---

## Problem

Latihan 4. Tentukan inverse matriks elementer berikut ini. Jelaskan cara yang dipergunakan.

$$E_1 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad E_2 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}, \qquad E_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 5 & 1 \end{pmatrix}.$$

## Hint

Each elementary matrix is the identity after exactly one elementary row operation, and its inverse is the identity after the inverse row operation: undo a scaling by the reciprocal, a swap by the same swap, and adding a multiple of a row by subtracting that multiple.

## Solution

An elementary matrix is obtained from $I$ by one elementary row operation (OBE). Its inverse is obtained by applying the inverse OBE to $I$:

The matrix $E_1$ comes from $I$ with $R_2 \leftarrow 2R_2$. The inverse operation is $R_2 \leftarrow \frac{1}{2}R_2$, hence
$$E_1^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \frac{1}{2} & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

The matrix $E_2$ comes from $I$ with $R_2 \leftrightarrow R_3$. Swapping the same two rows again restores $I$, hence $E_2^{-1} = E_2$:
$$E_2^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}.$$

The matrix $E_3$ comes from $I$ with $R_3 \leftarrow R_3 + 5R_2$. The inverse operation is $R_3 \leftarrow R_3 - 5R_2$, hence
$$E_3^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -5 & 1 \end{pmatrix}.$$

Each answer is checked by multiplying with the original matrix to get $I$.
