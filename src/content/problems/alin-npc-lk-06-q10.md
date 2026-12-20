---
id: "alin-npc-lk-06-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 10
question_label: "C4"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-06-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ dan $B$ adalah dua matriks yang berukuran sama. Jika diketahui nilai eigen dari $A$ sama dengan nilai eigen dari $B$, maka $A$ dan $B$ memiliki ruang eigen yang sama.

## Hint

The eigenspace for $\lambda$ is $\operatorname{Null}(A - \lambda I)$. Try two diagonal matrices with their diagonal entries in different positions.

## Solution

**SALAH.** Equal eigenvalues do not force equal eigenspaces. Counterexample:

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}.$$

Both have eigenvalues $1$ and $2$. But for $\lambda = 1$,

$$E_A(1) = \operatorname{Null}(A - I) = \operatorname{span}\{e_1\}, \qquad E_B(1) = \operatorname{Null}(B - I) = \operatorname{span}\{e_2\},$$

and similarly for $\lambda = 2$ the eigenspaces are those of $e_2$ and $e_1$. The eigenspace depends on the matrix, not only on the list of eigenvalues.
