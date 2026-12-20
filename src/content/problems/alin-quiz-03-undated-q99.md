---
id: 'alin-quiz-03-undated-q99'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 99
question_label: 'B.5'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 3
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 10)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
---

## Problem

Misalkan persamaan karakteristik suatu matriks $A$: $(\lambda - 12)^3(2 - \lambda)^4(\lambda - 3)^3 = 0$ maka

a. Ordo dari $A$ adalah ...

b. $\det(A) = ...$

c. $A$ dapat didiagonalkan, tentukan multiplisitas geometri setiap nilai eigen

## Hint

Add the exponents for the order. The determinant is the product of the eigenvalues with multiplicity, including signs.

## Solution

The eigenvalues with algebraic multiplicities are $12$ (3), $2$ (4) and $3$ (3).

a. The degree is $3 + 4 + 3 = 10$, so $A$ is $10 \times 10$.

b. $\det(A) = 12^3 \cdot 2^4 \cdot 3^3$. The sign is positive: the factor $(2 - \lambda)^4 = (-\lambda + 2)^4$ has even degree, and $\prod \lambda_i = 12^3 \cdot 2^4 \cdot 3^3$.

c. If $A$ is diagonalizable then $m_g = m_a$, so $m_g(12) = 3$, $m_g(2) = 4$ and $m_g(3) = 3$.

## Rubric Notes

Official answer (verbatim from the key):

a. Ordo dari $A$ adalah 10x10
b. $\det(A) = 12^3 \times 2^4 \times 3^3$ (tidak harus sampai nilai akhir)
c.

| n.e | m.g |
| --- | --- |
| 12 | 3 |
| 2 | 4 |
| 3 | 3 |
