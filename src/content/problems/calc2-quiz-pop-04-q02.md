---
id: "calc2-quiz-pop-04-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 4 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-04"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-04-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 4.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The formulas are embedded as images in the source PDF and were read from the extracted image objects at native resolution."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Kalkulus 2, Genap 2022/2023'."

---

## Problem

Untuk soal nomor 1 - 3 mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**2. Tentukanlah himpunan konvergensi (convergence set) dari deret berikut.**

**a.** $$\sum_{n=2}^{\infty} (x+2)^n n! \ln(n)$$

**b.** $$\sum_{n=1}^{\infty} \frac{(x-1)^n (2n)!}{e^n}$$

## Hint

Both general terms contain a factorial, which outgrows every exponential. Take the ratio of consecutive terms and see what happens away from the centre of each series.

## Solution

**Part a.** For $x \neq -2$ let $a_n = (x+2)^n n! \ln(n)$ with $n \ge 2$. Then

$$\left|\frac{a_{n+1}}{a_n}\right| = |x+2|\,(n+1)\,\frac{\ln(n+1)}{\ln(n)} \to \infty,$$

so the terms grow without bound and the series diverges by the ratio test. At $x = -2$ every term is $0$, so the series converges to $0$. The convergence set is $\{-2\}$.

**Part b.** For $x \neq 1$ let $a_n = \dfrac{(x-1)^n (2n)!}{e^n}$. Then

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-1|\,(2n+2)(2n+1)}{e} \to \infty,$$

so again the terms grow without bound and the series diverges. At $x = 1$ every term is $0$, so the series converges to $0$. The convergence set is $\{1\}$.
