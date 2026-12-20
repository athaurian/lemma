---
id: 'alin-quiz-03-undated-q79'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 79
question_label: 'B.F'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 3
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 6)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS 3*).'
  - 'The source key is inconsistent for the eigenvalue 1: it uses exponent 3 while the polynomial prints exponent 2.'
---

## Problem

Diberikan $A_{n \times n}$ dan salah satu nilai eigennya $\beta$.

a. $Null(A - \beta I) = E_\beta$ atau Ruang Eigen dari $\lambda = \beta$

b. Ruang eigen $E_\beta$ terdiri atas ...

c. Diberikan persamaan karakteristik suatu matriks $A$: $(\lambda + 2)^3(2 - \lambda)^4(\lambda - 1)^2 = 0$ maka
a. Ordo dari $A$ adalah ...
b. $\det(A) = ...$
c. $A$ dapat didiagonalkan, tentukan multiplisitas geometri setiap nilai eigen

## Hint

The eigenspace is the null space of $A - \beta I$. For the polynomial, add the exponents for the order and multiply the eigenvalues for the determinant.

## Solution

a. $E_\beta = \{x : (A - \beta I)x = 0\} = \operatorname{Null}(A - \beta I)$.

b. $E_\beta$ consists of all solutions of $(A - \beta I)x = 0$, that is, the eigenvectors for $\beta$ together with the zero vector: $E_\beta = \{0\} \cup \{\text{eigenvectors for } \beta\}$.

c. The eigenvalues with algebraic multiplicities are $-2$ (3), $2$ (4) and $1$ (2).
- Order: $3 + 4 + 2 = 9$, so $A$ is $9 \times 9$.
- Determinant: $(-2)^3 \cdot 2^4 \cdot 1^2 = -128$.
- If $A$ is diagonalizable, $m_g = m_a$, so $m_g(-2) = 3$, $m_g(2) = 4$, $m_g(1) = 2$.

## Rubric Notes

Official answer (verbatim from the key):

a. $Null(A - \beta I) = E_\beta$ atau Ruang Eigen dari $\lambda = \beta$
b. himpunan solusi persamaan $Null(A - \beta I)$ / $(A - \beta I)x = 0$ atau vektor eigen yang bersesuaian dengan $\lambda = \beta$ union $\{0\}$
c.
- Ordo dari $A$ adalah 9x9
- $\det(A) = (-2)^3 \times 2^4 \times 1^3$ (tidak harus sampai nilai akhir)
- Multiplisitas geometri: $-2 \to 3$, $2 \to 4$, $1 \to 3$

[Verification Note: the key writes $1^3$ and $m_g(1) = 3$, but the printed polynomial is $(\lambda - 1)^2$, so $m_a(1) = 2$ and $\det(A) = (-2)^3 \cdot 2^4 \cdot 1^2 = -128$, with $m_g(1) = 2$ when $A$ is diagonalizable.]
