---
id: "calc2-quiz-pop-03-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 3 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-03"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-03-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 3.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Genap 2022/2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 2 dan 3, Ujillah konvergensi deret positif berikut ini dan jelaskan langkah-langkah yang anda lakukan, dengan ketentuan mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

**(a)** $$\sum_{n=1}^{\infty} \frac{n^2}{e^{n^3}}$$

**(b)** $$\sum_{n=1}^{\infty} \frac{5n}{e^{n^2}}$$

## Hint

The exponential in the denominator grows much faster than the polynomial in the numerator, so the ratio test settles both parts quickly. The integral test gives a second confirmation.

## Solution

**Part a.** Let $a_n = \frac{n^2}{e^{n^3}}$. Then

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{n^2}\cdot e^{n^3-(n+1)^3} = \left(1+\frac{1}{n}\right)^2 e^{-(3n^2+3n+1)} \to 0 < 1,$$

so $\sum_{n=1}^{\infty} a_n$ converges by the ratio test. The integral test agrees and evaluates the integral:

$$\int_1^{\infty} x^2 e^{-x^3}\,dx = \left[-\frac{1}{3}e^{-x^3}\right]_1^{\infty} = \frac{1}{3e}.$$

**Part b.** Let $b_n = \frac{5n}{e^{n^2}}$. Then

$$\frac{b_{n+1}}{b_n} = \frac{n+1}{n}\,e^{-(2n+1)} \to 0 < 1,$$

so $\sum_{n=1}^{\infty} b_n$ converges by the ratio test as well. The integral test confirms it:

$$\int_1^{\infty} 5x e^{-x^2}\,dx = \left[-\frac{5}{2}e^{-x^2}\right]_1^{\infty} = \frac{5}{2e}.$$
