---
id: "calc2-quiz-pop-04-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 4 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-04"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-04-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 4.pdf (p. 2)"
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

Untuk soal nomor 4 dan 5, mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

**5. Tentukanlah representasi deret pangkat (power series) untuk fungsi di bawah ini.**

**a.** $$f(x) = \frac{x^2}{(1-2x^3)^3}$$

**b.** $$f(x) = \frac{x^3}{(1-2x^2)^3}$$

## Hint

Differentiate the geometric series $\frac{1}{1-u} = \sum_{n=0}^{\infty} u^n$ twice to expand $\frac{1}{(1-u)^3}$, then substitute $u = 2x^3$ in part a and $u = 2x^2$ in part b.

## Solution

Start from the geometric series $\dfrac{1}{1-u} = \sum_{n=0}^{\infty} u^n$ for $|u| < 1$. Differentiating twice gives

$$\frac{1}{(1-u)^3} = \sum_{n=0}^{\infty} \binom{n+2}{2} u^n, \qquad |u| < 1.$$

**Part a.** With $u = 2x^3$,

$$f(x) = x^2 \sum_{n=0}^{\infty} \binom{n+2}{2} (2x^3)^n = \sum_{n=0}^{\infty} \binom{n+2}{2} 2^n x^{3n+2}.$$

The series converges exactly when $|2x^3| < 1$, that is $|x| < 2^{-1/3}$, because at the boundary the coefficients $\binom{n+2}{2}$ grow without bound.

**Part b.** With $u = 2x^2$,

$$f(x) = x^3 \sum_{n=0}^{\infty} \binom{n+2}{2} (2x^2)^n = \sum_{n=0}^{\infty} \binom{n+2}{2} 2^n x^{2n+3}.$$

The series converges exactly when $|2x^2| < 1$, that is $|x| < \dfrac{1}{\sqrt{2}}$, again because the coefficients grow without bound at the boundary.
