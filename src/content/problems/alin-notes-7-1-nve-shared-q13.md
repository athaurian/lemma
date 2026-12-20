---
id: "alin-notes-7-1-nve-shared-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 32)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 33)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The statement names v in part b without defining it. It is read as a second eigenvector."
---

## Problem

13. Berikan contoh: $u$ dan $w$ vektor eigen dari $A$ yang bersesuaian dengan $\lambda_1$ dan $\lambda_2$ berturut-turut.

a. $u$ dan $w$ bergantung linear

b. $v$ dan $w$ bebas linear

## Hint

For part a, two eigenvectors can be dependent only when their eigenvalues are equal. For part b, either use two different eigenvalues or two independent eigenvectors of one eigenvalue.

## Solution

**a. Dependent example.** Take $A = I_2$ and

$$u = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad w = \begin{bmatrix} 2 \\ 0 \end{bmatrix} = 2u.$$

Both are eigenvectors with $\lambda_1 = \lambda_2 = 1$, and they are linearly dependent. A dependent pair forces $\lambda_1 = \lambda_2$: if $\lambda_1 \neq \lambda_2$, eigenvectors for the two eigenvalues are always independent.

**b. Independent example.** Take $A = \begin{bmatrix} 3 & 0 \\ 0 & 7 \end{bmatrix}$ and

$$v = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \ (\lambda = 3), \qquad w = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \ (\lambda = 7).$$

They are eigenvectors and are linearly independent. Independence also happens inside one eigenspace: for $A = I_2$, $v = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ and $w = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ are independent although both have eigenvalue $1$.

The summary on page 33 makes the same point: for one eigenvalue, eigenvectors can be independent ($a$, $b$) or dependent ($a$, $c$), while eigenvectors from different eigenvalues are independent ($a$, $u$).
