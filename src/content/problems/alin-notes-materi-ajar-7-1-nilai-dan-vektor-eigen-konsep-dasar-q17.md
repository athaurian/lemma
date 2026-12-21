---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 17
question_label: "9"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

9. Diberikan nilai eigen $\lambda$ dari $A$, tentukan nilai eigen $A^{T}$, $A^{2}$, $A^{n}$, $A^{0}$

## Hint

For $A^T$ use $\det(A^T - \lambda I) = \det(A - \lambda I)$. For the powers use $A^n v = \lambda^n v$.

## Solution

Let $v \neq 0$ with $Av = \lambda v$.

**$A^T$:** since transposition does not change the determinant,

$$\det(A^T - \lambda I) = \det\left((A - \lambda I)^T\right) = \det(A - \lambda I) = 0,$$

so $\lambda$ is also an eigenvalue of $A^T$. (Its eigenvector is generally different from $v$.)

**$A^2$ and $A^n$:** multiplying repeatedly,

$$A^n v = \lambda^n v,$$

so $\lambda^2$ is an eigenvalue of $A^2$ and $\lambda^n$ is an eigenvalue of $A^n$.

**$A^0 = I$:** since $Iv = v = 1 \cdot v$, the eigenvalue is $1$. Every eigenvalue of the identity matrix is $1$, and an $n \times n$ identity matrix has $n$ eigenvalues counting multiplicity.

The handwritten notes on the slide give: "$A^T$: $\lambda$", "$A^2$: $\lambda^2$", "$A^n$: $\lambda^n$" and "$A^0 = I$: nilai eigen $1$, jumlah nilai eigen $= n$".
