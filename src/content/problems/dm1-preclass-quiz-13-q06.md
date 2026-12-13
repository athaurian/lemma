---
id: "dm1-preclass-quiz-13-q06"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 6
question_label: "6"
points: 12
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "short-answer"
correct_choice: "210"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 6 marked Correct (12.00/12.00)."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
---

## Problem

Terdapat 15 buah buku dalam sebuah rak. Ada berapa cara mengambil 6 buku sedemikian hingga tidak ada 2 buku berurutan yang diambil?

Jawaban berupa hasil akhir bilangan bulat tanpa separator apapun (contoh: 1400500).

## Hint

Leave the 9 unchosen books in place. They create 10 gaps, and taking 6 books with no two consecutive means choosing 6 different gaps.

## Solution

The 9 books left on the shelf form 10 gaps (before the first book, between consecutive books, and after the last book). A choice of 6 books with no two consecutive corresponds to a choice of 6 gaps:

$$\binom{10}{6} = \boxed{210}.$$

## Rubric Notes

Official answer: $210$. The source prints 12 points for this question. The answer key is embedded in the quiz export and no separate rubric document exists. SymPy check: $\binom{10}{6} = 210$.
