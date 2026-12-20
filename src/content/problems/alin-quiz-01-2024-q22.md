---
id: "alin-quiz-01-2024-q22"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 22
question_label: "22"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "$A + B = 2A$, maka $A = B$"
  - key: "b"
    text: "$A - B = O$ maka $A = B$"
  - key: "c"
    text: "$kA = kB$ maka $A = B$"
  - key: "d"
    text: "$(A)_{ij} = (B)_{ij}$ untuk $i = 1, 2, \\dots, n$ dan $j = 1, 2, \\dots, m$ maka $A = B$"
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 17)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 17)"
has_diagram: false
has_illegible: false
---

## Problem

Diberikan dua matriks berordo sama $A$ dan $B$, maka pernyataan yang bisa SALAH adalah

## Hint

What happens to $kA = kB$ when $k = 0$?

## Solution

Option c can fail: for $k = 0$, $kA = kB = O$ whatever $A$ and $B$ are, so $A = B$ does not follow. For $k \neq 0$ it would be valid.

The others always hold:

- a. $A + B = 2A \implies B = A$.
- b. $A - B = O \implies A = B$.
- d. Entrywise equality is the definition of matrix equality.

The correct choice is c.

## Rubric Notes

Moodle review: Question 22, Correct (1.00/1.00). Accepted answer: $kA = kB$ maka $A = B$.
