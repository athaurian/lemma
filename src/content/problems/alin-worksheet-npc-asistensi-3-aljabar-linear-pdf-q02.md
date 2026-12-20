---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 2
question_label: "Slide 6"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (pp. 6-7)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The statement is printed text, while the row-reduction solution is a handwritten image on slide 7 read from the page render."
---

## Problem

Diberikan $A$:

$$A = \begin{bmatrix} 1 & 2 & 0 \\ -1 & 1 & -2 \\ 2 & 0 & 3 \end{bmatrix}$$

Tentukan $A^{-1}$ dengan memanfaatkan operasi baris elementer.

## Hint

Adjoin the identity matrix, $[A \mid I]$, and eliminate until the left side is $I$. Every operation you apply to the left block is applied to the right block as well.

## Solution

Start with

$$\left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ -1 & 1 & -2 & 0 & 1 & 0 \\ 2 & 0 & 3 & 0 & 0 & 1 \end{array}\right].$$

Apply the row operations from the slide:

- $R_2 \leftarrow R_2 + R_3$
- $R_2 \leftarrow R_1 - R_2$
- $R_3 \leftarrow R_3 - 2R_1$
- $R_3 \leftarrow -(4R_2 + R_3)$
- $R_2 \leftarrow R_2 + R_3$
- $R_1 \leftarrow R_1 - 2R_2$

Following them step by step:

$$\left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 & 1 & 1 \\ 2 & 0 & 3 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 0 & 1 & -1 & 1 & -1 & -1 \\ 2 & 0 & 3 & 0 & 0 & 1 \end{array}\right]$$

$$\to \left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 0 & 1 & -1 & 1 & -1 & -1 \\ 0 & -4 & 3 & -2 & 0 & 1 \end{array}\right] \to \left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 0 & 1 & -1 & 1 & -1 & -1 \\ 0 & 0 & 1 & -2 & 4 & 3 \end{array}\right]$$

$$\to \left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & -1 & 3 & 2 \\ 0 & 0 & 1 & -2 & 4 & 3 \end{array}\right] \to \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 3 & -6 & -4 \\ 0 & 1 & 0 & -1 & 3 & 2 \\ 0 & 0 & 1 & -2 & 4 & 3 \end{array}\right]$$

Hence

$$A^{-1} = \begin{bmatrix} 3 & -6 & -4 \\ -1 & 3 & 2 \\ -2 & 4 & 3 \end{bmatrix},$$

and $A A^{-1} = I$ is checked in the verification script.