---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 9
question_label: "Contoh 4: matriks elementer"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 4: matriks elementer

$$I = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{R_2 \leftarrow 7R_2} E_1 = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 7 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$$

$$I = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{R_3 \leftrightarrow R_4} E_2 = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$$

$E_1$ dapat diperoleh dari $I$ dengan satu kali operasi baris elementer. Jadi $E_1$ adalah matriks elementer.

$E_2$ dapat diperoleh dari $I$ dengan satu kali operasi baris elementer. Jadi $E_2$ adalah matriks elementer.

## Hint

An elementary matrix is what you get from the identity with exactly one elementary row operation. Match each matrix to the single operation shown.

## Solution

$E_1$ comes from $I_4$ by multiplying row 2 by 7, which is one elementary row operation of the first type. $E_2$ comes from $I_4$ by interchanging rows 3 and 4, which is one elementary row operation of the second type. By definition, both $E_1$ and $E_2$ are elementary matrices.
