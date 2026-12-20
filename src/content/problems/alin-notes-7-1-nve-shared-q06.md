---
id: "alin-notes-7-1-nve-shared-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 6
question_label: "8"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

8. Diketahui $A$ mempunyai inverse dan mempunyai nilai eigen $\lambda$. Tentukan nilai eigen $A^{-1}$

## Hint

Start from $Av = \lambda v$ with $v \neq 0$ and multiply both sides by $A^{-1}$.

## Solution

Let $v \neq 0$ with $Av = \lambda v$. Because $A$ is invertible, $\det(A) \neq 0$, so $\lambda \neq 0$: if $\lambda$ were $0$, then $Av = 0$ would have a nonzero solution and $A$ would be singular.

Apply $A^{-1}$ to both sides:

$$A^{-1}Av = A^{-1}(\lambda v) \implies v = \lambda A^{-1}v \implies A^{-1}v = \frac{1}{\lambda}v.$$

Hence $\frac{1}{\lambda}$ is an eigenvalue of $A^{-1}$, with the same eigenvector $v$. Conversely, every eigenvalue of $A^{-1}$ is the reciprocal of an eigenvalue of $A$.
