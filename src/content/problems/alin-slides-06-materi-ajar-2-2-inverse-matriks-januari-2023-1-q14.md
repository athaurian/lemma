---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 14
question_label: "Latihan 7: bagian 1"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 7

1. Tentukan solusi spl berikut

$$\begin{aligned} 4a + 2b &= 18 \\ 2a + 2b &= 14 \end{aligned}$$

## Hint

Write the system as $A\mathbf{x} = \mathbf{b}$, invert the coefficient matrix, and compute $\mathbf{x} = A^{-1}\mathbf{b}$.

## Solution

With $\mathbf{x} = \begin{pmatrix} a \\ b \end{pmatrix}$,

$$\begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} 18 \\ 14 \end{pmatrix}.$$

Since $\det A = 4 \cdot 2 - 2 \cdot 2 = 4 \neq 0$,

$$A^{-1} = \frac{1}{4}\begin{pmatrix} 2 & -2 \\ -2 & 4 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}.$$

Therefore

$$\mathbf{x} = A^{-1}\mathbf{b} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}\begin{pmatrix} 18 \\ 14 \end{pmatrix} = \begin{pmatrix} 9-7 \\ -9+14 \end{pmatrix} = \begin{pmatrix} 2 \\ 5 \end{pmatrix},$$

so $a = 2$ and $b = 5$. Check: $4(2) + 2(5) = 18$ and $2(2) + 2(5) = 14$.
