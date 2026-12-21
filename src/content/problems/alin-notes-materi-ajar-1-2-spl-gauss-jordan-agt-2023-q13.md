---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 13
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 52)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints the answers a-g without mapping them back to the matrices. Each matrix is read as an augmented matrix with n = columns - 1 unknowns."
---

## Problem

Latihan 4: matriks augmented dalam bentuk eselon baris

Tentukan matriks augmented mana yang menyajikan spl konsisten dengan satu penyelesaian, tak hingga banyak penyelesaian dan tidak konsisten?

$$
A = \begin{pmatrix} 1 & 0 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{pmatrix}
$$

$$
B = \begin{pmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 1 \end{pmatrix}
$$

$$
C = \begin{pmatrix} 1 & 2 & 4 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$

$$
D = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{pmatrix}
$$

$$
E = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
$$

$$
F = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

$$
G = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
$$

## Hint

Read each matrix as $[A \mid b]$ with $n$ equal to the number of columns minus 1, then compare $\operatorname{rank}(A)$, $\operatorname{rank}([A \mid b])$ and $n$.

## Solution

For an augmented matrix with coefficient part $A$, constant column $b$ and $n$ unknowns:

- $\operatorname{rank}(A) < \operatorname{rank}([A \mid b])$: tidak konsisten.
- $\operatorname{rank}(A) = \operatorname{rank}([A \mid b]) = n$: konsisten with exactly one solution.
- $\operatorname{rank}(A) = \operatorname{rank}([A \mid b]) < n$: konsisten with infinitely many solutions.

$A$: $n = 3$, coefficient part $I_3$, both ranks 3: satu penyelesaian, namely $x_1 = 8$, $x_2 = 3$, $x_3 = 2$.

$B$: $n = 3$, coefficient rank 2 but augmented rank 3 because of the row $[0\ 0\ 0 \mid 1]$: tidak konsisten.

$C$: $n = 2$, coefficient rank 1 and augmented rank 1: tak hingga banyak penyelesaian, $x_1 = 4 - 2x_2$ with $x_2$ free.

$D$: $n = 2$, both ranks 2: satu penyelesaian, namely $x_1 = 2$, $x_2 = 3$.

$E$: $n = 2$, coefficient rank 1 but augmented rank 2 because of the row $[0\ 0 \mid 1]$: tidak konsisten.

$F$: $n = 2$, coefficient rank 2 but augmented rank 3 because of the last row $[0\ 0 \mid 1]$: tidak konsisten. The identity-looking block is only the coefficient part, and the third row still says $0 = 1$.

$G$: $n = 2$, coefficient rank 1 but augmented rank 2 because of the row $[0\ 0 \mid 1]$: tidak konsisten.

Ringkasan: satu penyelesaian for $A$ and $D$, tak hingga banyak penyelesaian for $C$, tidak konsisten for $B$, $E$, $F$ and $G$.
