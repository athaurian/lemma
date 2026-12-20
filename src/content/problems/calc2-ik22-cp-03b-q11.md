---
id: "calc2-ik22-cp-03b-q11"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\sum_{n=1}^{\infty} n^{2} e^{-n}$$

## Hint

The exponential decay dominates the polynomial growth. Apply the ratio test.

## Solution

With $a_n = n^2 e^{-n} = \frac{n^2}{e^n}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2 e^{-(n+1)}}{n^2 e^{-n}} = \left(\frac{n+1}{n}\right)^{2} e^{-1} \longrightarrow 1 \cdot \frac{1}{e} = \frac{1}{e}.$$

Since $\frac{1}{e} < 1$, the ratio test shows that the series converges.

For reference, using $\sum_{n=1}^{\infty} n^2 x^n = \frac{x(1+x)}{(1-x)^3}$ at $x = \frac{1}{e}$, the sum equals $\frac{e(e+1)}{(e-1)^3}$.
