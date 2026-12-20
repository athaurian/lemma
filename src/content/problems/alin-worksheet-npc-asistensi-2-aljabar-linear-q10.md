---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 10
question_label: "Slide 20"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-aljabar-linear-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Solution slide p. 21 is handwritten. It reduces the augmented matrix to [1 2/3 1/3 | 0; 0 0 0 | 1; 0 0 0 | 0] and concludes that the system is inconsistent."
---

## Problem

Diberikan SPL seperti berikut

$$\begin{aligned} 3x + 2y + z &= 6 \\ 6x + 4y + 2z &= 12 \\ 18x + 12y + 6z &= 32 \end{aligned}$$

Tentukan EBT-nya dan jenis penyelesaian SPL-nya

## Hint

Write the augmented matrix and eliminate the first column. Watch what happens to the right-hand side of the third row.

## Solution

Start from the augmented matrix

$$\left[\begin{array}{ccc|c} 3 & 2 & 1 & 6 \\ 6 & 4 & 2 & 12 \\ 18 & 12 & 6 & 32 \end{array}\right]$$

Apply elementary row operations:

- $R_2 \leftarrow R_2 - 2R_1$ gives the row $[\,0\ \ 0\ \ 0 \mid 0\,]$.
- $R_3 \leftarrow R_3 - 6R_1$ gives the row $[\,0\ \ 0\ \ 0 \mid -4\,]$.
- $R_3 \leftarrow -\frac{1}{4}R_3$ turns that row into $[\,0\ \ 0\ \ 0 \mid 1\,]$.
- $R_1 \leftarrow \frac{1}{3}R_1$ gives $[\,1\ \ \frac{2}{3}\ \ \frac{1}{3} \mid 2\,]$.
- Swap $R_2$ and $R_3$, then $R_1 \leftarrow R_1 - 2R_2$.

The reduced row echelon form of the augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & \frac{2}{3} & \frac{1}{3} & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

The second row says $0 = 1$, so the system is inconsistent and has no solution. In other words, the coefficient matrix has rank 1, while the augmented matrix has rank 2.