---
id: "dm1-preclass-quiz-11-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 – Aturan Berhitung (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-11"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "counting-rules"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "scele-archive/md_01/quizzes/preclass_quiz_11.md"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle quiz attempt-review export (grade 100.00/100.00). The source embeds the official correct answer for every question and feedback for Questions 2-5."
  - "The source prints no academic year or term. Both are Unknown. The attempt dates (November 2026) suggest 2026/2027 odd, but that is not printed in the export."
---

## Problem

Berapa banyak string biner dengan panjang 6 yang diawali dan diakhiri dengan digit 1 dan memuat paling sedikit dua digit 0 secara berurutan?

Jawaban ditulis dalam bentuk hasil akhir bilangan bulat tanpa separator apapun (misal 1400500)

## Hint

Fix the first and last bits, then count the middle four bits by complement, excluding strings with no two consecutive zeros.

## Solution

A valid string has the form $1\,abcd\,1$, so only the middle four bits vary, giving $2^4 = 16$ candidates. Count the complement, the middle strings with no two consecutive zeros. Let $a_n$ be the number of length-$n$ binary strings with no two consecutive zeros. It satisfies $a_n = a_{n-1} + a_{n-2}$ with $a_1 = 2$ and $a_2 = 3$, and $a_4 = 8$. The number containing 00 is $16 - 8 = \boxed{8}$.

## Rubric Notes

Point weight printed in the source: 15 points.

Official answer key (verbatim): **Correct answer:** 8

The answer was re-checked by enumerating all 64 binary strings of length 6, and it matches.
