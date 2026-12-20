---
id: "alin-npc-lk-04-q12"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 12
question_label: "C6"
points: 3
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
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
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $A = PDP^{-1}$ dengan $D$ matriks diagonal, maka $D$ juga merupakan hasil diagonalisasi dari $A^{k}$ dengxan $k$ bilangan bulat positif.

## Hint

Compute $A^{k}$ by cancelling the inner factors, and compare with $D$.

## Solution

**SALAH.** Since $A = PDP^{-1}$,

$$A^{k} = (PDP^{-1})(PDP^{-1})\cdots(PDP^{-1}) = P D^{k} P^{-1}.$$

So the diagonal factor for $A^{k}$ is $D^{k}$, not $D$ in general. For example, $A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix} = I D I^{-1}$ with $D = A$. Then $A^{2} = \begin{bmatrix} 1 & 0 \\ 0 & 4 \end{bmatrix}$, while $I D I^{-1} = D = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix} \neq A^{2}$. The statement holds only in special cases, such as $k = 1$ or when every diagonal entry of $D$ satisfies $\lambda^{k} = \lambda$.
