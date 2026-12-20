---
id: "alin-quiz-02-2024-q14"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 14
question_label: "14"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\{ax + bx^2|a,b \text{ bilangan real}\}$'
  - key: 'b'
    text: '$P^2$'
  - key: 'c'
    text: '$\{2ax|a \text{ bilangan real}\}$'
  - key: 'd'
    text: '$\{k|k \text{ bilangan real}\}$'
  - key: 'e'
    text: 'Semua jawaban lainnya benar'
correct_choice: 
  - "b"
  - "e"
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

Berikut ini yang merupakan subruang dari $P^3$ adalah

a. $\{ax + bx^2|a,b \text{ bilangan real}\}$

b. $P^2$

c. $\{2ax|a \text{ bilangan real}\}$

d. $\{k|k \text{ bilangan real}\}$

e. Semua jawaban lainnya benar

## Hint

Check the zero polynomial and closure under addition and scalar multiplication for each set.

## Solution

Each set contains the zero polynomial (take $a = b = 0$ or $k = 0$) and is closed under addition and scalar multiplication:
- a: $(ax + bx^2) + (a'x + b'x^2) = (a+a')x + (b+b')x^2$, and scalar multiples stay in the set.
- b: $P^2$, the polynomials of degree at most 2, is a subspace of $P^3$.
- c: $2ax + 2a'x = 2(a+a')x$.
- d: constants add and scale to constants.

Hence all of a to d are subspaces, so e is correct, and b is also listed by the key.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answers are: $P^2$, Semua jawaban lainnya benar.

The source question accepts more than one option, and the printed key lists both b and e.
