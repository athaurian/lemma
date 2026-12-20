---
id: "alin-quiz-02-2023-q35"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 35
question_label: "35"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A^{-1} + B = -(C^{-1} + D)$'
  - key: 'b'
    text: '$(A + B)^{-1} = -(C + D)^{-1}$'
  - key: 'c'
    text: 'Semua pilihan jawaban lainnya salah'
  - key: 'd'
    text: '$det(A + B) = det(C + D)$'
correct_choice: "c"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
  - "Rubric likely wrong: for 4 x 4 matrices, A+B = -(C+D) gives det(A+B) = det(C+D), so option d holds, not c."
---

## Problem

$A$, $B$, $C$, $D$ adalah matriks berordo $4 \times 4$. Jika $A$ dan $C$ memiliki invers dan memenuhi $A + B + C + D = O$, maka

a. $A^{-1} + B = -(C^{-1} + D)$

b. $(A + B)^{-1} = -(C + D)^{-1}$

c. Semua pilihan jawaban lainnya salah

d. $det(A + B) = det(C + D)$

## Hint

Rewrite the given equation as $A + B = -(C + D)$, then take determinants. For order $4$, what is $\det(-M)$ in terms of $\det(M)$?

## Solution

From $A + B + C + D = O$ we get $A + B = -(C + D)$. Since $-(C+D) = (-1)(C+D)$ and $A+B$ is $4 \times 4$,

$$\det(A + B) = \det(-(C + D)) = (-1)^4 \det(C + D) = \det(C + D),$$

so option d is in fact always true. (Option b is also true whenever $A+B$ is invertible, and a does not follow.) The printed key says c, but d necessarily holds for order $4$, so the key appears to be wrong.

## Rubric Notes

Moodle review: Question 35, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Semua pilihan jawaban lainnya salah

[Verification Note: with $A + B = -(C + D)$ and $n = 4$, $\det(A+B) = (-1)^4\det(C+D) = \det(C+D)$, so option d is true; a SymPy check on $4 \times 4$ matrices gives equal determinants on both sides.]