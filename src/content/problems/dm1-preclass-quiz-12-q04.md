---
id: "dm1-preclass-quiz-12-q04"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-12"
question_number: 4
question_label: "4"
points: 12.5
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "short-answer"
correct_choice: "4165"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_12.md (Question 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Academic year and term inferred from the printed quiz window (20-23 November 2026), the source does not print them."
---

## Problem

Dalam sebuah kelas yang terdiri dari 15 siswa, akan dibentuk tim bola voli beranggotakan 6 orang dengan syarat minimal 2 anggota tim harus perempuan. Jika di kelas tersebut terdapat 9 laki-laki dan 6 perempuan, berapa banyak cara yang mungkin untuk membentuk tim yang memenuhi syarat tersebut?

## Hint

Count by cases on the number of women (from 2 to 6). In each case choose the women from the 6 available and fill the rest of the 6-person team from the 9 men, then add the cases.

## Solution

The class has 9 men and 6 women, and the team has 6 members with at least 2 women. Split into cases by the number of women $k$, where $k = 2, 3, 4, 5, 6$:

$$k=2:\ \binom{6}{2}\binom{9}{4} = 15 \cdot 126 = 1890$$
$$k=3:\ \binom{6}{3}\binom{9}{3} = 20 \cdot 84 = 1680$$
$$k=4:\ \binom{6}{4}\binom{9}{2} = 15 \cdot 36 = 540$$
$$k=5:\ \binom{6}{5}\binom{9}{1} = 6 \cdot 9 = 54$$
$$k=6:\ \binom{6}{6}\binom{9}{0} = 1 \cdot 1 = 1$$

The cases are disjoint, so the total is

$$1890 + 1680 + 540 + 54 + 1 = \boxed{4165}.$$

So 4165 teams satisfy the condition.

## Rubric Notes

Official answer key (verbatim): 4165.

Official feedback (verbatim, math in KaTeX):

Kita bisa memilih anggota dengan berbagai cara yang memenuhi syarat minimal 2 perempuan, seperti:

- 2 perempuan dan 4 laki-laki $C(6,2) \times C(9,4)$
- 3 perempuan dan 3 laki-laki $C(6,3) \times C(9,3)$
- 4 perempuan dan 2 laki-laki $C(6,4) \times C(9,2)$
- 5 perempuan dan 1 laki-laki $C(6,5) \times C(9,1)$
- 6 perempuan $C(6,6) \times C(9,0)$

4,165 cara

Point weight printed in the source: 12.50 out of 12.50 (Question 4, state Correct). No partial-credit scheme is printed. The sum was re-checked with Python and matches.
