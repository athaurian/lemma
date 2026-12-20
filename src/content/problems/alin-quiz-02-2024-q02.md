---
id: "alin-quiz-02-2024-q02"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$a \cdot a \ge 0$, $a \cdot a = 0$ jika dan hanya jika $a = 0$'
  - key: 'b'
    text: '$a \cdot (b + c) = (a + c) \cdot (b + a)$'
  - key: 'c'
    text: 'semua jawaban SALAH'
  - key: 'd'
    text: '$a \cdot b = b \cdot a$'
  - key: 'e'
    text: '$a \cdot (b \cdot c) = (a \cdot b) \cdot c$'
correct_choice: "e"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Berikut ini sifat hasil kali titik, kecuali...

a. $a \cdot a \ge 0$, $a \cdot a = 0$ jika dan hanya jika $a = 0$

b. $a \cdot (b + c) = (a + c) \cdot (b + a)$

c. semua jawaban SALAH

d. $a \cdot b = b \cdot a$

e. $a \cdot (b \cdot c) = (a \cdot b) \cdot c$

## Hint

Check which expression mixes a scalar with a vector: $b \cdot c$ is already a number.

## Solution

The dot product is commutative, $a \cdot b = b \cdot a$, and positive definite, $a \cdot a \ge 0$ with equality only for $a = 0$, so a and d are genuine properties. Option e is not: $b \cdot c$ is a scalar, so $a \cdot (b \cdot c) = (b \cdot c)a$ is parallel to $a$, while $(a \cdot b) \cdot c = (a \cdot b)c$ is parallel to $c$. For $a = (1,1)$, $b = (1,0)$, $c = (0,1)$: $a \cdot (b \cdot c) = a \cdot 0 = 0$ but $(a \cdot b) \cdot c = 1 \cdot c = (0,1)$. Hence e is the exception.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $a \cdot (b \cdot c) = (a \cdot b) \cdot c$.

[Verification Note: option b as printed, $a \cdot (b + c) = (a + c) \cdot (b + a)$, is not a valid identity either (take $a = (1,0)$, $b = (0,1)$, $c = (1,0)$: the left side is $1$ and the right side is $2$). The official key selects e.]
