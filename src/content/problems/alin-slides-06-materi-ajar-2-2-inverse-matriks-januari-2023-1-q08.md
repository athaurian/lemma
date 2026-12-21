---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 8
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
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

$E_1$ comes from $I_4$ by multiplying row 2 by 7, which is one elementary row operation of the first type.

$E_2$ comes from $I_4$ by interchanging rows 3 and 4, which is one elementary row operation of the second type.

By definition, both $E_1$ and $E_2$ are elementary matrices.
