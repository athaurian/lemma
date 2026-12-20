---
id: "alin-quiz-npc-pr-1-13092017-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 7
question_label: "B.2"
points: 3
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. [3] Jika A adalah matriks augmented dari SPL dengan 4 persamaan dan 7 peubah, bentuk EBT dari A mengandung maksimal 4 buah satu utama.

## Hint

What is the most leading ones a single row can contain, and what bounds the total?

## Solution

The augmented matrix has one row per equation and one column per variable plus the right-hand side column. In EBT each leading 1 lies in a different row and is the only nonzero entry of its column, so the number of leading ones is at most the number of rows, that is, at most 4. Hence the statement is **Benar** (true).