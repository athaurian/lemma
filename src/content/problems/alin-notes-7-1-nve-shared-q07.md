---
id: "alin-notes-7-1-nve-shared-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 7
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 18)"
rubric_files: []
has_diagram: false
---

## Problem

9. Diberikan nilai eigen $\lambda$ dari $A$, tentukan nilai eigen $A^T$, $A^2$, $A^n$, $A^0$

## Hint

For $A^T$ compare the characteristic polynomials. For powers, iterate $Av = \lambda v$.

## Solution

Let $v \neq 0$ with $Av = \lambda v$. The same vector witnesses all four statements below.

**Transpose.** Since $\det(M) = \det(M^T)$ and $(A - \lambda I)^T = A^T - \lambda I$,

$$\det(A^T - \lambda I) = \det((A - \lambda I)^T) = \det(A - \lambda I) = 0,$$

so $\lambda$ is an eigenvalue of $A^T$ too. The eigenvector changes, the eigenvalue does not.

**Square.** $A^2v = A(Av) = A(\lambda v) = \lambda Av = \lambda^2 v$, so $\lambda^2$ is an eigenvalue of $A^2$.

**$n$-th power.** By induction, $A^n v = \lambda^n v$ for every integer $n \ge 1$, so $\lambda^n$ is an eigenvalue of $A^n$.

**Zeroth power.** $A^0 = I$, and $Iv = v = 1 \cdot v$, so the eigenvalue is $1$. For $\lambda \neq 0$ this is $\lambda^0 = 1$. If $\lambda = 0$, the expression $0^0$ is undefined, but $A^0 = I$ still has eigenvalue $1$.
