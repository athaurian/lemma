---
id: "alin-quiz-02-2024-q04"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 4
question_label: "4"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Himpunan semua matriks yang determinannya negative'
  - key: 'b'
    text: 'Semua jawaban SALAH'
  - key: 'c'
    text: 'Himpunan semua matriks segitiga atas'
  - key: 'd'
    text: 'Himpunan semua matriks diagonal'
  - key: 'e'
    text: 'Himpunan semua matriks simetris dengan elemen diagonal utama nol semua'
correct_choice: "a"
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

$V$ adalah ruang vektor terdiri atas semua matriks $n \times n$. Subhimpunan $W$ berikut ini yang bukan subruang $V$ adalah

a. Himpunan semua matriks yang determinannya negative

b. Semua jawaban SALAH

c. Himpunan semua matriks segitiga atas

d. Himpunan semua matriks diagonal

e. Himpunan semua matriks simetris dengan elemen diagonal utama nol semua

## Hint

A subspace must contain the zero matrix and be closed under addition and scalar multiplication.

## Solution

The zero matrix has determinant $0$, which is not negative, so the set in a does not even contain the zero matrix. It is also not closed under addition, since $\operatorname{diag}(-1,1)$ and $\operatorname{diag}(1,-1)$ both have determinant $-1$ but their sum is the zero matrix. The sets in c, d and e all contain $0$ and are closed under addition and scalar multiplication, so they are subspaces.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: Himpunan semua matriks yang determinannya negative.
