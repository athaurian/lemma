---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 7
question_label: "Spl tidak konsisten"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 28)"
rubric_files: []
has_diagram: false
---

## Problem

Spl tidak konsisten

Matriks augmented spl dalam bentuk ebt:

$$\left[\begin{array}{ccc|c} 1 & 1 & 5 & 0 \\ 0 & 1 & 8 & 4 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

Latihan: sajikan dalam bentuk spl biasa.

## Hint

Name the unknown of every coefficient column and read each row as an equation. Pay attention to the last row.

## Solution

The rows are the equations

$$
\begin{aligned}
x + y + 5z &= 0 \\
y + 8z &= 4 \\
0x + 0y + 0z &= 1
\end{aligned}
$$

Spl tidak mempunyai penyelesaian. Cermati persamaan ke tiga (baris ke-3 matriks di atas): $0x + 0y + 0z = 1$. Tidak ada nilai yang jika disubstitusikan ke $x$, $y$, $z$ membuat persamaan dipenuhi, because the left side is always 0.

Equivalently, the coefficient matrix has rank 2 while the augmented matrix has rank 3, so the third row $[0\ 0\ 0\ |\ 1]$ signals inconsistency.
