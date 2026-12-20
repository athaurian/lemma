---
id: "alin-quiz-02-2024-q23"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\{(0,0),(0,1),(0,2),\dots,(0,n)\}$'
  - key: 'b'
    text: 'Semua jawaban lainnya SALAH'
  - key: 'c'
    text: '$\{(0,0)\}$'
  - key: 'd'
    text: '$\{(1,a)|a \text{ bilangan nyata}\}$'
  - key: 'e'
    text: 'Himpunan semua pasangan berurutan bilangan-bilangan bulat'
correct_choice: "c"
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

Himpunan berikut ini merupakan subruang dari $R^2$

a. $\{(0,0),(0,1),(0,2),\dots,(0,n)\}$

b. Semua jawaban lainnya SALAH

c. $\{(0,0)\}$

d. $\{(1,a)|a \text{ bilangan nyata}\}$

e. Himpunan semua pasangan berurutan bilangan-bilangan bulat

## Hint

A subspace of $R^2$ must contain the origin and be closed under addition and scalar multiplication.

## Solution

- a fails: it is finite, so $2 \cdot (0,n) = (0,2n)$ leaves the set.
- c is a subspace: it is closed under addition and scalar multiplication and contains the origin.
- d fails: it does not contain $(0,0)$ since the first coordinate is always $1$.
- e fails: the integer pairs are not closed under scalar multiplication by real numbers, for example $\tfrac12(1,0) \notin Z^2$.

Hence c, and b is false because c works.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $\{(0,0)\}$.
