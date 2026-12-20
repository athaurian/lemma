---
id: "alin-quiz-fun-04-undated-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 12)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 12)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The cover prints 31 Mei 2021 but no academic year or term. Both are Unknown."
---

## Problem

Matriks $A$ berordo 6x6 dan memiliki 6 nilai eigen berbeda, maka $A$ dapat didiagonalkan

## Hint

Eigenvectors belonging to distinct eigenvalues are linearly independent. Count the independent eigenvectors of a $6 \times 6$ matrix with six distinct eigenvalues.

## Solution

**Benar** (true). Eigenvectors belonging to distinct eigenvalues are linearly independent. Six distinct eigenvalues in a $6 \times 6$ matrix give six linearly independent eigenvectors, which form a basis of $\mathbb{R}^6$. Hence $A$ is diagonalizable.

Equivalently, every eigenvalue has algebraic multiplicity $1$. The geometric multiplicity is at least $1$ and at most the algebraic multiplicity, so it equals $1$ as well: $m_e = m_a$ for every eigenvalue.

## Rubric Notes

Official answer (verbatim): Benar.

Official reason (verbatim, math in KaTeX): Matriks berordo nxn mempunyai n nilai eigen berbeda, maka multiplisitas geometri untuk setiap nilai eigen adalah 1. Multiplisitas aljabar untuk setiap nilai eigen juga 1. Me = ma.
