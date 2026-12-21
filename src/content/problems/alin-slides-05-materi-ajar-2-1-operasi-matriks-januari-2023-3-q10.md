---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 10
question_label: "Contoh 11: A^2 dan A^3"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh 11:

$$A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$$

$$A^2 = \qquad A^3 = A^1 A^2 =$$

## Hint

$A^2 = AA$ and $A^3 = A A^2$. Multiply the rows of the left factor by the columns of the right factor.

## Solution

$$A^2 = AA = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2 \cdot 2 + 3 \cdot 1 & 2 \cdot 3 + 3 \cdot 2 \\ 1 \cdot 2 + 2 \cdot 1 & 1 \cdot 3 + 2 \cdot 2 \end{pmatrix} = \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix}$$

$$A^3 = A A^2 = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix} = \begin{pmatrix} 2 \cdot 7 + 3 \cdot 4 & 2 \cdot 12 + 3 \cdot 7 \\ 1 \cdot 7 + 2 \cdot 4 & 1 \cdot 12 + 2 \cdot 7 \end{pmatrix} = \begin{pmatrix} 26 & 45 \\ 15 & 26 \end{pmatrix}$$

The same value comes from $A^2 A$, which illustrates the rule $A^{n+m} = A^n A^m$ stated on the slide.
