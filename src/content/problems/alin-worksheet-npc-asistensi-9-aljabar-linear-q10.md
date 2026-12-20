---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 10
question_label: "Latihan Soal 10"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 23) prints the answer False."
---

## Problem

Matriks persegi dengan $\det(A) > 0$ dapat didiagonalkan.

## Hint

A positive determinant only says that the product of the eigenvalues is positive. Try a $2\times 2$ matrix with a repeated eigenvalue and only one eigenvector.

## Solution

**False.** Take

$$A=\begin{bmatrix}1 & 1\\ 0 & 1\end{bmatrix}.$$

Its determinant is $\det(A)=1\cdot 1-1\cdot 0=1>0$. Its characteristic polynomial is

$$\det(A-\lambda I)=(1-\lambda)^2,$$

so the only eigenvalue is $\lambda=1$, with algebraic multiplicity $m_a(1)=2$. The eigenspace is the null space of

$$A-I=\begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}.$$

The single vector $\begin{bmatrix}1\\ 0\end{bmatrix}$ spans it, so $m_g(1)=1$. Since $m_g(1)\neq m_a(1)$, the matrix $A$ is not diagonalizable even though $\det(A)>0$.