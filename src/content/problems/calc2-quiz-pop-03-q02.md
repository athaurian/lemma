---
id: "calc2-quiz-pop-03-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 3 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-03"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-03-q02.py"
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
  - "The header calls these positive series, but the terms of both parts are eventually negative."
---

## Problem

Untuk soal nomor 2 dan 3, Ujillah konvergensi deret positif berikut ini dan jelaskan langkah-langkah yang anda lakukan, dengan ketentuan mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

**(a)** $$\sum_{n=1}^{\infty} \frac{2n-1}{2+3n-n^2}$$

**(b)** $$\sum_{n=1}^{\infty} \frac{1-3n^2}{2n+10}$$

## Hint

In part a compare the general term with the harmonic term $\frac{1}{n}$ using the limit comparison test. In part b look at the limit of the general term.

## Solution

**Part a.** Write $a_n = \frac{2n-1}{2+3n-n^2}$. Comparing with the harmonic series,

$$\lim_{n\to\infty} \frac{a_n}{1/n} = \lim_{n\to\infty} \frac{2n^2-n}{2+3n-n^2} = \lim_{n\to\infty} \frac{2-\frac{1}{n}}{\frac{2}{n^2}+\frac{3}{n}-1} = \frac{2}{-1} = -2.$$

The limit is a nonzero constant and $\sum_{n=1}^{\infty} \frac{1}{n}$ diverges, so $\sum_{n=1}^{\infty} a_n$ diverges by the limit comparison test. For $n\ge 4$ every term is negative and $-a_n$ is comparable to $\frac{2}{n}$, which means the partial sums diverge to $-\infty$.

**Part b.** Write $b_n = \frac{1-3n^2}{2n+10}$. Dividing numerator and denominator by $n$,

$$b_n = \frac{\frac{1}{n}-3n}{2+\frac{10}{n}} \to -\infty.$$

The general term has no finite limit (it grows without bound in magnitude), so $\sum_{n=1}^{\infty} b_n$ diverges by the divergence test.
