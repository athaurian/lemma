---
id: "alin-npc-lk-02-q19"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 2
question_label: "B2"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan 4 buah matriks $A$, $B$, $C$, dan D sebagai berikut:
$$A = \begin{bmatrix} 2 & 4 \\ 1 & 2 \end{bmatrix} ; B = \begin{bmatrix} 1 & -2 \\ 3 & -6 \end{bmatrix} ; C = \begin{bmatrix} 0 & -2 \\ 8 & 4 \\ 4 & 0 \end{bmatrix} ; D = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$$

a. Dengan meninjau baris-baris/kolom-kolom setiap matriks, tunjukkan bahwa $A$, $B$, $C$, dan D tidak memiliki invers
b. Sebutkan karakteristik matriks yang tidak memiliki invers. Kemudian, jelaskan juga bagaimana bentuk EBT setiap matriks yang memiliki karakteristik tersebut.

## Hint

A square matrix is singular when one row or column is a linear combination of the others. For the non-square matrix, recall that only square matrices can have an inverse.

## Solution

a. Inspecting rows and columns:
- $A$: the second row is $\frac{1}{2}$ of the first row, and the second column is $2$ times the first column. Hence $\det(A) = 2 \cdot 2 - 4 \cdot 1 = 0$.
- $B$: the second row is $3$ times the first row, and the second column is $-2$ times the first column. Hence $\det(B) = 1 \cdot (-6) - (-2) \cdot 3 = 0$.
- $C$: it is a $3 \times 2$ matrix, not square, so it has no inverse (its determinant is not defined).
- $D$: the third row equals $2$ times the second row minus the first row, and the third column equals $2$ times the second column minus the first column. Hence $\det(D) = 0$.

b. Characteristics of a matrix without an inverse:
- It is square with $\det = 0$.
- Its rows (or columns) are linearly dependent.
- Its rank is smaller than its order.
- $Ax = 0$ has a nontrivial solution.
- $0$ is an eigenvalue.
The reduced row echelon form (EBT) then has at least one row of zeros and fewer than $n$ pivot positions. For the square examples above, EBT has fewer than $n$ nonzero rows. For $C$, EBT can have at most two nonzero rows because it has only two columns.
