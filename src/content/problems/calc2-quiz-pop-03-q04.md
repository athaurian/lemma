---
id: "calc2-quiz-pop-03-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 3 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-03"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-03-q04.py"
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

Untuk soal nomor 4, Ujillah konvergensi deret selang-seling berikut ini dan jelaskan langkah-langkah yang anda lakukan, dengan ketentuan mahasiswa yang memiliki NPM dengan digit ke-7 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-7 genap mengerjakan bagian b.

**(a)** $$\sum_{n=1}^{\infty} \frac{(-2)^{n-1}}{(n+3)!}$$

**(b)** $$\sum_{n=1}^{\infty} \frac{(-3)^{n+1}}{(n+2)!}$$

## Hint

The factorial grows faster than any fixed exponential, so apply the ratio test to the absolute values of the terms. Both series turn out to converge absolutely.

## Solution

**Part a.** Let $a_n = \frac{(-2)^{n-1}}{(n+3)!}$. Then

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{2^n}{(n+4)!}\cdot\frac{(n+3)!}{2^{n-1}} = \frac{2}{n+4} \to 0 < 1,$$

so $\sum_{n=1}^{\infty} a_n$ converges absolutely by the ratio test. The terms alternate in sign and decrease in magnitude, so the alternating series test applies too. The exact sum is

$$\sum_{n=1}^{\infty} \frac{(-2)^{n-1}}{(n+3)!} = \frac{1}{48} + \frac{1}{16e^2}.$$

**Part b.** Let $b_n = \frac{(-3)^{n+1}}{(n+2)!}$. Then

$$\left|\frac{b_{n+1}}{b_n}\right| = \frac{3^{n+2}}{(n+3)!}\cdot\frac{(n+2)!}{3^{n+1}} = \frac{3}{n+3} \to 0 < 1,$$

so this series converges absolutely as well, and its exact sum is

$$\sum_{n=1}^{\infty} \frac{(-3)^{n+1}}{(n+2)!} = \frac{5}{6} - \frac{1}{3e^3}.$$
