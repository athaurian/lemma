---
id: "dm1-preclass-quiz-13-q05"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 5
question_label: "5"
points: 16
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
correct_choice:
  - "888030"
  - "50388"
  - "11628"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 marked Correct (16.00/16.00)."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
  - "The export embeds the recorded attempt answers inline ('Jawaban: terdapat ... cara') after each sub-question. They were removed from the problem statement and all match the official key."
---

## Problem

Berapa banyak cara meletakkan 20 bola identik ke dalam 8 kotak berbeda jika:

Perhatikan bahwa jawaban untuk setiap soal berikut ditulis dalam bentuk hasil akhir bilangan bulat tanpa separator apapun (contoh: 1400500).

1. tidak ada syarat jumlah bola dalam setiap kotak.
2. harus ada bola di setiap kotak.
3. kotak pertama dan kedua masing-masing berisi tepat 3 bola, sedangkan yang lain bervariasi.

## Hint

Use stars and bars. For $n$ identical balls in 8 distinct boxes the count is $\binom{n+7}{7}$, with $n$ adjusted by the required balls.

## Solution

A placement is a solution of $x_1+\cdots+x_8 = n$ in nonnegative integers, and stars and bars counts $\binom{n+7}{7}$ of them.

**1. No restriction.** With $n = 20$: $\binom{27}{7} = \boxed{888030}$.

**2. At least one ball per box.** Put one ball in each box first, leaving 12: $\binom{12+7}{7} = \binom{19}{7} = \boxed{50388}$.

**3. First two boxes have exactly 3 balls each.** Put 3 balls in each of boxes 1 and 2, leaving 14 balls for the other 6 boxes: $\binom{14+5}{5} = \binom{19}{5} = \boxed{11628}$.

## Rubric Notes

Official answers in source order: 1) $888030$, 2) $50388$, 3) $11628$. The source prints 16 points for this question. The answer key is embedded in the quiz export and no separate rubric document exists. SymPy check: $\binom{27}{7} = 888030$, $\binom{19}{7} = 50388$, and $\binom{19}{5} = 11628$.
