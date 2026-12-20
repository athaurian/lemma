---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 2
question_label: "30"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

30. $A_{n \times n}$ mempunyai $n$ nilai eigen berbeda, apakah $A$ dapat didiagonalkan?

## Hint

Distinct eigenvalues have algebraic multiplicity one, and an eigenspace always contains a nonzero vector.

## Solution

Yes. Suppose $A$ has $n$ distinct eigenvalues $\lambda_1, \dots, \lambda_n$. The characteristic polynomial has degree $n$ with these $n$ distinct roots, so $ma(\lambda_i) = 1$ for each $i$. Since $\lambda_i$ is an eigenvalue, $E_{\lambda_i} \neq \{0\}$, and therefore

$$1 \le mg(\lambda_i) \le ma(\lambda_i) = 1,$$

so $mg(\lambda_i) = 1 = ma(\lambda_i)$ for every eigenvalue. By the multiplicity criterion, $A$ is diagonalizable.

Equivalently, pick one eigenvector for each $\lambda_i$. Eigenvectors of distinct eigenvalues are linearly independent, so the $n$ chosen vectors are independent in $\mathbb{R}^n$ and form a basis. Hence $A$ is diagonalizable.
