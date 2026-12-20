---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 10
question_label: "Latihan 4"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q10.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 42)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints no answers; each matrix is read as an augmented matrix with n = (columns - 1) unknowns."
---

## Problem

Tentukan spl konsisten dengan satu penyelesaian, tak hingga banyak penyelesaian dan tidak konsisten?

$$A = \begin{pmatrix} 1 & 0 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{pmatrix}$$

$$B = \begin{pmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 1 \end{pmatrix}$$

$$C = \begin{pmatrix} 1 & 2 & 4 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$

$$D = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{pmatrix}$$

$$E = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$$

$$F = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

$$G = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$$

## Hint

Each matrix is an augmented matrix $[A|b]$ with $n$ equal to the number of columns minus 1. Compare $\operatorname{rank}(A)$, $\operatorname{rank}([A|b])$ and $n$.

## Solution

For an augmented matrix with coefficient part $A$, constant column $b$ and $n$ unknowns:

- $\operatorname{rank}(A) < \operatorname{rank}([A|b])$: tidak konsisten.
- $\operatorname{rank}(A) = \operatorname{rank}([A|b]) = n$: konsisten with exactly one solution.
- $\operatorname{rank}(A) = \operatorname{rank}([A|b]) < n$: konsisten with infinitely many solutions.

$A$: $n = 3$, coefficient part $I_3$, ranks 3 and 3: satu penyelesaian, $(x_1, x_2, x_3) = (8, 3, 2)$.

$B$: $n = 3$, coefficient rank 2, augmented rank 3 because of the row $[0\ 0\ 0\ |\ 1]$: tidak konsisten.

$C$: $n = 2$, coefficient rank 1, augmented rank 1: tak hingga banyak penyelesaian ($x_1 = 4 - 2x_2$).

$D$: $n = 2$, coefficient rank 2, augmented rank 2: satu penyelesaian, $(x_1, x_2) = (2, 3)$.

$E$: $n = 2$, coefficient rank 1, augmented rank 2 because of the row $[0\ 0\ |\ 1]$: tidak konsisten.

$F$: $n = 2$, coefficient rank 2, augmented rank 3 because of the last row $[0\ 0\ |\ 1]$: tidak konsisten. The identity-looking block is only the coefficient part, and the third row still says $0 = 1$.

$G$: $n = 2$, coefficient rank 1, augmented rank 2 because of the row $[0\ 0\ |\ 1]$: tidak konsisten.

Ringkasan. Satu penyelesaian: $A$ dan $D$. Tak hingga banyak penyelesaian: $C$. Tidak konsisten: $B$, $E$, $F$ dan $G$.