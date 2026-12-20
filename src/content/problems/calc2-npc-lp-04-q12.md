---
id: "calc2-npc-lp-04-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 12
question_label: "2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=1}^{\infty} \frac{n^n}{(2n)!}$$

## Hint

Apply the ratio test and simplify the factorials.

## Solution

Take $a_n = \frac{n^n}{(2n)!}$. Then

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^{n+1}}{(2n+2)!}\cdot\frac{(2n)!}{n^n} = \frac{(n+1)^{n+1}}{(2n+2)(2n+1)\,n^n}.$$

Using $(n+1)^{n+1} = (n+1)(n+1)^n = (n+1)\left(1+\frac{1}{n}\right)^n n^n$ and $2n+2 = 2(n+1)$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)\left(1+\frac{1}{n}\right)^n n^n}{2(n+1)(2n+1)n^n} = \frac{\left(1+\frac{1}{n}\right)^n}{2(2n+1)}.$$

Since $\left(1+\frac{1}{n}\right)^n \to e$ and $2(2n+1) \to \infty$,

$$\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = 0 < 1.$$

By the ratio test the series is $\boxed{\text{konvergen}}$ (absolutely).
