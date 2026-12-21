---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
question_number: 5
question_label: "4K dan 5K"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Hasil kali skalar dengan matriks (lanjutan)

Diberikan matriks $K_{3 \times 3}$

$$K = \begin{pmatrix} 1 & 4 & -9 \\ 3 & 7 & 0 \\ 5 & 9 & -13 \end{pmatrix}$$

$$4K = \begin{pmatrix} 4 & 16 & -36 \\ 12 & 28 & 0 \\ 20 & 36 & -52 \end{pmatrix}$$

$$5K = \begin{pmatrix} 5 & 20 & -45 \\ 15 & 35 & 0 \\ 25 & 45 & -65 \end{pmatrix}$$

## Hint

Each entry of $kK$ is $k$ times the corresponding entry of $K$. Check one entry per row and column.

## Solution

Every entry is multiplied by the same scalar:

$$4K = \begin{pmatrix} 4 \cdot 1 & 4 \cdot 4 & 4 \cdot (-9) \\ 4 \cdot 3 & 4 \cdot 7 & 4 \cdot 0 \\ 4 \cdot 5 & 4 \cdot 9 & 4 \cdot (-13) \end{pmatrix} = \begin{pmatrix} 4 & 16 & -36 \\ 12 & 28 & 0 \\ 20 & 36 & -52 \end{pmatrix}$$

$$5K = \begin{pmatrix} 5 \cdot 1 & 5 \cdot 4 & 5 \cdot (-9) \\ 5 \cdot 3 & 5 \cdot 7 & 5 \cdot 0 \\ 5 \cdot 5 & 5 \cdot 9 & 5 \cdot (-13) \end{pmatrix} = \begin{pmatrix} 5 & 20 & -45 \\ 15 & 35 & 0 \\ 25 & 45 & -65 \end{pmatrix}$$

Both printed products are correct.
