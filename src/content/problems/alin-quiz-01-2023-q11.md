---
id: "alin-quiz-01-2023-q11"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 11
question_label: "11"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'ada 2 persamaan yang identik'
  - key: 'b'
    text: 'semua jawaban benar'
  - key: 'c'
    text: 'ada persamaan yang merupakan jumlahan 2 persamaan lain'
  - key: 'd'
    text: 'ada persamaan yang merupakan kelipatan yang lain'
correct_choice: 'b'
rubric_typo_suspected: true
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 10)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 10)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

EBT($A$) mempunyai baris nol, $A$ merupakan matriks augmented SPL, maka ...

a. ada 2 persamaan yang identik

b. semua jawaban benar

c. ada persamaan yang merupakan jumlahan 2 persamaan lain

d. ada persamaan yang merupakan kelipatan yang lain

## Hint

A zero row in the reduced form means one equation carries no new information: it is a linear combination of the others.

## Solution

If a row of the augmented matrix reduces to zero, the corresponding equation is a linear combination of the other equations, so the SPL has a redundant equation. In typical examples this shows up as one equation being a sum of two others, and sometimes as identical or proportional equations.

The accepted answer is b ("semua jawaban benar"), under the loose reading that each listed situation is a possible way for the redundancy to appear.

[Verification Note: strictly, a zero row only forces one equation to be a linear combination of the others. Options a and d are not forced: the rows $(1,0,0)$, $(0,1,0)$, $(1,1,0)$ reduce to a zero row, yet no two equations are identical and none is a scalar multiple of another.]

## Rubric Notes

Moodle review: Question 11, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): semua jawaban benar.
