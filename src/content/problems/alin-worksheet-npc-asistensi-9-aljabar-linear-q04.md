---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 4
question_label: "Latihan Soal 4"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "TRUE"
    text: "True"
  - key: "FALSE"
    text: "False"
correct_choice: "FALSE"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 11) prints the answer False."
---

## Problem

Matriks $A$ berordo $2 \times 2$ dan dapat didiagonalkan, maka pasti $A$ mempunyai inverse.

## Hint

A diagonalizable matrix is invertible exactly when none of its eigenvalues is zero. Try to build a $2\times 2$ diagonal matrix with a zero eigenvalue.

## Solution

**False.** Take

$$A=\begin{bmatrix}1 & 0\\ 0 & 0\end{bmatrix}.$$

This matrix is already diagonal, so it is diagonalizable, and its eigenvalues are $1$ and $0$. Its determinant is $\det(A)=1\cdot 0=0$, so $A$ is not invertible.

In general, a diagonalizable matrix with eigenvalues $\lambda_1,\dots,\lambda_n$ has $\det(A)=\lambda_1\cdots\lambda_n$. It is invertible exactly when none of the eigenvalues is zero. Diagonalizability alone does not exclude an eigenvalue $0$.