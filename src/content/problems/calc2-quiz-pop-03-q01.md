---
id: "calc2-quiz-pop-03-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 3 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-03"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-03-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 3.pdf (p. 1)"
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

Untuk soal nomor 1, Ujilah konvergensi barisan berikut ini, dengan ketentuan mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**(a)** $$2,\ \frac{3}{4},\ \frac{4}{9},\ \frac{5}{16},\ \frac{6}{25},\ \frac{7}{36},\ \dots$$

**(b)** $$1,\ \frac{3}{8},\ \frac{5}{27},\ \frac{7}{64},\ \frac{9}{125},\ \frac{11}{216},\ \dots$$

## Hint

Match the numerators and denominators of each list against powers of $n$ to find the general term, then take the limit as $n\to\infty$.

## Solution

**Part a.** The numerators are $2,3,4,5,6,7$ and the denominators are $1,4,9,16,25,36$, which are $1^2,2^2,3^2,4^2,5^2,6^2$. Hence the general term is

$$a_n = \frac{n+1}{n^2} = \frac{1}{n} + \frac{1}{n^2},$$

and

$$\lim_{n\to\infty} a_n = 0 + 0 = 0,$$

so the sequence converges to $0$.

**Part b.** The numerators are $1,3,5,7,9,11$, that is $2n-1$, and the denominators are $1,8,27,64,125,216$, that is $n^3$. With

$$b_n = \frac{2n-1}{n^3} = \frac{2}{n^2} - \frac{1}{n^3},$$

we get

$$\lim_{n\to\infty} b_n = 0 - 0 = 0,$$

so this sequence also converges, to $0$.
