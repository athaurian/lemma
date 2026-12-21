---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 7
question_label: "Apakah λ nilai eigen A"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 24)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints the third check as det(A - 0I) while substituting 2-8, 4-8 and 0-8. It is the check for lambda = 8."
---

## Problem

Apakah $\lambda$ nilai eigen $A$?

$$A = \begin{bmatrix} 2 & 2 & 0 \\ 0 & 4 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

Apakah $2$, $4$, $8$ merupakan nilai eigen $A$?

## Hint

$\lambda$ is an eigenvalue exactly when $\det(A - \lambda I) = 0$. Check each candidate separately.

## Solution

A scalar $\lambda$ is an eigenvalue of $A$ exactly when $A - \lambda I$ is singular, that is, when $\det(A - \lambda I) = 0$. Here

$$\det(A - \lambda I) = -\lambda(2 - \lambda)(4 - \lambda),$$

so the eigenvalues are $0$, $2$, and $4$.

For $\lambda = 2$:

$$\det(A - 2I) = \det\begin{bmatrix} 0 & 2 & 0 \\ 0 & 2 & 0 \\ 0 & 1 & -2 \end{bmatrix} = 0,$$

so $2$ is an eigenvalue.

For $\lambda = 4$:

$$\det(A - 4I) = \det\begin{bmatrix} -2 & 2 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & -4 \end{bmatrix} = 0,$$

so $4$ is an eigenvalue.

For $\lambda = 8$:

$$\det(A - 8I) = \det\begin{bmatrix} -6 & 2 & 0 \\ 0 & -4 & 0 \\ 0 & 1 & -8 \end{bmatrix} = (-6)(-4)(-8) = -192 \ne 0,$$

so $8$ is not an eigenvalue.

The slide prints the third check as $\det(A - 0I)$ while substituting $2 - 8$, $4 - 8$, and $0 - 8$. The line is the check for $\lambda = 8$.
