---
id: "dm1-preclass-quiz-13-q01"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 1
question_label: "1"
points: 12
language: "id"
topics:
  - "counting-rules"
difficulty: 1
question_format: "short-answer"
correct_choice: "158184000"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 marked Correct (12.00/12.00)."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
  - "The export embeds the recorded attempt answer inline as 'Jawaban: 158184000'. It was removed from the problem statement and matches the official key."
---

## Problem

Plat nomor area Jakarta dan sekitarnya dapat dibuat dengan mengikuti format B-PQRS-XYZ dengan keterangan sebagai berikut.

- B merepresentasikan kode area Jakarta dan sekitarnya
- P adalah angka 1-9
- Q, R, dan S secara berurutan dapat diisi oleh angka 0-9
- X, Y, dan Z masing-masing dapat diisi oleh huruf kapital A-Z

Berapa banyak variasi plat nomor area Jakarta dan sekitarnya yang dapat dibuat sesuai ketentuan di atas?

Jawaban berupa hasil akhir bilangan bulat tanpa separator apapun (contoh: 1400500).

## Hint

Apply the product rule position by position. The area code $B$ is fixed, $P$ has 9 choices, each of $Q$, $R$, $S$ has 10, and each of $X$, $Y$, $Z$ has 26.

## Solution

Every position is filled independently, so the choices multiply. The area code is one fixed letter, giving

$$1 \cdot 9 \cdot 10^3 \cdot 26^3 = 9 \cdot 1000 \cdot 17576 = \boxed{158184000}.$$

## Rubric Notes

Official answer: $158184000$. The source prints 12 points for this question. The answer key is embedded in the quiz export and no separate rubric document exists. SymPy check: $9 \cdot 10^3 \cdot 26^3 = 158184000$.
