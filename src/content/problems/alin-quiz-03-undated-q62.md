---
id: 'alin-quiz-03-undated-q62'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 62
question_label: 'A.2'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'BENAR'
    text: 'BENAR'
  - key: 'SALAH'
    text: 'SALAH'
correct_choice: 'SALAH'
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 2)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3).'
---

## Problem

Diketahui matriks $A$ dan $B$ similar. $A$ dan $B$ mempunyai nilai-nilai eigen yang sama dan vektor-vektor eigen yang sama.

## Hint

Similar matrices share a characteristic polynomial. Do they also share eigenvectors? Try $B = P^{-1}AP$ with a concrete $P$.

## Solution

The first part is true: $B = P^{-1}AP$ gives $\det(B - \lambda I) = \det(P^{-1}(A - \lambda I)P) = \det(A - \lambda I)$, so the eigenvalues, with multiplicities, coincide. The second part is false in general. Take $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ and $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, so $B = P^{-1}AP = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$. Both have eigenvalues $1,2$, but the eigenvector of $A$ for $\lambda = 2$ is $(0,1)$ while for $B$ it is $(1,1)$.

## Rubric Notes

Official answer (verbatim from the key): **SALAH**. "$\det(A) = \det(B)$ dan nilai eigen sama tetapi vektor-vektor eigen dari $A$ & $B$ dapat berbeda."
