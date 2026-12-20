---
id: "alin-notes-7-1-nve-shared-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 2
question_label: "Apakah λ nilai eigen A"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-7-1-nve-shared-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 7)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints the third check as det(A - 0I) while substituting 2-8, 4-8 and 0-8. It is the check for lambda = 8."
---

## Problem

Apakah $\lambda$ nilai eigen $A$?

Apakah $2$, $4$, $8$ merupakan nilai eigen $A = \begin{bmatrix} 2 & 2 & 0 \\ 0 & 4 & 0 \\ 0 & 1 & 0 \end{bmatrix}$?

## Hint

$\lambda$ is an eigenvalue exactly when $\det(A - \lambda I) = 0$. Evaluate the determinant for each candidate.

## Solution

A scalar $\lambda$ is an eigenvalue of $A$ exactly when $A - \lambda I$ is singular, that is, $\det(A - \lambda I) = 0$.

For $\lambda = 2$:

$$A - 2I = \begin{bmatrix} 0 & 2 & 0 \\ 0 & 2 & 0 \\ 0 & 1 & -2 \end{bmatrix}, \qquad \det(A - 2I) = 0.$$

The first column is zero, so the determinant vanishes. Hence $2$ is an eigenvalue.

For $\lambda = 4$:

$$A - 4I = \begin{bmatrix} -2 & 2 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & -4 \end{bmatrix}, \qquad \det(A - 4I) = 0.$$

The second row is zero. Hence $4$ is an eigenvalue.

For $\lambda = 8$:

$$A - 8I = \begin{bmatrix} -6 & 2 & 0 \\ 0 & -4 & 0 \\ 0 & 1 & -8 \end{bmatrix}, \qquad \det(A - 8I) = (-6)(-4)(-8) = -192 \neq 0.$$

Hence $8$ is not an eigenvalue.

As a cross-check, the characteristic polynomial is

$$\det(A - \lambda I) = (2 - \lambda)(-\lambda)(4 - \lambda),$$

so the eigenvalues are exactly $0$, $2$ and $4$.

The slide writes $\det(A - 0I)$ on the third line, but the entries shown are $2 - 8$, $4 - 8$ and $0 - 8$, so that line is the check for $\lambda = 8$.
