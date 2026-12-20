---
id: "alin-quiz-02-2024-q20"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 20
question_label: "20"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Himpunan semua matriks simetri'
  - key: 'b'
    text: '$\{0\}$'
  - key: 'c'
    text: 'Himpunan semua matriks diagonal berordo $2 \times 2$'
  - key: 'd'
    text: '$M^{2 \times 2}$'
  - key: 'e'
    text: 'Semua jawaban lainnya salah'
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

Berikut ini yang bukan subruang dari $M^{2 \times 2}$ adalah

a. Himpunan semua matriks simetri

b. $\{0\}$

c. Himpunan semua matriks diagonal berordo $2 \times 2$

d. $M^{2 \times 2}$

e. Semua jawaban lainnya salah

## Hint

Check each candidate: symmetric and diagonal matrices behave well under addition and scaling.

## Solution

All of a to d are subspaces of $M^{2 \times 2}$:

- a: the symmetric matrices, since $(A+B)^T = A^T + B^T$ and $(kA)^T = kA^T$
- b: $\{0\}$
- c: the $2 \times 2$ diagonal matrices
- d: $M^{2 \times 2}$ itself

Since none of them is a non-subspace, the only possible answer is e, which claims that all the others are wrong, and that claim is what fails.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: Semua jawaban lainnya salah.
