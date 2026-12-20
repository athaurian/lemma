---
id: "alin-notes-2-b-inverse-matriks-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 6
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-b-inverse-matriks-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The worked answer slide (p. 21) illustrates the method with different numbers (4 instead of 2, and a row addition in row 1 instead of row 3), so the solutions here were recomputed for the printed matrices."
---

## Problem

Tentukan inverse matriks elementer berikut ini:

$$E_{1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 20 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

$$E_{2} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$$

$$E_{3} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 15 & 1 \end{pmatrix}$$

## Hint

Identify the single row operation that produces each matrix from the identity, then undo it.

## Solution

As with the previous version of this exercise, undo the single row operation:

$E_1$ comes from $R_2 \leftarrow 20R_2$, so $E_1^{-1}$ comes from $R_2 \leftarrow \frac{1}{20}R_2$:

$$E_{1}^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \frac{1}{20} & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

$E_2$ comes from $R_2 \leftrightarrow R_3$, and a swap is its own inverse:

$$E_{2}^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} = E_2.$$

$E_3$ comes from $R_3 \leftarrow 15R_2 + R_3$, so $E_3^{-1}$ comes from $R_3 \leftarrow -15R_2 + R_3$:

$$E_{3}^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -15 & 1 \end{pmatrix}.$$

Each statement is checked by multiplying $E_i E_i^{-1}$ and $E_i^{-1} E_i$ and getting $I_3$.