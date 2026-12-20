---
id: "alin-quiz-02-2023-q37"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 37
question_label: "37"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$det(A) = 0$ atau $det(B) = 0$'
  - key: 'b'
    text: '$A$ dan $B$ memiliki invers'
  - key: 'c'
    text: '$EBT(A) = I$ atau $EBT(B) = I$'
  - key: 'd'
    text: 'Semua pilihan lainnya salah'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
  - "Ambiguous item: if A and B are square, option b follows from det(AB) != 0, but the printed key is d."
---

## Problem

Jika vektor $x$ pada persamaan matriks $ABx = 0$ dapat ditentukan dengan menggunakan aturan Cramer, maka

a. $det(A) = 0$ atau $det(B) = 0$

b. $A$ dan $B$ memiliki invers

c. $EBT(A) = I$ atau $EBT(B) = I$

d. Semua pilihan lainnya salah

## Hint

Cramer's rule gives a unique $x$ only when the coefficient matrix $AB$ is invertible.

## Solution

Cramer determines $x$ uniquely only if $\det(AB) \neq 0$, hence $\det(A) \neq 0$ and $\det(B) \neq 0$. This rules out a.

If $A$ and $B$ are square that would make both invertible (b), but $A$ and $B$ need not be square: $AB$ can be invertible with, say, $A$ of size $n \times k$ and $B$ of size $k \times n$, without either having a two-sided inverse. Also c does not follow: full rank does not make the reduced echelon form equal to $I$ for a rectangular matrix. The printed key is therefore d, and b would hold only under an extra assumption that $A$ and $B$ are square.

## Rubric Notes

Moodle review: Question 37, Incorrect, Mark 0.00 out of 1.00 (selected answer: $EBT(A) = I$ atau $EBT(B) = I$).

Official answer (verbatim): Semua pilihan lainnya salah