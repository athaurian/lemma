---
id: "alin-quiz-04-2024-q39"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 39
question_label: "39"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "persamaan karakteristik"
  - key: "b"
    text: "vektor-vektor eigen"
  - key: "c"
    text: "determinan"
  - key: "d"
    text: "rank"
correct_choice: "b"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

$A$ dan $B$ similar, maka berikut ini yang mungkin berbeda antara $A$ dan $B$ ...

## Hint

Similar matrices share every polynomial invariant. What exactly is preserved about eigenvectors?

## Solution

Similar matrices $B = P^{-1}AP$ have the same characteristic polynomial, hence the same determinant, the same rank, and the same eigenvalues. Their eigenvectors, however, transform by $P$: an eigenvector $v$ of $A$ gives the eigenvector $P^{-1}v$ of $B$, and these are generally different vectors. So the eigenvectors may differ, and the correct choice is (b).

## Rubric Notes

The official answer key states: "The correct answer is: vektor-vektor eigen." (1.00/1.00 marks).
