---
id: "calc2-ik22-cp-03b-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 10
question_label: "A10"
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

$$\sum_{n=1}^{\infty} \left(1 + \frac{1}{n}\right)^{n^{2}}$$

## Hint

Rewrite the term as a power of $\left(1+\frac{1}{n}\right)^{n}$, which is at least $2$.

## Solution

Write

$$a_n = \left(1 + \frac{1}{n}\right)^{n^{2}} = \left[\left(1 + \frac{1}{n}\right)^{n}\right]^{n}.$$

The sequence $\left(1+\frac{1}{n}\right)^{n}$ is increasing and converges to $e$, and its first value is $\left(1+1\right)^{1} = 2$. Hence for every $n \ge 1$,

$$a_n \ge 2^{n}.$$

Since $2^n \to \infty$, the terms $a_n$ do not converge to zero. By the divergence test the series diverges.
