---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 6
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-08-2b-inverse-matriks-feb-2023-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide repeats the label Latihan 4 from slide 20 with a different set of matrices."
---

## Problem

Latihan 4. Tentukan inverse matriks elementer berikut ini.

$$E_1 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 20 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad E_2 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}, \qquad E_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 15 & 1 \end{pmatrix}.$$

## Hint

Read each matrix as the identity after one row operation, then invert that operation: scale by the reciprocal, swap the same rows again, or subtract the added multiple.

## Solution

The matrix $E_1$ is $I$ with $R_2 \leftarrow 20R_2$, so its inverse is $R_2 \leftarrow \frac{1}{20}R_2$:
$$E_1^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \frac{1}{20} & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

The matrix $E_2$ is $I$ with $R_2 \leftrightarrow R_3$, and swapping twice restores $I$:
$$E_2^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} = E_2.$$

The matrix $E_3$ is $I$ with $R_3 \leftarrow R_3 + 15R_2$, so its inverse is $R_3 \leftarrow R_3 - 15R_2$:
$$E_3^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -15 & 1 \end{pmatrix}.$$
