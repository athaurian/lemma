---
id: "calc2-ik22-cp-03b-q33"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 33
question_label: "B15"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q33.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk power series dari fungsi berikut.

$$f(x) = \frac{x}{(1-x)^{3}}$$

## Hint

Start from the binomial series $\frac{1}{(1-x)^3} = \sum_{n=0}^{\infty} \binom{n+2}{2} x^{n}$.

## Solution

For $|x| < 1$, differentiating the geometric series twice gives

$$\frac{1}{(1-x)^{3}} = \frac{1}{2}\cdot\frac{d^{2}}{dx^{2}}\left(\frac{1}{1-x}\right) = \frac{1}{2}\sum_{n=2}^{\infty} n(n-1)x^{n-2} = \sum_{n=0}^{\infty} \binom{n+2}{2} x^{n}.$$

Multiplying by $x$,

$$f(x) = \frac{x}{(1-x)^{3}} = \sum_{n=0}^{\infty} \binom{n+2}{2} x^{n+1} = \sum_{n=1}^{\infty} \binom{n+1}{2} x^{n} = \sum_{n=1}^{\infty} \frac{n(n+1)}{2}\,x^{n},$$

valid for $|x| < 1$.
