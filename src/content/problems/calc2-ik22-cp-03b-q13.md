---
id: "calc2-ik22-cp-03b-q13"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 13
question_label: "A13"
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

$$\sum_{n=1}^{\infty} \frac{2^{n-1}\,3^{n+1}}{n^{n}}$$

## Hint

Combine the exponential factors into a single power of $n$ and use the root test.

## Solution

First simplify the numerator:

$$2^{n-1}\,3^{n+1} = \frac{3}{2}\cdot 2^{n} 3^{n} = \frac{3}{2}\cdot 6^{n}.$$

So

$$a_n = \frac{2^{n-1}3^{n+1}}{n^n} = \frac{3}{2}\left(\frac{6}{n}\right)^{n}.$$

Apply the root test:

$$\sqrt[n]{a_n} = \left(\frac{3}{2}\right)^{1/n} \frac{6}{n} \longrightarrow 1 \cdot 0 = 0.$$

Since $\lim_{n\to\infty}\sqrt[n]{a_n} = 0 < 1$, the root test shows that the series converges.
