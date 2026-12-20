---
id: "alin-npc-lk-04-q07"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 7
question_label: "C1"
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

$A$ dan $B$ adalah dua matriks yang berukuran sama. Jika nilai eigen dari $A$ sama dengan nilai eigen dari $B$, maka $A$ dan $B$ memiliki ruang eigen yang sama.

## Hint

Equal eigenvalues do not force equal eigenvectors. Compare a diagonal matrix with a non-diagonal matrix having the same diagonal entries.

## Solution

**SALAH.** Two matrices can share all eigenvalues yet have different eigenspaces. For example,

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}.$$

Both are triangular with diagonal entries $1$ and $2$, so both have eigenvalues $1$ and $2$. But

$$E_{2}(A) = \operatorname{span}\{(0,1)^{T}\}, \qquad E_{2}(B) = \operatorname{span}\{(1,1)^{T}\},$$

since $B - 2I = \begin{bmatrix} -1 & 1 \\ 0 & 0 \end{bmatrix}$ gives $x = y$. The eigenspaces for $\lambda = 2$ are different, so the statement is false.
