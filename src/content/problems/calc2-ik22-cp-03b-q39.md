---
id: "calc2-ik22-cp-03b-q39"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 39
question_label: "B21"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q39.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah bentuk power series dari fungsi berikut.

$$f(x) = \sin(x)\cos(x)$$

## Hint

Use the double-angle identity $\sin(x)\cos(x) = \frac{1}{2}\sin(2x)$ and the Maclaurin series of $\sin$.

## Solution

By the double-angle identity,

$$\sin(x)\cos(x) = \frac{1}{2}\sin(2x).$$

The Maclaurin series of sine is $\sin u = \sum_{n=0}^{\infty} \frac{(-1)^{n} u^{2n+1}}{(2n+1)!}$. With $u = 2x$,

$$f(x) = \frac{1}{2}\sum_{n=0}^{\infty} \frac{(-1)^{n} (2x)^{2n+1}}{(2n+1)!} = \sum_{n=0}^{\infty} \frac{(-1)^{n} 2^{2n} x^{2n+1}}{(2n+1)!},$$

valid for all real $x$.
