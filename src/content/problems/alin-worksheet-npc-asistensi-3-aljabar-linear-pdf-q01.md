---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 1
question_label: "Slide 4"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (pp. 4-5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slides 4-5 are a worked Contoh. The statement is printed text, while the elimination steps are a handwritten image read from the page render."
---

## Problem

Tentukan Invers dari matriks berikut dengan menggunakan operasi baris elementer.

$$A = \begin{bmatrix} 2 & 1 & 0 \\ 4 & 3 & 1 \\ 1 & 2 & 2 \end{bmatrix}$$

## Hint

Form the augmented matrix $[A \mid I]$ and apply elementary row operations until the left block becomes the identity. The right block is then $A^{-1}$.

## Solution

Write the augmented matrix and row-reduce its left block to $I$.

$$\left[\begin{array}{ccc|ccc} 2 & 1 & 0 & 1 & 0 & 0 \\ 4 & 3 & 1 & 0 & 1 & 0 \\ 1 & 2 & 2 & 0 & 0 & 1 \end{array}\right]$$

First set of operations:

- $R_1 \leftarrow \frac{1}{2}R_1$
- $R_2 \leftarrow R_2 - 4R_1$
- $R_3 \leftarrow R_3 - R_1$

$$\left[\begin{array}{ccc|ccc} 1 & \frac{1}{2} & 0 & \frac{1}{2} & 0 & 0 \\ 0 & 1 & 1 & -2 & 1 & 0 \\ 0 & \frac{3}{2} & 2 & -\frac{1}{2} & 0 & 1 \end{array}\right]$$

Next clear the remaining entries of the second column:

- $R_1 \leftarrow R_1 - \frac{1}{2}R_2$
- $R_3 \leftarrow R_3 - \frac{3}{2}R_2$

$$\left[\begin{array}{ccc|ccc} 1 & 0 & -\frac{1}{2} & \frac{3}{2} & -\frac{1}{2} & 0 \\ 0 & 1 & 1 & -2 & 1 & 0 \\ 0 & 0 & \frac{1}{2} & \frac{5}{2} & -\frac{3}{2} & 1 \end{array}\right]$$

Finally normalize the third pivot and clear its column:

- $R_3 \leftarrow 2R_3$
- $R_1 \leftarrow R_1 + \frac{1}{2}R_3$
- $R_2 \leftarrow R_2 - R_3$

$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 4 & -2 & 1 \\ 0 & 1 & 0 & -7 & 4 & -2 \\ 0 & 0 & 1 & 5 & -3 & 2 \end{array}\right]$$

The left block is the identity, so

$$A^{-1} = \begin{bmatrix} 4 & -2 & 1 \\ -7 & 4 & -2 \\ 5 & -3 & 2 \end{bmatrix}.$$

Indeed $A A^{-1} = I$, which a SymPy check in the verification script confirms.