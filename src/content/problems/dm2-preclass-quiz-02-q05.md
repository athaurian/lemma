---
id: "dm2-preclass-quiz-02-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 02 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-02"
question_number: 5
question_label: "5"
points: 10
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 02_ Attempt review.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (10.00/10.00)."
  - "The review marks the selected answer SALAH."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Tentukan apakah pernyataan berikut bernilai BENAR atau SALAH!

Perhitungan gcd(883, 259) menggunakan algoritma Euclidean memanfaatkan 5 tahap pembagian (dengan asumsi algoritma Euclidean dilakukan hingga didapat nilai sisa hasil bagi 0).

## Hint

Run the Euclidean algorithm on 883 and 259 and count the division steps up to and including the one whose remainder is 0.

## Solution

Apply the Euclidean algorithm:

$$883 = 3 \cdot 259 + 106$$
$$259 = 2 \cdot 106 + 47$$
$$106 = 2 \cdot 47 + 12$$
$$47 = 3 \cdot 12 + 11$$
$$12 = 1 \cdot 11 + 1$$
$$11 = 11 \cdot 1 + 0$$

Counting the divisions until the remainder 0 appears gives 6 stages, not 5, so the statement is **SALAH**.

## Rubric Notes

Point weight printed in the source: 10.00, attempt scored 10.00/10.00 (Question 5, state Correct).

Official answer (verbatim from the review): SALAH.

The step count was re-checked with Python: the Euclidean loop runs 6 times for the pair (883, 259) and returns $\gcd = 1$.
