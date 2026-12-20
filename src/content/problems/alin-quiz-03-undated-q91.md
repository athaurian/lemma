---
id: 'alin-quiz-03-undated-q91'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 91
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 9)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
---

## Problem

Matriks $A$ dan $B$ similar, maka $A$ dan $B$ mempunyai determinan yang sama dan vektor-vektor eigen yang sama.

## Hint

Similar matrices share determinants, but eigenvectors are transformed by $P$.

## Solution

Determinants agree because $\det(P^{-1}AP) = \det(A)$. Eigenvectors need not: with $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ and $B = P^{-1}AP = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ for $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, the eigenvector for $2$ is $(0,1)$ for $A$ but $(1,1)$ for $B$. So the statement is false.

## Rubric Notes

Official answer (verbatim from the key): **SALAH**. "$\det(A) = \det(B)$ tetapi vektor-vektor eigen dari $A$ & $B$ dapat berbeda."
