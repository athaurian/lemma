---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 2
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-2-inverse-matriks-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 1:

$$A = \begin{pmatrix} 1 & 2 \\ 4 & 6 \end{pmatrix}, \qquad A^{-1} = \begin{pmatrix} -3 & 1 \\ 2 & -\frac{1}{2} \end{pmatrix}$$

A adalah matriks yang memiliki invers.

## Hint

Use the definition of an inverse: multiply $A$ by the claimed $A^{-1}$ in both orders and check that both products are the identity matrix.

## Solution

$$AA^{-1} = \begin{pmatrix} 1 & 2 \\ 4 & 6 \end{pmatrix}\begin{pmatrix} -3 & 1 \\ 2 & -\frac{1}{2} \end{pmatrix} = \begin{pmatrix} -3+4 & 1-1 \\ -12+12 & 4-3 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I$$

$$A^{-1}A = \begin{pmatrix} -3 & 1 \\ 2 & -\frac{1}{2} \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 4 & 6 \end{pmatrix} = \begin{pmatrix} -3+4 & -6+6 \\ 2-2 & 4-3 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I$$

Both products equal $I$, so $A^{-1}$ is indeed the inverse of $A$.
