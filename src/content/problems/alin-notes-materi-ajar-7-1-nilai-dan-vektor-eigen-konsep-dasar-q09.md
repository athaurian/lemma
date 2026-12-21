---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 9
question_label: "Apakah λ nilai eigen A"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 30)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The last determinant on the slide is printed as det(A - 0I) while its entries are those of A - 8I and the result is -192. Treated as a typo for det(A - 8I)."
---

## Problem

Apakah $\lambda$ nilai eigen $A$?

$$A = \begin{bmatrix} 2 & 2 & 0 \\ 0 & 4 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

Jika ditanyakan apakah 2, 4, 8 merupakan nilai eigen matriks $A$, maka dapat diselesaikan dengan melihat apakah 2, 4, 8 masing-masing penyelesaian persamaan karakteristik.

$\lambda = 2, 4, 8$. Jika $\det(A-\lambda I) = 0$, maka $\lambda$ merupakan nilai eigen, kalau $\neq 0$, maka $\lambda$ bukan nilai eigen dari $A$.

## Hint

Substitute each candidate into $\det(A - \lambda I)$ and check whether the result is zero.

## Solution

For $\lambda = 2$:

$$\det(A - 2I) = \det\begin{bmatrix} 2 - 2 & 2 & 0 \\ 0 & 4 - 2 & 0 \\ 0 & 1 & 0 - 2 \end{bmatrix} = 0,$$

so $2$ adalah nilai eigen $A$.

For $\lambda = 4$:

$$\det(A - 4I) = \det\begin{bmatrix} 2 - 4 & 2 & 0 \\ 0 & 4 - 4 & 0 \\ 0 & 1 & 0 - 4 \end{bmatrix} = 0,$$

so $4$ adalah nilai eigen $A$.

For $\lambda = 8$:

$$\det(A - 8I) = \det\begin{bmatrix} 2 - 8 & 2 & 0 \\ 0 & 4 - 8 & 0 \\ 0 & 1 & 0 - 8 \end{bmatrix} = -192 \neq 0,$$

so $8$ bukan nilai eigen $A$.

The slide prints the last determinant as $\det(A - 0I)$, but the entries shown are those of $A - 8I$, and the value $-192$ matches $A - 8I$.

Indeed, expanding along the first column gives the characteristic polynomial

$$\det(A - \lambda I) = (2 - \lambda)(4 - \lambda)(-\lambda) = -\lambda(2 - \lambda)(4 - \lambda),$$

whose roots are $0$, $2$ and $4$.
