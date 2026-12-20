---
id: "alin-quiz-fun-04-undated-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement and the official answer come from the paired discussion PDF (Pembahasan), with no separate problem sheet in the archive."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

Jika $A$ dapat didiagonalkan, maka matriks yang mendiagonalkan mempunyai inverse

## Hint

Write down the definition of diagonalizability and look at what it requires of the matrix $P$.

## Solution

**Benar** (true). A square matrix $A$ is diagonalizable when some invertible matrix $P$ and diagonal matrix $D$ satisfy

$$P^{-1}AP = D.$$

The matrix that diagonalizes $A$ is exactly this $P$, and the definition only makes sense when $P^{-1}$ exists. So the diagonalizing matrix must have an inverse.

The converse direction fails: if $AP = PD$ with $D$ diagonal but $P$ singular, nothing follows about diagonalizability (see problem 3).

## Rubric Notes

Official answer (verbatim): Benar.

Official reason (verbatim, math in KaTeX): Definisi 7.2: diagonalisasi. Matriks persegi $A$ dapat didiagonalkan jika terdapat matriks yang mempunyai inverse sedemikian hingga $P^{-1}AP = D$ adalah matriks diagonal.
