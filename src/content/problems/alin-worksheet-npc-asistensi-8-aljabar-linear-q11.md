---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 11
question_label: "Latihan Soal 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-8-aljabar-linear-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 32)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
  - "The label Latihan Soal 10 is printed twice in the deck (pages 30 and 32). This entry is the second one, and question_number follows document order."
---

## Problem

Suppose the eigenvalues of A are 2 and 5. Determine

a. The eigenvalues of A^3

b. The eigenvalues of A^T

c. The eigenvalues of A^-1

## Hint

Start from $Av = \lambda v$ with $v \neq 0$ and apply each operation to both sides. For the inverse, check first that no eigenvalue is zero.

## Solution

Let $v \neq 0$ be an eigenvector with $Av = \lambda v$.

**a. Eigenvalues of $A^3$.**

$$A^3 v = A^2(Av) = A^2(\lambda v) = \lambda A(Av) = \lambda^2 Av = \lambda^3 v.$$

So the eigenvalues of $A^3$ are $2^3 = 8$ and $5^3 = 125$.

**b. Eigenvalues of $A^T$.** $A$ and $A^T$ have the same characteristic polynomial, because

$$\det(\lambda I - A^T) = \det((\lambda I - A)^T) = \det(\lambda I - A).$$

So the eigenvalues of $A^T$ are again $2$ and $5$.

**c. Eigenvalues of $A^{-1}$.** Both eigenvalues are nonzero, so $\det(A) = 2 \cdot 5 = 10 \neq 0$ and $A$ is invertible. From $Av = \lambda v$,

$$v = A^{-1}Av = \lambda A^{-1}v, \qquad A^{-1}v = \frac{1}{\lambda} v.$$

So the eigenvalues of $A^{-1}$ are $\frac{1}{2}$ and $\frac{1}{5}$.