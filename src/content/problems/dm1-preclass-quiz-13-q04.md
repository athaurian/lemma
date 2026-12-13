---
id: "dm1-preclass-quiz-13-q04"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 4
question_label: "4"
points: 12
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "short-answer"
correct_choice: "33633600"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 marked Correct (12.00/12.00)."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
---

## Problem

Ada berapa cara untuk berjalan di ruang $xyzw$ dari posisi $(1,2,2,1)$ ke $(7,5,6,4)$ dengan cara melangkah sebesar 1 unit ke arah $x$ positif, 1 unit ke arah $y$ positif, 1 unit ke arah $z$ positif, atau 1 unit ke arah $w$ positif? (bergerak mundur ke arah $x$, $y$, $z$ atau $w$ negatif tidak diperbolehkan).

Jawaban berupa hasil akhir bilangan bulat tanpa separator apapun (contoh: 1400500).

## Hint

Count the steps needed in each coordinate direction, then arrange that multiset of 16 steps.

## Solution

The displacement is $(7,5,6,4) - (1,2,2,1) = (6,3,4,3)$, so each walk has $6+3+4+3 = 16$ steps with 6 in $x$, 3 in $y$, 4 in $z$, and 3 in $w$. The number of step orders is the multinomial coefficient

$$\frac{16!}{6!\,3!\,4!\,3!} = \boxed{33633600}.$$

## Rubric Notes

Official answer: $33633600$. The source prints 12 points for this question. The answer key is embedded in the quiz export and no separate rubric document exists. SymPy check: $\frac{16!}{6!3!4!3!} = 33633600$.
