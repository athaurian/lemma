---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 12
question_label: "12"
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Matriks identitas adalah subruang dari $M_{2 \times 2}$ ...

## Hint

Distinguish an element of $M_{2\times2}$ from a set of elements. A subspace must be a set of matrices.

## Solution

The identity matrix

$$I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$$

is an element of $M_{2\times2}$, not a subset, so it cannot be a subspace. Even the set $\{I\}$ fails: it does not contain the zero matrix, and $I + I = 2I \notin \{I\}$, which means it is not closed under addition. Hence SALAH.

## Rubric Notes

Official answer (p. 19): Salah.

Reason given in the source: "Yang ditanyakan adalah matriks identitas (I) bukan {I}, sehingga I bukan subruang karena I bukan himpunan. I adalah elemen dari himpunan".
