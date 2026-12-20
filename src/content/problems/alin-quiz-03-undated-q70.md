---
id: 'alin-quiz-03-undated-q70'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 70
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 4)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3).'
---

## Problem

Misalkan persamaan karakteristik suatu matriks $A$: $(\lambda + 1)(\lambda - 2)^2(1 - \lambda)^4(\lambda - 3) = 0$ maka

a. Ordo dari $A$ adalah ...

b. $\det(A) = ...$

c. $A$ dapat didiagonalkan, tentukan multiplisitas geometri setiap nilai eigen

## Hint

The order is the sum of the algebraic multiplicities, the determinant is the product of the eigenvalues with multiplicity, and diagonalizability forces geometric and algebraic multiplicities to agree.

## Solution

The eigenvalues with algebraic multiplicities are $-1$ (1), $2$ (2), $1$ (4) and $3$ (1).

a. The degree of the characteristic polynomial is $1+2+4+1 = 8$, so $A$ is $8 \times 8$.

b. The determinant is the product of the eigenvalues counted with multiplicity: $(-1) \cdot 2^2 \cdot 1^4 \cdot 3 = -12$.

c. If $A$ is diagonalizable, then geometric multiplicity equals algebraic multiplicity for each eigenvalue: $m_g(-1) = 1$, $m_g(2) = 2$, $m_g(1) = 4$, $m_g(3) = 1$.

## Rubric Notes

Official answer (verbatim from the key):

a. Ordo dari $A$ adalah 8x8
b. $\det(A) = (-1) \times 2^2 \times 1^4 \times 3 = -12$
c. Multiplisitas geometri:

| n.e | m.g |
| --- | --- |
| -1 | 1 |
| 2 | 2 |
| 1 | 4 |
| 3 | 1 |
