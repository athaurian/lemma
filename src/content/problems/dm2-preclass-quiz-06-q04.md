---
id: "dm2-preclass-quiz-06-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 06 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-06"
question_number: 4
question_label: "4"
points: 15
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "10"
  - "20"
  - "30"
  - "40"
  - "20"
  - "40"
  - "60"
  - "80"
  - "70"
  - "perkalian"
  - "4"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 06_ Attempt review.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (15.00/15.00)."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 200-300 DPI page renders and cross-checked against the span dump."
  - "The attempt's submitted values inside the answer boxes were replaced by [Blank] placeholders, and the accepted values are recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Berapa banyaknya cara membayar sebesar 70 ribu rupiah dengan menggunakan uang nominal 10 ribuan atau 20 ribuan jika urutan tidak diperhatikan?

Ikuti langkah-langkah berikut untuk menyelesaikan permasalahan ini dengan memanfaatkan fungsi pembangkit.

Cara mengeluarkan uang nominal 10 ribuan direpresentasikan dalam bentuk fungsi pembangkit

$$
z^0 + z^{[Blank]} + z^{[Blank]} + z^{[Blank]} + z^{[Blank]} + \dots
$$

Cara mengeluarkan uang nominal 20 ribuan direpresentasikan dalam bentuk fungsi pembangkit

$$
z^0 + z^{[Blank]} + z^{[Blank]} + z^{[Blank]} + z^{[Blank]} + \dots
$$

Untuk menyelesaikan permasalahan ini, perlu dicari koefisien dari $z^{[Blank]}$ yang berasal dari hasil [Blank] kedua fungsi pembangkit yang didefinisikan di atas.

Ada sebanyak [Blank] cara untuk membayar sebesar 70 ribu rupiah dengan menggunakan uand nomial 10 ribuan atau 20 ribuan dengan tidak memperhatikan urutan mengeluarkan/membayarkan uang.

## Hint

With no order imposed, each payment is a pair $(a, b)$ with $10a + 20b = 70$, so count the solutions of $a + 2b = 7$ in nonnegative integers.

## Solution

A payment is determined by how many 10-thousand notes ($a$) and 20-thousand notes ($b$) are used, with $10a + 20b = 70$, that is $a + 2b = 7$.

The generating-function product is

$$
\left(\sum_{a \ge 0} z^{10a}\right)\left(\sum_{b \ge 0} z^{20b}\right) = \frac{1}{(1-z^{10})(1-z^{20})},
$$

and the number of ways is the coefficient $[z^{70}]$ of this product.

For $b = 0, 1, 2, 3$ we get $a = 7, 5, 3, 1$, and $b \ge 4$ would need $a < 0$. So there are 4 ways: $70 = 10 \cdot 7 = 10 \cdot 5 + 20 = 10 \cdot 3 + 20 \cdot 2 = 10 + 20 \cdot 3$.

## Rubric Notes

Point weight printed in the source: 15.00, attempt scored 15.00/15.00 (Question 4, state Correct).

Every box was marked correct: the first series is $z^0+z^{10}+z^{20}+z^{30}+z^{40}+\dots$, the second is $z^0+z^{20}+z^{40}+z^{60}+z^{80}+\dots$, the coefficient sought is of $z^{70}$ from the "perkalian" (product) of the two series, and the final count is 4.

The count was re-checked with Python: exactly 4 nonnegative solutions of $10a + 20b = 70$.

The statement prints "uand nomial" (a typo for "uang nominal") and is kept verbatim.