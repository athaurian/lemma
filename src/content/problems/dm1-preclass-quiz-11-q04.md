---
id: "dm1-preclass-quiz-11-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 – Aturan Berhitung (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-11"
question_number: 4
question_label: "4"
points: 10
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 1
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

Jika seorang guru diminta untuk memilih 3 siswa dari total 40 orang pada kelasnya untuk mengikuti lomba menyanyi, ada berapa cara guru tersebut memilih?

Jawaban ditulis dalam bentuk hasil akhir bilangan bulat tanpa separator apapun (misal 1400500)

## Hint

The order of the three chosen students does not matter, so count combinations.

## Solution

Choosing 3 students out of 40 without regard to order is

$$\binom{40}{3} = \frac{40 \cdot 39 \cdot 38}{3!} = \frac{59280}{6} = \boxed{9880}.$$

## Rubric Notes

Point weight printed in the source: 10 points.

Official answer key (verbatim): **Correct answer:** 9880

Official feedback (verbatim, formula in KaTeX): Karena ada 3 orang yang harus dipilih dan urutannya tidak diperhatikan, maka akan ada: $(40 \cdot 39 \cdot 38)/(3!) = 59280/6 = 9880$ cara untuk memilih 3 siswa dari 40 orang.

The answer was re-checked independently with `math.comb(40, 3)`, and it matches.
