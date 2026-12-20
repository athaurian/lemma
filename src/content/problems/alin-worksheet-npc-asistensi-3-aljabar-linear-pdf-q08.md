---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 8
question_label: "Slide 16"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (pp. 16-17)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 17 is the handwritten answer slide. It marks the statement SALAH with the same 2x2 counterexample."
---

## Problem

A dan B ekuivalen baris, maka $\det(A)$ pasti sama dengan $\det(B)$

True/False

## Hint

Recall how each elementary row operation affects a determinant. Which operation changes its value?

## Solution

Salah (False). Row equivalence allows every elementary row operation, and some of them change the determinant.

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

$B$ is obtained from $A$ by swapping the two rows, so $A$ and $B$ are row equivalent. But $\det(A) = 1$ while $\det(B) = -1$.

In general, a row swap multiplies the determinant by $-1$, and multiplying a row by $k$ multiplies it by $k$. Row equivalence therefore preserves the determinant only up to a nonzero factor, and $\det(A) = \det(B)$ holds exactly when the accumulated factor is $1$.