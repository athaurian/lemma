---
id: "calc2-ik22-cp-03b-q06"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\frac{2}{1\cdot3\cdot4} + \frac{3}{2\cdot4\cdot5} + \frac{4}{3\cdot5\cdot6} + \frac{5}{4\cdot6\cdot7} + \cdots$$

## Hint

The $n$-th term is $\frac{n+1}{n(n+2)(n+3)}$, which behaves like $\frac{1}{n^2}$ for large $n$. Compare with the convergent $p$-series $\sum \frac{1}{n^2}$.

## Solution

The $n$-th term of the sum is

$$a_n = \frac{n+1}{n(n+2)(n+3)}.$$

Compare with $b_n = \frac{1}{n^2}$:

$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{n^2(n+1)}{n(n+2)(n+3)} = \lim_{n\to\infty} \frac{n(n+1)}{(n+2)(n+3)} = 1.$$

Since $\sum \frac{1}{n^2}$ converges ($p = 2 > 1$) and the limit is finite and positive, the limit comparison test shows that the given series converges.
