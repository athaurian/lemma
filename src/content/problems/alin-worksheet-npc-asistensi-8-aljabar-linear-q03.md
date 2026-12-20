---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 3
question_label: "Latihan Soal 3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 16)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
---

## Problem

Buktikan bahwa:

a) Jika $A$ mempunyai inverse, maka tidak mempunyai nilai eigen 0, dan

b) Jika $A$ tidak mempunyai inverse maka salah satu nilai eigennya 0.

## Hint

Start from $Ax = \lambda x$ with $x \neq 0$. In part a multiply by $A^{-1}$. In part b use that $\det(A)$ is the product of the eigenvalues, or evaluate the characteristic polynomial at $\lambda = 0$.

## Solution

Let $A$ be an $n \times n$ matrix and let $\lambda$ be an eigenvalue with eigenvector $x \neq 0$, so $Ax = \lambda x$.

**a) If $A$ is invertible then $\lambda = 0$ is impossible.**

Multiply $Ax = \lambda x$ on the left by $A^{-1}$:

$$x = \lambda A^{-1}x.$$

If $\lambda = 0$ this gives $x = 0$, contradicting $x \neq 0$. Hence every eigenvalue of an invertible matrix is nonzero.

Equivalently, $\det(A) \neq 0$ when $A$ is invertible, and $\det(A)$ equals the product of the eigenvalues counted with algebraic multiplicity, so no factor of that product can be 0.

**b) If $A$ is not invertible then 0 is an eigenvalue.**

If $A$ has no inverse then $\det(A) = 0$. The characteristic polynomial is

$$p(\lambda) = \det(\lambda I - A),$$

and $p(0) = \det(-A) = (-1)^n \det(A) = 0$. So $\lambda = 0$ is a root of the characteristic polynomial, that is, 0 is an eigenvalue of $A$.

Equivalently, $\det(A) = \lambda_1 \lambda_2 \cdots \lambda_n = 0$ forces at least one eigenvalue $\lambda_i$ to be 0, and the corresponding eigenvector is a nonzero solution of $Ax = 0$, which exists because $A$ is singular.

Together the two parts say: $A$ is invertible if and only if 0 is not an eigenvalue of $A$.