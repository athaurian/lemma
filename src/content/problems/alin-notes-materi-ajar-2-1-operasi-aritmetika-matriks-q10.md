---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
question_number: 10
question_label: "Contoh 11: A^2 dan A^3"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 28)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 11:

$$A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$$

$$A^2 = \qquad A^3 = A^1 A^2 =$$

## Hint

$A^2 = AA$ and $A^3 = A A^2$. Multiply rows of the left factor by columns of the right factor.

## Solution

$$A^2 = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2 \cdot 2 + 3 \cdot 1 & 2 \cdot 3 + 3 \cdot 2 \\ 1 \cdot 2 + 2 \cdot 1 & 1 \cdot 3 + 2 \cdot 2 \end{pmatrix} = \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix}$$

$$A^3 = A A^2 = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix} = \begin{pmatrix} 2 \cdot 7 + 3 \cdot 4 & 2 \cdot 12 + 3 \cdot 7 \\ 1 \cdot 7 + 2 \cdot 4 & 1 \cdot 12 + 2 \cdot 7 \end{pmatrix} = \begin{pmatrix} 26 & 45 \\ 15 & 26 \end{pmatrix}$$

The same result comes from $A^2 A$, which illustrates the rule $A^{n+m} = A^n A^m$ stated on the slide.
