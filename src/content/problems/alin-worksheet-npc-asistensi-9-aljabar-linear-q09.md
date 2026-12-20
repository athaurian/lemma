---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 9
question_label: "Latihan Soal 9"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "TRUE"
    text: "True"
  - key: "FALSE"
    text: "False"
correct_choice: "FALSE"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 20)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 21) prints the answer False."
---

## Problem

$A$ dapat didiagonalkan, maka diagonalisasi $A$ adalah tunggal.

## Hint

A diagonalization is a pair of matrices $P$ and $D$, not a single object. Try reordering the eigenvectors.

## Solution

**False.** If $A=PDP^{-1}$, the columns of $P$ may be permuted as long as the diagonal entries of $D$ are permuted the same way, and this produces a different diagonalization of the same $A$.

A concrete example is

$$A=\begin{bmatrix}1 & 0\\ 0 & 2\end{bmatrix}.$$

With $P_1=I$ we get $P_1^{-1}AP_1=\begin{bmatrix}1 & 0\\ 0 & 2\end{bmatrix}=D_1$, while with the swap matrix $P_2=\begin{bmatrix}0 & 1\\ 1 & 0\end{bmatrix}$ we get $P_2^{-1}AP_2=\begin{bmatrix}2 & 0\\ 0 & 1\end{bmatrix}=D_2$. Both $D_1$ and $D_2$ are diagonal, and $D_1\neq D_2$, so the diagonalization is not unique.

Scaling a column of $P$ by a nonzero constant gives yet another $P$ for the same $D$, and for $A=I$ every invertible $P$ gives a diagonalization.