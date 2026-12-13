---
id: "dm1-preclass-quiz-12-q06"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-12"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "short-answer"
correct_choice: "27552"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_12.md (Question 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Academic year and term inferred from the printed quiz window (20-23 November 2026), the source does not print them."
---

## Problem

Dalam sebuah kotak, terdapat 10 bola dengan warna yang berbeda semua, termasuk 1 bola merah dan 1 bola biru. Kita akan ambil 5 bola secara acak, dan menyusunnya dalam sebuah barisan, sedemikian hingga bola merah dan bola biru (jika terambil keduanya) tidak ditempatkan bersebelahan. Ada berapa cara penyusunan yang valid?

## Hint

Count all ordered rows of 5 balls taken from 10, then subtract the invalid rows in which both the red and the blue ball are taken and placed next to each other. Treat the adjacent red-blue pair as one block.

## Solution

All balls are distinct, and the 5 taken balls are arranged in a row, so the total number of arrangements is

$$P(10,5) = 10 \cdot 9 \cdot 8 \cdot 7 \cdot 6 = 30240.$$

Consider the invalid arrangements, in which both the red and the blue ball are taken and placed side by side. If both are taken, the other 3 balls are chosen from the remaining 8 balls in $\binom{8}{3} = 56$ ways. Glue the red and blue ball into one block. The block plus the 3 other balls form 4 objects, arranged in $4!$ ways, and the block has 2 internal orders (red-blue or blue-red), giving $4! \cdot 2 = 48$ arrangements per selection. The invalid count is

$$\binom{8}{3} \cdot 4! \cdot 2 = 56 \cdot 48 = 2688.$$

The valid count is the difference,

$$30240 - 2688 = \boxed{27552}.$$

## Rubric Notes

Official answer key (verbatim): 27552.

Point weight printed in the source: 15.00 out of 15.00 (Question 6, state Correct). No partial-credit scheme is printed. The answer was re-checked with Python by computing `math.perm(10, 5) - math.comb(8, 3) * math.factorial(4) * 2` and matches.
