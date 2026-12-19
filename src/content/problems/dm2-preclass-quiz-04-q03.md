---
id: "dm2-preclass-quiz-04-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 04 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-04"
question_number: 3
question_label: "3"
points: 6.5
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "short-answer"
correct_choice: "511"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 04_ Attempt review.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (6.50/6.50)."
  - "Single numeric fill-in. The review prints 'The correct answer is: 511'."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Dalam permasalahan Tower of Hanoi, diberikan setumpuk piringan (terurut berdasarkan luas piringannya, piringan terbesar di paling bawah) di suatu tiang yang perlu dipindahkan ke tiang lain sehingga terbentuk tumpukan dengan urutan yang sama. Setiap piringan hanya bisa dipindahkan satu per satu dari satu tiang ke tiang lain, dan piringan yang lebih kecil harus selalu berada di atas piringan yang lebih besar. Untuk membantu proses pemindahan piringan ini, disediakan satu tiang tambahan.

Jika hanya ada satu piringan yang perlu dipindahkan, piringan tersebut dapat langsung dipindahkan dalam satu langkah. Jika terdapat dua piringan, dibutuhkan minimal tiga langkah.

Berapa minimal langkah yang dibutuhkan untuk memindahkan tumpukan yang berisi 9 piringan?

## Hint

Let $T(n)$ be the minimal number of moves for $n$ disks. The largest disk can only move once the other $n-1$ disks are stacked on the spare peg, and the $n-1$ disks must then be moved onto it, so $T(n) = 2T(n-1) + 1$.

## Solution

The largest disk must move at least once, which requires all $n-1$ smaller disks to be stacked on the spare peg, and afterwards those $n-1$ disks must be moved onto the largest one. This gives the lower bound $T(n) \ge 2T(n-1) + 1$. The standard strategy attains it: move the top $n-1$ disks to the spare peg, move the largest disk to the target, then move the $n-1$ disks onto it. Hence

$$T(n) = 2T(n-1) + 1, \qquad T(1) = 1,$$

and inductively $T(n) = 2^n - 1$. For $n = 9$:

$$T(9) = 2^9 - 1 = 512 - 1 = 511.$$

## Rubric Notes

Point weight printed in the source: 6.50, attempt scored 6.50/6.50 (Question 3, state Correct).

Official correct answer (verbatim from the review): 511.

Re-checked: $2^9 - 1 = 511$.