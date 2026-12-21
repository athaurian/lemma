---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 10
question_label: "Contoh 5: bukan matriks elementer"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 5: bukan matriks elementer

$$I = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{\text{minimal 3 kali obe}} B_1 = \begin{pmatrix} 1 & 0 & 0 & 8 \\ 0 & 7 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$$

$$I = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{\text{minimal 2 kali obe}} B_2 = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 7 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$$

$B_1$ dapat diperoleh dari $I$ dengan menerapkan minimal 3 kali operasi baris elementer. $B_2$ dapat diperoleh dari $I$ dengan menerapkan minimal 2 kali operasi baris elementer. Jadi $B_1$ dan $B_2$ bukan matriks elementer.

## Hint

Try to build each matrix from $I$ one row operation at a time, and count how many independent changes are needed. One operation can only do one thing.

## Solution

For $B_2$, two operations suffice:

$$I \xrightarrow{R_2 \leftarrow 7R_2} \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 7 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{R_3 \leftrightarrow R_4} B_2.$$

Two is also the minimum, since $B_2$ both scales row 2 by 7 and swaps rows 3 and 4, and a single row operation does only one of those.

For $B_1$, three operations suffice:

$$I \xrightarrow{R_2 \leftarrow 7R_2} \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 7 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix} \xrightarrow{R_3 \leftrightarrow R_4} \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 7 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix} \xrightarrow{R_1 \leftarrow R_1 + 8R_4} B_1.$$

Three is the minimum, since the scaling of row 2, the swap of rows 3 and 4, and the off-diagonal entry $8$ in position $(1,4)$ each require a separate operation. Hence neither $B_1$ nor $B_2$ is obtained from $I$ with exactly one operation, so neither is an elementary matrix.
