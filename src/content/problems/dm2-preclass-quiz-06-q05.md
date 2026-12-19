---
id: "dm2-preclass-quiz-06-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 06 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-06"
question_number: 5
question_label: "5"
points: 25
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "1"
  - "4"
  - "2"
  - "1"
  - "1"
  - "4"
  - "2"
  - "6"
  - "perkalian"
  - "dikalikan"
  - "6"
  - "1020"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 06_ Attempt review.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (25.00/25.00)."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 200-300 DPI page renders and cross-checked against the span dump."
  - "The attempt's submitted values inside the answer boxes were replaced by [Blank] placeholders, and the accepted values are recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Ada berapa banyak cara untuk menyusun 6 huruf dari kata "GARBARATA"? Lengkapi penyelesaian permasalahan berikut dengan representasi fungsi pembangkit.

Representasi fungsi pembangkit untuk pengambilan masing-masing huruf secara unik adalah sebagai berikut.

- Huruf "G" adalah $x_G = \sum_{i=0}^{a} \frac{z^i}{i!}$ dengan nilai $a = $ [Blank]
- Huruf "A" adalah $x_A = \sum_{i=0}^{a} \frac{z^i}{i!}$ dengan nilai $a = $ [Blank]
- Huruf "R" adalah $x_R = \sum_{i=0}^{a} \frac{z^i}{i!}$ dengan nilai $a = $ [Blank]
- Huruf "B" adalah $x_B = \sum_{i=0}^{a} \frac{z^i}{i!}$ dengan nilai $a = $ [Blank]
- Huruf "T" adalah $x_T = \sum_{i=0}^{a} \frac{z^i}{i!}$ dengan nilai $a = $ [Blank]

Misalkan ingin diambil 6 huruf yang hanya menggunakan huruf "A" dan "R", maka representasi fungsi pembangkit untuk variasi ini adalah $\frac{z^a}{a!} \cdot \frac{z^b}{b!}$ dengan $a = $ [Blank] dan $b = $ [Blank].

Permasalahan ini dapat diselesaikan dengan mencari koefisien $z^{[Blank]}$ dari [Blank] kelima fungsi pembangkit di atas kemudian hasilnya [Blank] dengan [Blank]!.

Misalnya untuk mengambil 6 huruf yang menggunakan empat dari lima huruf unik di atas (hanya satu huruf yang tidak digunakan) ada sebanyak [Blank] cara.

## Hint

GARBARATA has G once, A four times, R twice, and B, T once each. The factor for a letter that may repeat up to $m$ times is $1 + z + \frac{z^2}{2!} + \dots + \frac{z^m}{m!}$, and the answer is $6!$ times the coefficient of $z^6$ in the product of the five factors.

## Solution

Counting letters in GARBARATA: G: 1, A: 4, R: 2, B: 1, T: 1. The exponential generating function for arrangements is

$$
x_G x_A x_R x_B x_T = (1+z)\left(1+z+\frac{z^2}{2!}+\frac{z^3}{3!}+\frac{z^4}{4!}\right)\left(1+z+\frac{z^2}{2!}\right)(1+z)(1+z).
$$

Arrangements of 6 letters correspond to $6!$ times the coefficient of $z^6$:

$$
[z^6]\left(1+z\right)^3\left(1+z+\frac{z^2}{2}\right)\left(1+z+\frac{z^2}{2}+\frac{z^3}{6}+\frac{z^4}{24}\right) = \frac{47}{16},
$$

so the number of 6-letter words is $6! \cdot \frac{47}{16} = 720 \cdot \frac{47}{16} = 2115$.

The printed intermediate value 1020 is the count when exactly four of the five letter types are used. Omitting G, B or T contributes 300 each, omitting R contributes 120, and omitting A contributes 0, for $300 + 300 + 300 + 120 = 1020$.

## Rubric Notes

Point weight printed in the source: 25.00, attempt scored 25.00/25.00 (Question 5, state Correct).

Every box was marked correct: the letter maxima are G: 1, A: 4, R: 2, B: 1, T: 1, the A/R variation has $a = 4$, $b = 2$, the coefficient sought is of $z^6$ from the "perkalian" (product) of the five series, the result is then "dikalikan" (multiplied) by $6!$, and the four-of-five-letters count is 1020.

The final count (2115) is not printed in the source. It was computed as $6!\,[z^6]$ of the EGF product and re-checked by brute force over all 6-letter strings.