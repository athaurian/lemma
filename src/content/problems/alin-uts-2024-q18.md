---
id: "alin-uts-2024-q18"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 18
question_label: "18"
points: null
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\det(A) = 0$ atau $\\det(B) = 0$"
  - key: "b"
    text: "$A$ dan $B$ memiliki invers"
  - key: "c"
    text: "$\\operatorname{EBT}(A) = I$ atau $\\operatorname{EBT}(B) = I$"
  - key: "d"
    text: "Semua pilihan lainnya salah"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 48-49)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The quiz screenshot marks option c as wrong and prints 'The correct answer is: Semua pilihan lainnya salah' (option d)."
---

## Problem

Jika vektor $\mathbf{x}$ pada persamaan matriks $AB\mathbf{x} = 0$ dapat ditentukan dengan menggunakan aturan Cramer, maka

a. $\det(A) = 0$ atau $\det(B) = 0$

b. $A$ dan $B$ memiliki invers

c. $\operatorname{EBT}(A) = I$ atau $\operatorname{EBT}(B) = I$

d. Semua pilihan lainnya salah

## Hint

Cramer's rule applies to a square system whose coefficient matrix is invertible. Here the coefficient matrix is $AB$. What does that require of $AB$, and does it force anything about $A$ and $B$ separately?

## Solution

The answer is **d**.

Cramer's rule can be used when the coefficient matrix of the system is square and has nonzero determinant, so here $AB$ must be a square matrix with $\det(AB) \neq 0$. In particular $AB$ is invertible and $\mathbf{x} = (AB)^{-1}0 = 0$.

- **a. Not necessarily (in fact false here).** $\det(AB) = \det(A)\det(B) \neq 0$ requires both factors to be nonzero when $A$ and $B$ are square, so "$\det(A) = 0$ or $\det(B) = 0$" contradicts the hypothesis.
- **b. Not necessarily.** $A$ and $B$ need not be square, let alone invertible: for example $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}$ satisfy $AB = I_2$, so $AB$ is invertible, yet neither $A$ nor $B$ is invertible.
- **c. Not necessarily.** The same example has $A$ and $B$ non-square, so their row echelon forms cannot be $I$.

Since none of a, b, c must hold, the answer is d.