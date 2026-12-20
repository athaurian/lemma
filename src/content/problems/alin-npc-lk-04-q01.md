---
id: "alin-npc-lk-04-q01"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 1
question_label: "B1"
points: 3
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan matriks $A$ dan vektor $\mathbf{v}$. Bagaimana cara menentukan apakah $\mathbf{v}$ vektor eigen dari $A$?

## Hint

Check whether $A\mathbf{v}$ is a scalar multiple of $\mathbf{v}$, and remember that an eigenvector must be nonzero.

## Solution

By definition, $\mathbf{v}$ is an eigenvector of $A$ if and only if $\mathbf{v} \neq \mathbf{0}$ and there is a scalar $\lambda$ such that

$$A\mathbf{v} = \lambda \mathbf{v}.$$

In practice:

1. Compute $A\mathbf{v}$.
2. Compare $A\mathbf{v}$ with $\mathbf{v}$. If $A\mathbf{v} = \lambda \mathbf{v}$ for some scalar $\lambda$, then $\mathbf{v}$ is an eigenvector and $\lambda$ is the corresponding eigenvalue.
3. Equivalently, solve $(A - \lambda I)\mathbf{v} = \mathbf{0}$ for a nonzero $\mathbf{v}$. A nonzero solution exists exactly when $\det(A - \lambda I) = 0$, so $\lambda$ must be a root of the characteristic polynomial.

If $A\mathbf{v}$ is not a scalar multiple of $\mathbf{v}$, or if $\mathbf{v} = \mathbf{0}$, then $\mathbf{v}$ is not an eigenvector.
